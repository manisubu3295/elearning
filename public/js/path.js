// The order learners take the course in. Lessons (m1..m12) and the deeper chapters (d0..d7)
// are woven together, so each chapter sits right after the lesson it builds on.
window.GM = window.GM || {};

GM.PATH = [
  { stage: 1, items: ['m1', 'd0', 'm2', 'd1', 'm3', 'm4'] },
  { stage: 2, items: ['m5', 'd2', 'd3', 'm6', 'm7', 'm8'] },
  { stage: 3, items: ['m9', 'd6', 'm10', 'm11'] },
  { stage: 4, items: ['d4', 'd5'] },
  { stage: 5, items: ['m12', 'd7'] },
];
// Free trial: what AI is, and the prompt recipe that gives a real result on day one.
GM.FREE_KEYS = ['m1', 'm5'];

GM.stageName = n => n <= 3 ? (GM.STAGES.find(s => s.id === n) || {}).name : GM.t(n === 4 ? 'underHood' : 'stageWise');
GM.pathKeys = () => GM.PATH.flatMap(s => s.items);
GM.pathItem = key => {
  const kind = key[0], ref = kind === 'm' ? GM.MODULES.find(m => 'm' + m.id === key) : GM.DEEP.find(c => c.id === key);
  if (!ref) return null;
  const stage = GM.PATH.find(s => s.items.includes(key)).stage;
  return { key, kind, ref, stage, num: GM.pathKeys().indexOf(key) + 1, title: ref.title,
    href: '#' + key, thumb: kind === 'm' ? `/media/video/${GM.EXTRA[ref.id].clips[0]}.jpg` : `/media/video/${ref.clip}.jpg` };
};
GM.pathItems = () => GM.pathKeys().map(GM.pathItem).filter(Boolean);
GM.lessonNo = key => GM.pathKeys().indexOf(key) + 1;
GM.nextAfter = key => { const k = GM.pathKeys(), i = k.indexOf(key); return i >= 0 && i + 1 < k.length ? GM.pathItem(k[i + 1]) : null; };
GM.canOpenKey = key => GM.plan() !== 'trial' || GM.FREE_KEYS.includes(key);
GM.isDoneKey = key => key[0] === 'm' ? GM.store.get('done', []).includes(+key.slice(1)) : GM.store.get('deepDone', []).includes(key);
