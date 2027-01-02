# The Guessing Machine · by Aadhirai Innovations

An AI course for people who don't write code: how AI works and how to use it. 12 lessons plus 8 deeper chapters
(AI agents, automation, your future with AI and more), in English and Tamil. Live AI practice with Google Gemini,
sign-in with an emailed code, Razorpay payment (one payment opens every course for one year; ₹1999, ₹99 during the offer that ends on `OFFER_ENDS`), and a standard certificate with a QR code that anyone can verify.

No packages to install: it runs on Node.js 18 or newer.

## Run it on your computer (testing)
1. Copy `.env.example` to `.env`. For testing, set `NODE_ENV=development` and `DEV_UNLOCK=true`.
2. `npm start`, then open http://localhost:3000.
3. With `DEV_UNLOCK=true` and no email set up, the sign-in code is shown on screen, and Plus can be unlocked without paying.

## Go live: step by step

### 1. Email for sign-in codes (pick one)
Use an address on your own domain in `MAIL_FROM` (for example `Aadhirai Innovations <no-reply@aadhirai.com>`).

- **Brevo (easiest, free 300 emails a day).** Sign up at brevo.com. Add and verify your domain under *Senders, Domains & Dedicated IPs*
  (it gives you DNS records to add). Create a key under *SMTP & API > API keys*. Put it in `BREVO_API_KEY`.
- **Resend (free 3,000 emails a month).** Sign up at resend.com, verify your domain, create an API key, put it in `RESEND_API_KEY`.
- **Gmail (for a small start).** Turn on 2-step verification, create an *App password*, then set
  `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=you@gmail.com`, `SMTP_PASS=<app password>`, `MAIL_FROM=Aadhirai Innovations <you@gmail.com>`.
  Gmail allows about 500 emails a day.

Then test it: `npm run test-email -- you@example.com`. It sends one email and tells you if anything is wrong.
Codes landing in spam? Add the SPF and DKIM records your email service gives you to your domain's DNS.

### 2. Razorpay
1. Complete KYC. Razorpay checks your website's policy pages, so fill every [bracket] in `public/legal/*.html` first.
2. Put the **test** keys in `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`, buy once with a test card, then switch to the **live** keys.
3. Webhook: *Dashboard > Webhooks > Add*, URL `https://your-domain/api/razorpay/webhook`, events `payment.captured` and `order.paid`,
   and the same secret in `RAZORPAY_WEBHOOK_SECRET`. This unlocks Plus even if the buyer closes the page right after paying.

### 3. The rest of `.env`
- `NODE_ENV=production` (testing shortcuts are switched off, whatever `DEV_UNLOCK` says).
- `SITE_URL=https://your-domain` (used in emails, certificate links and QR codes).
- `SESSION_SECRET` and `ADMIN_TOKEN`: long random values. Make each with
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- `TRUST_PROXY=true` if the site runs behind Nginx, Caddy, Cloudflare, Render, Railway or similar.
- `CERT_SIGNATORY_NAME` and `CERT_SIGNATORY_TITLE`: the name and title signed on every certificate.
- `GEMINI_API_KEY`: turn on billing in Google AI Studio for production limits, and set a monthly budget alert.

### 4. Run it on a server
The server prints a checklist when it starts (`✓` ready, `!` needs attention). Fix every `!` before launch.

**Option A: a VPS (Hostinger, DigitalOcean, AWS Lightsail…)** with PM2 and Nginx:
```
npm install -g pm2
pm2 start server.js --name guessing-machine
pm2 save && pm2 startup
```
Nginx in front, with free HTTPS from Let's Encrypt (`certbot --nginx`):
```
server {
  server_name your-domain;
  client_max_body_size 8m;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
**Option B: Render or Railway.** New web service from this folder, start command `npm start`, add the `.env` values as
environment variables, and attach a persistent disk mounted at the `DATA_DIR` folder (otherwise learners are lost on each deploy).

Health check address for your host or uptime monitor: `/healthz`.

### 5. Data and backups
`data/db.json` holds learners, payments and certificates. The server keeps a daily copy in `data/backups/` (last 14 days).
Also copy the `data/` folder off the server regularly (for example a nightly `rsync` or your host's disk snapshots).
The JSON file suits thousands of learners on one server. Beyond that, move to a real database.

## Yearly access
- Each payment gives **365 days** of Plus (`ACCESS_DAYS` in `.env` changes this). Nothing renews automatically.
- Learners can renew in the last 30 days. The new year is added on top of the days they still have.
- Reminder emails go out 30 days and 7 days before access ends, and on the day it ends (the server checks every 6 hours).
- After access ends, progress and certificates stay. Paid lessons close until they renew.
- Accounts that paid before yearly access existed get one year from their payment date.

## Dashboard
Open `https://your-domain/admin` and paste your `ADMIN_TOKEN`. It shows:
- Learners, sign-ins (last 7 and 30 days), Plus accounts now, revenue, certificates and average rating.
- Daily charts for the last 30 days: sign-ups, people who signed in, payments and revenue (with a table view).
- The path from sign-up to certificate, the rating spread, and every learner's feedback.
- Plus accounts ending in the next 30 days.
- Find a learner, give a year of Plus or end it (support and refunds), recent payments and orders, and a CSV download of all learners.

## Feedback
After a learner gets their certificate, the certificate page asks for a star rating, two quick questions and two short answers.
Learners can change their answers later. Comments marked "OK to show" can be used on the website with their first name.

## How it is protected
- The server decides who has paid. Paid lesson text, quizzes and prompts are sent only to Plus accounts (`content/` is never served).
- Payments are confirmed on the server (Razorpay signature and payment check, plus the signed webhook).
- Sign-in codes expire in 10 minutes and allow 5 tries. Limits on how often codes can be sent, per email and per address.
- Cookies are HttpOnly and Secure on https. POST requests from other websites are blocked.
- Security headers: Content-Security-Policy, HSTS (on https), nosniff, frame and referrer policies.
- Course pages block printing, saving and right-click, and show a faint watermark with the learner's email.
  No website can fully block screenshots or phone cameras; the watermark discourages sharing.

## Certificate
Standard landscape A4 layout: issuer, "Certificate of Completion", learner name, course, length, date of issue, seal, signature,
certificate number and a QR code to its public check page (`/verify/<ID>`). Learners can download it (high-resolution PNG),
add it to their LinkedIn profile, and share it on LinkedIn, WhatsApp, Instagram, Facebook and X.

## More courses

Every folder in `content/courses/` is one course. The server finds it by itself: home page card, landing page, player, sign-in, payment, quiz, certificate and dashboard all work without code changes. The template is locked: read `docs/COURSE_TEMPLATE.md` before making a course, then run `npm run check-course <id>` and `npm run check-screens <id>`.

`content/quiz-bank.json` and `content/courses/*/quiz-bank.json` hold the quiz answers. They are not in Git: copy them to the server yourself. A course without its quiz bank stays switched off (the server says so when it starts).

## Files
- `server.js`: website, sign-in, email, payments, certificates, admin, AI proxy.
- `content/`: lesson text, quizzes and prompts (server-only).
- `public/`: pages, styles, scripts and footage. `js/ta.js`, `js/ta-deep.js` and `js/learn-detail.js` hold Tamil text; `js/i18n.js` holds screen labels.
- `public/js/qr.js`: QR code generator for certificates. `public/js/cert.js`: certificate drawing and sharing.
- `public/admin.html`: admin page. `public/verify.html`: public certificate page.
- `data/`: learner database and backups (created automatically; keep private).

Footage: Pexels contributors (free licence).
