// سرور محلی برای تست رابط کاربری آکادمی: همان worker.js با پایگاه داده SQLite حافظه‌ای و ساعت مجازی
// اجرا: node test/ui-server.mjs [port]   (اول node build.js؛ صفحه ساخته‌شده اندروید را سرو می‌کند)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeD1 } from './d1.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const W = (await import(path.join(here, '..', 'worker', 'worker.js'))).default;
const TZ = 210 * 60000, at = (d, hm) => Date.parse(d + 'T' + hm + ':00Z') - TZ;
const env = { DB: makeD1(), T: 0 };
let base = 0, real0 = 0;
env.TEST_NOW = () => base ? base + (Date.now() - real0) : env.T;
env.AI = { async run(model, inp) {
  const sys = inp.messages[0].content;
  if (/coach/i.test(sys)) return { response: 'سلام! من نقش صاحب یک قصابی را بازی می‌کنم.\n«یخچال ویترینی شما از برند دیگر گران‌تر است. چرا باید از شما بخرم؟»\nحالا شما جواب بدهید.' };
  throw new Error('no generation in UI test');
} };
const ctx = { waitUntil() {} };
const call = async (p, body, token) => {
  const r = await W.fetch(new Request('http://x.test/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify(body || {}) }), env, ctx);
  return r.json();
};
const tick = async (d, hm) => { env.T = at(d, hm); await W.scheduled({ scheduledTime: env.T }, env, ctx); };
const q = (sql, ...a) => env.DB._db.prepare(sql).all(...a);

// ---------- داده نمونه: یک هفته آموزش ----------
env.T = at('2026-12-12', '07:00');
const A = (await call('setup', { name: 'مدیر', username: 'admin', password: 'admin123' })).token;
const team = [['e1', 'کیوان'], ['e2', 'نگار'], ['e3', 'بهرام'], ['e4', 'ترانه']];
for (const [id, name] of team) await call('user', { id, name, username: id + 'x', password: 'pass1234', role: 'employee', areas: 'fridge', active: true }, A);
const tok = {}; for (const [id] of team) tok[id] = (await call('login', { username: id + 'x', password: 'pass1234' })).token;
env.DB._db.exec('UPDATE users SET created_at = ' + at('2026-12-01', '08:00'));
await call('ac/admin/cfg', { times: { gen: '23:50' } }, A);
const days = ['2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17'];
const skill = { e1: [1, 1, 1], e2: [1, 0, 1], e3: [0, 0, 1], e4: [1, 1, 0] };
for (const [k, d] of days.entries()) {
  await tick(d, '08:00');
  for (const [id] of team) {
    if (id === 'e3' && k % 2) continue; // بهرام بعضی روزها جا می‌ماند
    env.T = at(d, id === 'e1' ? '10:30' : '15:00');
    const h = await call('ac/home', {}, tok[id]); if (!h.today) continue;
    await call('ac/view', { daily_id: h.today.daily_id }, tok[id]);
    const ans = JSON.parse(q('SELECT quiz FROM ac_lessons WHERE id = ?', h.today.lesson.id)[0].quiz).map((x, i) => skill[id][(i + k) % 3] ? x.answer : (x.answer + 1) % 4);
    await call('ac/quiz', { lesson_id: h.today.lesson.id, answers: ans }, tok[id]);
  }
  await tick(d, '22:00');
}
// امروز: شنبه ۱۹ آذر... ساعت ۱۰ تهران، درس منتشر شده
await tick('2026-12-19', '08:00');
base = at('2026-12-19', '10:00'); real0 = Date.now();

const html = fs.readFileSync(path.join(here, '..', 'android', 'app', 'src', 'main', 'assets', 'index.html'), 'utf8');
const port = +process.argv[2] || 8787;
http.createServer(async (req, res) => {
  if (!req.url.startsWith('/api/')) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(html); }
  const chunks = []; for await (const c of req) chunks.push(c);
  const r = await W.fetch(new Request('http://localhost' + req.url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) }), env, ctx);
  res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log('ready http://localhost:' + port));
