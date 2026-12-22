// تست آکادمی با ساعت مجازی، هوش مصنوعی شبیه‌سازی‌شده و منابع ضبط‌شده
// اجرا: node --test team-app/test/   (اول node team-app/build.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeD1 } from './d1.mjs';
import { phpEnv } from './php/php-env.mjs';
// با PHP_SERVER=http://127.0.0.1:8099 همین تست‌ها روی افزونه وردپرس (سرور هاست ایران) اجرا می‌شوند
const PHP = process.env.PHP_SERVER || '';

const here = path.dirname(fileURLToPath(import.meta.url));
const fx = f => fs.readFileSync(path.join(here, 'fixtures', f), 'utf8');
const TZ = 210 * 60000;
const at = (date, hm) => Date.parse(date + 'T' + hm + ':00Z') - TZ; // زمان تهران به میلی‌ثانیه

// ---------- محیط شبیه‌سازی‌شده ----------
async function makeEnv() {
  const W = PHP ? null : (await import(path.join(here, '..', 'worker', 'worker.js') + '?v=' + Math.random())).default; // هر تست ماژول تازه (بدون کش)
  const env = { DB: PHP ? null : makeD1(), T: 0, aiMode: 'good', aiCalls: [], fetchLog: [] };
  env.TEST_NOW = () => env.T;
  let n = 0;
  env.AI = {
    async run(model, inp) {
      const sys = inp.messages[0].content, user = inp.messages[1].content;
      env.aiCalls.push({ model, sys, user });
      if (/coach/i.test(sys)) return { response: 'سلام! بیایید با هم تمرین کنیم. اول بگویید مشتری چه گفت؟' };
      if (env.aiMode === 'down') throw new Error('AI service unavailable');
      if (env.aiMode === 'bad') return { response: '{"usable":true,"title":"ناقص","body":"کوتاه","quiz":[]}' };
      if (env.aiMode === 'skip') return { response: '{"usable": false, "reason": "تبلیغاتی بود"}' };
      const t = (user.match(/Title: (.*)/) || [])[1] || '';
      const fixed = env.aiMode === 'dup';
      n++;
      const words = ['مشتری', 'فروش', 'اعتماد', 'پیگیری', 'گفت‌وگو', 'نیاز', 'ارزش', 'تماس', 'قیمت', 'خدمت'];
      const para = k => Array.from({ length: 60 }, (_, i) => words[(i + k) % words.length]).join(' ') + '.';
      return { response: 'Here is the lesson:\n' + JSON.stringify({
        usable: true,
        title: fixed ? 'روش تازه برای پیگیری مشتری‌های مردد' : 'درس شماره ' + ['یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت'][n % 8] + ' درباره ' + (t.length % 2 ? 'گوش دادن به مشتری' : 'پیگیری هوشمند') + ' ' + 'الف ب پ ت ث ج چ ح خ د'.split(' ')[n % 10] + n,
        summary: 'خلاصه درس برای کارکنان فروش.',
        body: [para(1), para(2), para(3), para(4), para(5)].join('\n\n'),
        example: 'صاحب یک قصابی در تهران ' + para(6),
        technique: '۱. گوش بده\n۲. بپرس\n۳. خلاصه کن\n۴. قدم بعدی را مشخص کن',
        exercise: 'امروز با سه مشتری تماس بگیرید و نتیجه را بنویسید.',
        keypoints: ['نکته اول درس', 'نکته دوم درس', 'نکته سوم درس'],
        quiz: [0, 1, 2].map(i => ({ q: 'سؤال شماره ' + (i + 1) + ' این درس چیست؟', options: ['گزینه الف', 'گزینه ب', 'گزینه پ', 'گزینه ت'], answer: i, why: 'چون این گزینه درست است.' })),
      }) };
    },
  };
  const feeds = {
    'https://blog.hubspot.com/sales/rss.xml': fx('hubspot-sales.xml'),
    'https://www.salesforce.com/blog/feed/': fx('salesforce.xml'),
    'https://sloanreview.mit.edu/feed/': fx('mitsloan.xml'),
    'https://www.mckinsey.com/insights/rss': fx('mckinsey.xml'),
    'https://www.shopify.com/blog': fx('shopify-blog.html'),
  };
  const mockFetch = async (url) => {
    url = String(url); env.fetchLog.push(url);
    if (env.netDown) throw new Error('network down');
    if (feeds[url]) return new Response(feeds[url], { status: 200 });
    if (/^https:\/\/www\.shopify\.com\/blog\//.test(url)) return new Response('<html><head><meta property="article:published_time" content="2026-12-01T10:00:00Z"></head><body><article>' + 'Customer loyalty and retention for small businesses. '.repeat(60) + '</article></body></html>', { status: 200 });
    return new Response('not found', { status: 404 });
  };
  if (PHP) return phpEnv(PHP, env, mockFetch);
  globalThis.fetch = mockFetch;
  const waits = [];
  const ctx = { waitUntil: p => waits.push(p) };
  const call = async (p, body, token) => {
    const r = await W.fetch(new Request('https://x.test/api/' + p, { method: body === undefined ? 'GET' : 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) }), env, ctx);
    const j = await r.json(); j._status = r.status; return j;
  };
  const tick = async (date, hm) => { env.T = at(date, hm); await W.scheduled({ scheduledTime: env.T }, env, ctx); };
  const q = (sql, ...a) => env.DB._db.prepare(sql).all(...a).map(r => ({ ...r }));
  return { W, env, call, tick, q, waits };
}

async function team(E) {
  E.env.T = at('2026-12-19', '07:00');
  const s = await E.call('setup', { name: 'مدیر', username: 'admin', password: 'admin123' });
  const A = s.token;
  for (const [id, name] of [['e1', 'کیوان'], ['e2', 'نگار'], ['e3', 'بهرام'], ['e4', 'ترانه']]) {
    const r = await E.call('user', { id, name, username: id + 'x', password: 'pass1234', role: 'employee', areas: 'fridge', active: true }, A);
    assert.equal(r.ok, true, JSON.stringify(r));
  }
  const tok = {};
  for (const id of ['e1', 'e2', 'e3', 'e4']) tok[id] = (await E.call('login', { username: id + 'x', password: 'pass1234' })).token;
  // ساعت ساخت حساب‌ها را عقب می‌بریم تا «انتظار» درس‌ها از روز اول حساب شود
  E.env.DB._db.exec("UPDATE users SET created_at = " + at('2026-12-01', '08:00'));
  return { A, tok };
}
const answersOf = (E, lessonId) => JSON.parse(E.q('SELECT quiz FROM ac_lessons WHERE id = ?', lessonId)[0].quiz).map(x => x.answer);

test('یک روز کامل: انتشار ۸، آزمون و امتیاز، یادآوری ۱۸ و ۲۱، بستن مهلت ۲۲، اعلان گوشی بدون تکرار', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  await E.call('ac/admin/cfg', { times: { gen: '23:50' } }, A); // تولید محتوا در این تست اجرا نشود
  await E.tick('2026-12-19', '07:45');
  assert.equal(E.q('SELECT * FROM ac_daily').length, 0, 'قبل از ۸ چیزی منتشر نشود');
  await E.tick('2026-12-19', '08:00');
  const d = E.q('SELECT * FROM ac_daily');
  assert.equal(d.length, 1);
  assert.equal(d[0].deadline_at, at('2026-12-19', '22:00'));
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_notifs WHERE kind = 'publish'")[0].c, 4);
  await E.tick('2026-12-19', '08:15');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_notifs WHERE kind = 'publish'")[0].c, 4, 'اعلان تکراری ساخته نشود');
  assert.match(E.q("SELECT body FROM ac_notifs WHERE kind='publish' LIMIT 1")[0].body, /درس جدید امروز منتشر شد! امروز فقط ۵ دقیقه/);

  // صفحه کارمند: درس امروز بدون جواب‌ها
  E.env.T = at('2026-12-19', '09:00');
  const h = await E.call('ac/home', {}, tok.e1);
  assert.equal(h.today.lesson.quiz.length, 3);
  assert.equal(h.today.lesson.quiz[0].answer, undefined, 'جواب درست قبل از آزمون فرستاده نشود');
  await E.call('ac/view', { daily_id: h.today.daily_id }, tok.e1);
  assert.ok(E.q("SELECT viewed_at FROM ac_progress WHERE user_id='e1'")[0].viewed_at, 'زمان مشاهده ثبت شود');
  const ans = answersOf(E, h.today.lesson.id);
  const r1 = await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: ans }, tok.e1);
  assert.equal(r1.score, 3); assert.equal(r1.status, 'done');
  assert.deepEqual(r1.earned.map(x => x.pts), [10, 10, 5], 'تکمیل + نمره کامل + زودهنگام');
  assert.equal(r1.correct.length, 3); assert.ok(r1.why[0]);
  const again = await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: ans }, tok.e1);
  assert.equal(again.earned.length, 0, 'تکرار آزمون امتیاز دوباره ندارد');
  assert.equal(E.q("SELECT SUM(pts) s FROM ac_points WHERE user_id='e1'")[0].s, 25);

  E.env.T = at('2026-12-19', '13:00');
  const wrong = ans.slice(); wrong[0] = (wrong[0] + 1) % 4;
  const r2 = await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: wrong }, tok.e2);
  assert.equal(r2.score, 2); assert.deepEqual(r2.earned.map(x => x.pts), [10]);

  await E.tick('2026-12-19', '18:00');
  const rem1 = E.q("SELECT user_id FROM ac_notifs WHERE kind = 'rem1' ORDER BY user_id").map(r => r.user_id);
  assert.deepEqual(rem1, ['e3', 'e4'], 'یادآوری فقط برای تکمیل‌نکرده‌ها');
  await E.tick('2026-12-19', '18:15');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_notifs WHERE kind = 'rem1'")[0].c, 2, 'یادآوری تکراری نه');
  E.env.T = at('2026-12-19', '20:00');
  await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: ans }, tok.e4);
  await E.tick('2026-12-19', '21:00');
  assert.deepEqual(E.q("SELECT user_id FROM ac_notifs WHERE kind = 'rem2'").map(r => r.user_id), ['e3']);
  assert.match(E.q("SELECT body FROM ac_notifs WHERE kind = 'rem2'")[0].body, /۱ ساعت و ۰ دقیقه/);
  await E.tick('2026-12-19', '22:00');
  assert.equal(E.q('SELECT closed FROM ac_daily')[0].closed, 1);
  assert.deepEqual(E.q("SELECT user_id, status FROM ac_progress ORDER BY user_id").map(r => r.user_id + ':' + r.status), ['e1:done', 'e2:done', 'e3:missed', 'e4:done']);
  // تکمیل بعد از مهلت: ثبت می‌شود ولی امتیاز ندارد (بدون جریمه)
  E.env.T = at('2026-12-19', '22:30');
  const late = await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: ans }, tok.e3);
  assert.equal(late.status, 'late'); assert.equal(late.earned.length, 0);
  assert.equal(E.q("SELECT COALESCE(SUM(pts),0) s FROM ac_points WHERE user_id='e3'")[0].s, 0);

  // سرویس اعلان گوشی: هر اعلان فقط یک‌بار
  const p1 = await E.call('ac/push', {}, tok.e3);
  assert.ok(p1.items.length >= 3);
  const p2 = await E.call('ac/push', {}, tok.e3);
  assert.equal(p2.items.length, 0);
  // اعلان‌های داخل اپ و خوانده‌شدن
  const n1 = await E.call('ac/notifs', {}, tok.e3);
  assert.ok(n1.items.some(x => !x.read_at));
  await E.call('ac/notifs', { read: 'all' }, tok.e3);
  assert.equal((await E.call('bootstrap', undefined, tok.e3)).acUnread, 0);
});

test('موتور تحقیق و تولید: خواندن منابع، ساخت درس با منبع و تاریخ، انتشار درس تازه به‌جای بانک، ضد تکرار', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  await E.tick('2026-12-19', '14:00'); // مرحله ۱: تحقیق
  const items = E.q('SELECT * FROM ac_items');
  assert.ok(items.length >= 10, 'مقاله‌ها از فیدها خوانده شوند: ' + items.length);
  assert.ok(items.every(i => i.url.startsWith('https://')));
  assert.ok(E.q("SELECT * FROM ac_sources WHERE id='hubspot-sales'")[0].last_count >= 4);
  assert.match(E.q("SELECT last_error FROM ac_sources WHERE id='hbr'")[0].last_error, /404/, 'خطای منبع ثبت شود');
  assert.equal(E.q("SELECT status FROM ac_jobs")[0].status, 'researched');
  await E.tick('2026-12-19', '14:15'); // مرحله ۲: تولید
  const ls = E.q("SELECT * FROM ac_lessons WHERE origin = 'ai'");
  assert.equal(ls.length, 1, 'یک درس ساخته شود');
  assert.equal(ls[0].status, 'approved');
  assert.ok(ls[0].source_url.startsWith('https://') && /^\d{4}-\d{2}-\d{2}$/.test(ls[0].source_date), 'منبع و تاریخ انتشار ثبت شود');
  assert.equal(E.q("SELECT status FROM ac_jobs")[0].status, 'done');
  assert.equal(E.q("SELECT status FROM ac_items WHERE url = ?", ls[0].source_url)[0].status, 'used');
  // اجرای دوباره در همان روز کاری درس دوم نمی‌سازد
  await E.tick('2026-12-19', '14:30');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_lessons WHERE origin = 'ai'")[0].c, 1);
  // خواندن دوباره منابع مقاله تکراری اضافه نمی‌کند
  const before = E.q('SELECT COUNT(*) c FROM ac_items')[0].c;
  await E.call('ac/admin/run', { step: 'research' }, A);
  assert.equal(E.q('SELECT COUNT(*) c FROM ac_items')[0].c, before);
  // درس تکراری (عنوان مشابه) ذخیره نمی‌شود
  E.env.aiMode = 'dup';
  E.env.T = at('2026-12-19', '15:00');
  const g1 = await E.call('ac/admin/run', { step: 'generate' }, A);
  assert.ok(g1.id, JSON.stringify(g1));
  const g2 = await E.call('ac/admin/run', { step: 'generate' }, A);
  assert.ok(!g2.id, 'درس دوم با عنوان مشابه رد شود');
  assert.ok(E.q("SELECT COUNT(*) c FROM ac_items WHERE status='rejected' AND reason LIKE '%تکراری%'")[0].c >= 1);
  // روز بعد: درس تازه تحقیق‌شده منتشر می‌شود، نه درس بانک
  await E.tick('2026-12-20', '08:00');
  const pub = E.q("SELECT d.*, l.origin FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.date = '2026-12-20'")[0];
  assert.equal(pub.origin, 'ai');
  const h = await E.call('ac/home', {}, tok.e1);
  assert.ok(h.today.lesson.source.url && h.today.lesson.source.date);
});

test('قطع سرویس و خروجی ناقص: تلاش مجدد، جلوگیری از انتشار ناقص، حفظ آخرین محتوای معتبر، اطلاع به مدیر', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  E.env.aiMode = 'bad';
  await E.tick('2026-12-19', '14:00'); await E.tick('2026-12-19', '14:15');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_lessons WHERE origin='ai'")[0].c, 0, 'درس ناقص ذخیره نشود');
  let job = E.q('SELECT * FROM ac_jobs')[0];
  assert.equal(job.status, 'retry'); assert.equal(job.attempts, 1); assert.match(job.last_error, /ناقص/);
  E.env.aiMode = 'down';
  await E.tick('2026-12-19', '14:30');
  assert.equal(E.q('SELECT attempts FROM ac_jobs')[0].attempts, 1, 'قبل از ۳۰ دقیقه دوباره تلاش نکند');
  await E.tick('2026-12-19', '14:45'); await E.tick('2026-12-19', '15:15');
  job = E.q('SELECT * FROM ac_jobs')[0];
  assert.equal(job.status, 'failed'); assert.equal(job.attempts, 3);
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_notifs WHERE kind='sys' AND user_id = (SELECT id FROM users WHERE role='admin')")[0].c, 1, 'مدیر مطلع شود');
  assert.ok(E.q("SELECT COUNT(*) c FROM ac_log WHERE level='error'")[0].c >= 3, 'خطاها ثبت شوند');
  // اینترنت سرور قطع: انتشار با درس تأییدشده موجود ادامه پیدا می‌کند
  E.env.netDown = true;
  await E.tick('2026-12-20', '08:00');
  const pub = E.q("SELECT d.*, l.origin FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.date = '2026-12-20'");
  assert.equal(pub.length, 1); assert.equal(pub[0].origin, 'seed');
  // مقاله‌ای که هوش مصنوعی «غیرکاربردی» تشخیص دهد رد می‌شود و درسی ساخته نمی‌شود
  E.env.netDown = false; E.env.aiMode = 'skip'; E.env.T = at('2026-12-20', '15:00');
  const g = await E.call('ac/admin/run', { step: 'generate' }, A);
  assert.ok(!g.id);
  assert.ok(E.q("SELECT COUNT(*) c FROM ac_items WHERE status='rejected' AND reason LIKE '%تبلیغاتی%'")[0].c >= 1);
  // مربی وقتی هوش مصنوعی وصل نیست، پیام روشن می‌دهد
  const ai = E.env.AI; E.env.AI = undefined;
  const c = await E.call('ac/coach', { messages: [{ role: 'user', content: 'سلام' }] }, tok.e1);
  assert.equal(c.off, true); E.env.AI = ai;
});

test('حالت تأیید مدیر، ویرایش، انتشار دستی و جایگزینی، تعطیلات و جمعه، توقف موتور', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  assert.equal((await E.call('ac/admin/cfg', { mode: 'approve' }, A)).ok, true);
  await E.tick('2026-12-19', '14:00'); await E.tick('2026-12-19', '14:15');
  const dr = E.q("SELECT * FROM ac_lessons WHERE origin='ai'")[0];
  assert.equal(dr.status, 'draft');
  assert.ok(E.q("SELECT COUNT(*) c FROM ac_notifs WHERE id LIKE 'draft:%'")[0].c === 1, 'مدیر از پیش‌نویس باخبر شود');
  await E.tick('2026-12-20', '08:00');
  const p1 = E.q("SELECT lesson_id FROM ac_daily WHERE date = '2026-12-20'")[0];
  assert.notEqual(p1.lesson_id, dr.id, 'پیش‌نویس تأییدنشده منتشر نشود');
  // ویرایش و تأیید و انتشار دستی با جایگزینی (هنوز کسی کامل نکرده)
  const full = (await E.call('ac/lesson', { id: dr.id }, A)).lesson;
  full.title = 'عنوان ویرایش‌شده توسط مدیر برای درس';
  const sv = await E.call('ac/admin/lesson', { ...full, quiz: full.quiz }, A);
  assert.equal(sv.ok, true, JSON.stringify(sv));
  assert.equal(E.q('SELECT edited FROM ac_lessons WHERE id=?', dr.id)[0].edited, 1);
  E.env.T = at('2026-12-20', '09:00');
  const noRep = await E.call('ac/admin/publish', { lesson_id: dr.id, group: 'all' }, A);
  assert.equal(noRep._status, 409);
  const rep = await E.call('ac/admin/publish', { lesson_id: dr.id, group: 'all', replace: true }, A);
  assert.equal(rep.ok, true, JSON.stringify(rep));
  assert.equal(E.q("SELECT lesson_id FROM ac_daily WHERE date = '2026-12-20'")[0].lesson_id, dr.id);
  assert.equal(E.q('SELECT status FROM ac_lessons WHERE id=?', dr.id)[0].status, 'approved');
  // بعد از تکمیل یک نفر، جایگزینی ممکن نیست
  await E.call('ac/quiz', { lesson_id: dr.id, answers: answersOf(E, dr.id) }, tok.e1);
  const rep2 = await E.call('ac/admin/publish', { lesson_id: 'AS-01', group: 'all', replace: true }, A);
  assert.equal(rep2._status, 409);
  // رد کردن درس
  await E.call('ac/admin/lesson', { id: 'AS-15', action: 'reject' }, A);
  assert.equal(E.q("SELECT status FROM ac_lessons WHERE id='AS-15'")[0].status, 'rejected');
  // تعطیلی رسمی و جمعه: درسی منتشر نمی‌شود
  await E.call('ac/admin/holiday', { date: '2026-12-21', note: 'تعطیل رسمی' }, A);
  await E.tick('2026-12-21', '08:00');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_daily WHERE date='2026-12-21'")[0].c, 0);
  await E.tick('2026-12-25', '08:00'); // جمعه
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_daily WHERE date='2026-12-25'")[0].c, 0);
  // توقف موتور تولید
  await E.call('ac/admin/cfg', { paused: true }, A);
  const ai0 = E.env.aiCalls.length;
  await E.tick('2026-12-22', '14:00'); await E.tick('2026-12-22', '14:15');
  assert.equal(E.env.aiCalls.length, ai0, 'در حالت توقف، هوش مصنوعی صدا زده نشود');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_jobs WHERE k='gen:2026-12-22'")[0].c, 0);
  // ساعت‌های نامعتبر رد می‌شوند
  const bad = await E.call('ac/admin/cfg', { times: { rem1: '23:00' } }, A);
  assert.equal(bad._status, 400);
  // ساعت انتشار تغییرپذیر است
  await E.call('ac/admin/cfg', { times: { publish: '09:30' } }, A);
  await E.tick('2026-12-23', '09:00');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_daily WHERE date='2026-12-23'")[0].c, 0);
  await E.tick('2026-12-23', '09:30');
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_daily WHERE date='2026-12-23'")[0].c, 1);
});

test('برنامه گروه‌ها، هفته کامل، رتبه‌بندی، پروفایل، آموزش تکمیلی، داشبورد مدیر و دسترسی‌ها', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  await E.call('ac/admin/cfg', { times: { gen: '23:50' } }, A);
  // گروه کافه با موضوع‌های خودش و روزهای کاری شنبه تا چهارشنبه
  const g = await E.call('ac/admin/group', { id: 'cafe', name: 'تیم کافه', topics: ['content', 'digital', 'marketing', 'conversion', 'loyalty'], workdays: [6, 0, 1, 2, 3], members: ['e4'] }, A);
  assert.equal(g.ok, true, JSON.stringify(g));
  const days = ['2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24'];
  for (const d of days) {
    await E.tick(d, '08:00');
    for (const u of ['e1', 'e2', 'e4']) {
      E.env.T = at(d, u === 'e1' ? '09:00' : '15:00');
      const h = await E.call('ac/home', {}, tok[u]);
      if (!h.today) continue;
      const ans = answersOf(E, h.today.lesson.id);
      const a = u === 'e2' ? ans.map(x => (x + 1) % 4) : ans; // مریم همیشه ضعیف
      if (u === 'e2' && d === '2026-12-22') continue; // مریم یک روز جا می‌اندازد
      await E.call('ac/quiz', { lesson_id: h.today.lesson.id, answers: a }, tok[u]);
    }
    await E.tick(d, '22:00');
  }
  const cafe = E.q("SELECT d.date, l.topic FROM ac_daily d JOIN ac_lessons l ON l.id=d.lesson_id WHERE group_id='cafe'");
  assert.equal(cafe.length, 5, 'گروه کافه پنجشنبه درس ندارد');
  assert.ok(cafe.every(x => ['content', 'digital', 'marketing', 'conversion', 'loyalty'].includes(x.topic)), 'فقط موضوع‌های گروه');
  const all = E.q("SELECT d.date, l.topic FROM ac_daily d JOIN ac_lessons l ON l.id=d.lesson_id WHERE group_id='all' ORDER BY d.date");
  assert.equal(all.length, 6);
  assert.equal(new Set(all.map(x => x.topic)).size, 6, 'تنوع موضوع');
  // امتیاز هفته کامل: علی همه را کامل کرد؛ مریم یک روز جا انداخت
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_points WHERE kind='weekly' AND user_id='e1'")[0].c, 1);
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_points WHERE kind='weekly' AND user_id='e2'")[0].c, 0);
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_points WHERE kind='weekly' AND user_id='e4'")[0].c, 1, 'هفته گروه کافه چهارشنبه تمام می‌شود');
  // رتبه‌بندی
  E.env.T = at('2026-12-24', '23:00');
  const h1 = await E.call('ac/home', {}, tok.e1);
  assert.equal(h1.board.week[0].id, 'e1');
  assert.equal(h1.board.myWeekRank, 1);
  assert.equal(h1.week.points, 6 * 25 + 20);
  // پروفایل: ضعف مریم شناسایی و آموزش تکمیلی پیشنهاد شود
  const pr = await E.call('ac/profile', {}, tok.e2);
  assert.ok(pr.weak.length >= 1, 'موضوع ضعیف');
  assert.equal(pr.avg, 0);
  assert.ok(pr.recs.every(r => pr.weak.some(w => w.topic === r.topic)));
  // درس دستی مدیر در موضوع ضعیف مریم، منتشرشده برای گروه دیگر ← به‌عنوان آموزش تکمیلی پیشنهاد می‌شود
  const seedL = (await E.call('ac/lesson', { id: 'AS-01' }, A)).lesson;
  const wt = pr.weak[0].topic;
  const mk = await E.call('ac/admin/lesson', { ...seedL, id: 'M-1', topic: wt, title: 'درس تکمیلی دستی مدیر برای تمرین بیشتر' }, A);
  assert.equal(mk.ok, true, JSON.stringify(mk));
  E.env.T = at('2026-12-26', '07:00'); // قبل از انتشار خودکار ساعت ۸
  assert.equal((await E.call('ac/admin/publish', { lesson_id: 'M-1', group: 'cafe' }, A)).ok, true);
  const pr2 = await E.call('ac/profile', {}, tok.e2);
  assert.ok(pr2.recs.some(r => r.id === 'M-1'), 'پیشنهاد آموزش تکمیلی متناسب با ضعف');
  const prac = await E.call('ac/quiz', { lesson_id: 'M-1', answers: answersOf(E, 'M-1') }, tok.e2);
  assert.equal(prac.score, 3); assert.equal(prac.status, null, 'تمرین تکمیلی امتیاز روزانه ندارد');
  E.env.T = at('2026-12-24', '23:00');
  assert.ok(pr.history.some(x => x.status === 'missed'));
  const pr1 = await E.call('ac/profile', {}, tok.e1);
  assert.ok(pr1.badges.includes('first') && pr1.badges.includes('streak5') && pr1.badges.includes('perfect3') && pr1.badges.includes('early5'), pr1.badges.join(','));
  // کارمند پروفایل دیگری را نمی‌بیند (همیشه پروفایل خودش برمی‌گردد)
  const spy = await E.call('ac/profile', { user: 'e1' }, tok.e2);
  assert.equal(spy.avg, (await E.call('ac/profile', {}, tok.e2)).avg); assert.notEqual(spy.avg, 100);
  // مدیر هر پروفایلی را می‌بیند
  assert.equal((await E.call('ac/profile', { user: 'e1' }, A)).avg, 100);
  // دسترسی‌های مدیریتی بسته‌اند
  assert.equal((await E.call('ac/admin/overview', {}, tok.e1))._status, 403);
  assert.equal((await E.call('ac/admin/cfg', { paused: true }, tok.e1))._status, 403);
  // داشبورد مدیر با فیلتر
  const ov = await E.call('ac/admin/overview', { from: '2026-12-19', to: '2026-12-24' }, A);
  assert.equal(ov.stats.published, 11);
  assert.ok(ov.stats.completion > 50 && ov.stats.completion < 100, String(ov.stats.completion));
  assert.equal(ov.people.find(p => p.id === 'e1').pct, 100);
  assert.ok(ov.people.find(p => p.id === 'e3').missed >= 6);
  assert.ok(ov.stats.behind.some(u => u.id === 'e3'));
  assert.equal(ov.weekly.length, 8); assert.equal(ov.monthly.length, 6);
  assert.equal(ov.corr.enough, false, 'بدون داده کافی، ارتباط اعلام نشود');
  const ovg = await E.call('ac/admin/overview', { from: '2026-12-19', to: '2026-12-24', group: 'cafe' }, A);
  assert.deepEqual(ovg.people.map(p => p.id), ['e4']);
  const ovu = await E.call('ac/admin/overview', { from: '2026-12-19', to: '2026-12-24', user: 'e2' }, A);
  assert.deepEqual(ovu.people.map(p => p.id), ['e2']);
  // مربی: فقط داده خود کارمند در پرامپت؛ سقف روزانه
  const n0 = E.env.aiCalls.length;
  const c = await E.call('ac/coach', { mode: 'roleplay', lesson_id: all[0] ? E.q("SELECT lesson_id FROM ac_daily WHERE group_id='all' LIMIT 1")[0].lesson_id : '', messages: [{ role: 'user', content: 'می‌خواهم پاسخ به اعتراض قیمت را تمرین کنم' }] }, tok.e2);
  assert.ok(c.reply && c.reply.length > 5);
  const sent = E.env.aiCalls[n0].sys + E.env.aiCalls[n0].user;
  assert.ok(/نگار/.test(sent) && !/کیوان|بهرام|ترانه/.test(sent), 'نام یا داده کارکنان دیگر به مربی داده نشود');
  assert.match(sent, /scored low/);
  for (let i = 0; i < 40; i++) await E.call('ac/coach', { messages: [{ role: 'user', content: 'سؤال' }] }, tok.e2);
  assert.equal((await E.call('ac/coach', { messages: [{ role: 'user', content: 'سؤال' }] }, tok.e2)).limit, true);
});

test('قابلیت‌های قبلی سالم‌اند و زمان‌بندی بدون Cron هم با درخواست‌ها جلو می‌رود', async () => {
  const E = await makeEnv(); const { A, tok } = await team(E);
  const b = await E.call('bootstrap', undefined, tok.e1);
  assert.ok(b.tasks.length > 10 && b.lessons.length >= 40, 'کارها و درس‌های قبلی');
  const rep = await E.call('report', { id: 'r1', user_id: 'e1', task_id: 't2', task_title: 'تماس', area: 'fridge', date: '2026-12-19', status: 'done', value: '20', note: 'بیست تماس' }, tok.e1);
  assert.equal(rep.ok, true);
  assert.equal((await E.call('reel-plan', { prompt: 'تست', clips: [] }, tok.e1)).ai, false);
  // بدون Cron: درخواست کاربر بعد از ساعت ۸ انتشار را انجام می‌دهد
  E.env.T = at('2026-12-19', '08:20');
  E.waits.length = 0;
  await E.call('ac/home', {}, tok.e1);
  await Promise.all(E.waits);
  assert.equal(E.q('SELECT COUNT(*) c FROM ac_daily')[0].c, 1);
  assert.equal(E.q("SELECT COUNT(*) c FROM ac_jobs")[0].c, 0, 'مسیر بدون Cron محتوا تولید نمی‌کند');
});
