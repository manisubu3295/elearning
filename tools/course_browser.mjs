// Shared by course_lines.mjs and course_screens.mjs: a private test server (own data folder, no real mail,
// no real payments) with one Plus learner, and a headless Edge or Chrome to open the course in.
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const wait = ms => new Promise(r => setTimeout(r, ms));
export async function openCourse(cid, { port = 4200 + crypto.randomInt(700), paid = true } = {}) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'course-')), data = path.join(tmp, 'data'), secret = 'test-' + crypto.randomBytes(8).toString('hex');
  fs.mkdirSync(data);
  // a course opened by another course's payment ("with" in course.json) gets its Plus there, as a real learner would
  const mf = path.join(ROOT, 'content/courses', cid, 'course.json'), payer = (fs.existsSync(mf) && JSON.parse(fs.readFileSync(mf, 'utf8')).with) || cid;
  const day = d => new Date(Date.now() + d * 86400000).toISOString(), email = 'test@example.com';
  fs.writeFileSync(path.join(data, 'db.json'), JSON.stringify({ users: { [email]: { email, plan: 'trial', createdAt: day(0), progress: { done: [], deepDone: [] }, courses: { [cid]: { plan: 'trial', progress: { done: [], deepDone: [] } }, ...(paid ? { [payer]: { plan: 'plus', expiresAt: day(300), progress: { done: [], deepDone: [] } } } : {}) } } } }));
  const srv = spawn(process.execPath, ['server.js'], { cwd: ROOT, stdio: 'ignore', env: { ...process.env, PORT: port, DATA_DIR: data, SESSION_SECRET: secret, SITE_URL: `http://localhost:${port}`, NODE_ENV: 'test', DEV_UNLOCK: 'true', SMTP_HOST: '127.0.0.1', SMTP_PORT: '9', RAZORPAY_KEY_ID: 'rzp_test_none', RAZORPAY_KEY_SECRET: 'none' } });
  const base = `http://localhost:${port}`;
  const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => fs.existsSync(p));
  if (!exe) throw new Error('Install Microsoft Edge or Google Chrome first.');
  const br = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'prof')}`, '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
  const pf = path.join(tmp, 'prof', 'DevToolsActivePort');
  for (let i = 0; i < 120 && !(fs.existsSync(pf) && fs.readFileSync(pf, 'utf8').includes('\n')); i++) await wait(100);
  for (let i = 0; i < 80; i++) { try { if ((await fetch(base + '/healthz')).ok) break; } catch {} await wait(100); }
  const dbg = fs.readFileSync(pf, 'utf8').split('\n')[0];
  const payload = Buffer.from(JSON.stringify({ e: email, x: Date.now() + 86400000 })).toString('base64url');
  const cookie = payload + '.' + crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const page = async ({ width = 1280, height = 860, mobile = false, lang = 'en', signedIn = true, store = {} } = {}) => {
    const bws = new WebSocket((await (await fetch(`http://127.0.0.1:${dbg}/json/version`)).json()).webSocketDebuggerUrl); await new Promise(r => { bws.onopen = r; });
    const bcall = (method, params) => new Promise(r => { const id = Math.random() * 1e9 | 0; const f = e => { const m = JSON.parse(e.data); if (m.id === id) { bws.removeEventListener('message', f); r(m.result); } }; bws.addEventListener('message', f); bws.send(JSON.stringify({ id, method, params })); });
    const { browserContextId } = await bcall('Target.createBrowserContext', {});
    const { targetId } = await bcall('Target.createTarget', { url: 'about:blank', browserContextId }); bws.close();
    const ws = new WebSocket(`ws://127.0.0.1:${dbg}/devtools/page/${targetId}`); await new Promise(r => { ws.onopen = r; });
    let id = 0; const pend = new Map(), errors = [];
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); return; }
      if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value || a.description).join(' '));
      if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && m.params.response.url.startsWith(base)) errors.push(m.params.response.status + ' ' + m.params.response.url.replace(base, '')); };
    const call = (method, params = {}) => new Promise((res, rej) => { pend.set(++id, [res, rej]); ws.send(JSON.stringify({ id, method, params })); });
    await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable');
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    if (signedIn) await call('Network.setCookie', { name: 'gm_s', value: cookie, url: base });
    const ls = { gm_lang: lang, gm_listenAuto: false, [`gm_${cid}_welcomed`]: true, gm_welcomed: true, ...store };
    await call('Page.addScriptToEvaluateOnNewDocument', { source: `if(!sessionStorage.seeded){sessionStorage.seeded=1;for(const [k,v] of Object.entries(${JSON.stringify(ls)}))if(v!==null)localStorage.setItem(k,JSON.stringify(v));}` });
    const ev = async js => { const r = await call('Runtime.evaluate', { expression: `(async()=>{${js}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    const until = async (js, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await ev('return ' + js)) return true; } catch {} await wait(80); } throw new Error('Timed out: ' + js); };
    const go = async (url, ready = 'document.readyState === "complete"') => { await call('Page.navigate', { url: base + url }); await wait(150); await until(ready); };
    const shot = async (file, full) => { const { data: d } = await call('Page.captureScreenshot', { format: 'jpeg', quality: 70, captureBeyondViewport: !!full }); fs.writeFileSync(file, Buffer.from(d, 'base64')); };
    return { ev, go, until, shot, call, errors, wait, base };
  };
  const close = async () => { br.kill(); srv.kill(); await wait(600); try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 }); } catch {} };
  return { page, close, base };
}
export const screensOf = man => man.path.flatMap(s => s.items).flatMap(k => k[0] === 'm' ? ['film', 'learn', 'play', 'lab', 'check'].map(s => `${k}-${s}`) : [k]).concat(['library', 'playbook', 'certificate']);
export const openScreen = async (p, hash) => {
  await p.ev(`location.hash=${JSON.stringify(hash)}`); await p.wait(120);
  if (hash.endsWith('-check')) await p.until(`document.querySelectorAll('#main .opt').length>0`);
  await p.wait(80);
};
