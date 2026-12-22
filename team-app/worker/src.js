// سرور «برنامه کار تیم» روی Cloudflare Workers + D1 (رایگان)
// این فایل منبع است؛ build.js آن را همراه با صفحه وب در worker.js می‌سازد.
const APP_HTML = __APP_HTML__;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT UNIQUE NOT NULL, pass TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'employee', areas TEXT DEFAULT '', active INTEGER DEFAULT 1, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS areas (id TEXT PRIMARY KEY, name TEXT NOT NULL, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, area TEXT, kind TEXT, title TEXT, target TEXT, assignee TEXT DEFAULT '', active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, user_id TEXT, task_id TEXT, task_title TEXT, area TEXT, date TEXT, status TEXT, value TEXT, note TEXT, admin_comment TEXT DEFAULT '', updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS rep_date ON reports(date)`,
  `CREATE TABLE IF NOT EXISTS lessons (id TEXT PRIMARY KEY, area TEXT DEFAULT '', topic TEXT DEFAULT 'sales', title TEXT, body TEXT, exercise TEXT, metric TEXT DEFAULT '', sort INTEGER DEFAULT 0, active INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`,
  `CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT, date TEXT, n INTEGER DEFAULT 0, PRIMARY KEY (user_id, date))`,
];

// درس‌های آموزش روزانه (از lessons.json). گزارش تمرین هر درس در جدول reports با task_id همان شناسه درس (L-…) ثبت می‌شود.
const LESSONS = __LESSONS__;
const LESSON_ORDER = ['L-01','L-02','L-03','L-21','L-22','L-23','L-04','L-05','L-06','L-24','L-25','L-26','L-07','L-08','L-09','L-27','L-28','L-29','L-10','L-11','L-12','L-30','L-13','L-14','L-15','L-16','L-17','L-18','L-19','L-20'];
let lessonsSeeded = false;
async function seedLessons(db) {
  if (lessonsSeeded) return;
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'lessons_v1'").first())) {
    const byId = Object.fromEntries(LESSONS.map(l => [l.id, l]));
    const order = LESSON_ORDER.filter(id => byId[id]).concat(LESSONS.map(l => l.id).filter(id => !LESSON_ORDER.includes(id)));
    await db.batch(order.map((id, i) => { const l = byId[id];
      return db.prepare('INSERT OR IGNORE INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,?,1)').bind(l.id, l.area, l.topic, l.title, l.body, l.exercise, l.metric, i + 1); })
      .concat([db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('lessons_v1','1')")]));
  }
  // نسخه ۲: درس‌های تولید محتوای یخچال (L-31 تا L-40) برای سرورهایی که قبلاً راه افتاده‌اند؛ درس‌های حذف‌شده یا ویرایش‌شده دست نمی‌خورند
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'lessons_v2'").first())) {
    const v2 = LESSONS.filter(l => /^L-(3[1-9]|40)$/.test(l.id));
    await db.batch(v2.map(l => db.prepare('INSERT INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) SELECT ?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM lessons),1 WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE id = ?)')
      .bind(l.id, l.area, l.topic, l.title, l.body, l.exercise, l.metric, l.id))
      .concat([db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('lessons_v2','1')")]));
  }
  lessonsSeeded = true;
}

const SEED_AREAS = [
  ['fridge', 'یخچال و استیل صنعتی'],
  ['espresso', 'اسپرسوساز خانگی (اینستاگرام)'],
  ['cafe', 'تجهیزات کافه و دان قهوه'],
];
const SEED_TASKS = [
  ['fridge','goal','۱۰ پیش‌فاکتور و ۳ فروش قطعی','تمرکز روی قصابی، پروتئینی و فست‌فودهای منطقه'],
  ['fridge','daily','تماس با مشتریان جدید (قصابی، پروتئینی، فست‌فود، رستوران)','حداقل ۲۰ تماس و ثبت نتیجه هر تماس'],
  ['fridge','daily','پیگیری پیش‌فاکتورهای باز','تماس با همه کسانی که پیش‌فاکتور گرفته‌اند؛ دلیل نخریدن را بنویس'],
  ['fridge','daily','ارسال کاتالوگ، عکس و قیمت در واتساپ','هر مشتری علاقه‌مند همان روز کاتالوگ و قیمت بگیرد'],
  ['fridge','daily','هماهنگی ارسال، تحویل و نصب سفارش‌ها','هیچ سفارشی بدون تاریخ تحویل مشخص نماند'],
  ['fridge','weekly','بازدید حضوری از فروشگاه‌ها و رستوران‌ها','حداقل ۵ بازدید با کاتالوگ و کارت ویزیت'],
  ['fridge','weekly','به‌روزرسانی لیست قیمت و موجودی','تا شنبه آماده و برای مدیر ارسال شود'],
  ['fridge','weekly','تماس رضایت‌سنجی با خریداران هفته قبل','همه خریداران تماس بگیرند؛ معرفی مشتری جدید بخواه'],
  ['fridge','weekly','عکس و ویدیو از پروژه‌های نصب‌شده','حداقل ۲ نمونه کار جدید'],
  ['espresso','goal','۸ فروش اسپرسوساز از اینستاگرام','تبدیل پرسش قیمت به خرید'],
  ['espresso','daily','پاسخ به دایرکت‌ها و کامنت‌ها','هیچ پیامی بیش از ۱ ساعت بی‌جواب نماند؛ تعداد دایرکت‌ها را بنویس'],
  ['espresso','daily','انتشار استوری','حداقل ۳ استوری: محصول، رضایت مشتری، پیشنهاد روز'],
  ['espresso','daily','پیگیری کسانی که قیمت پرسیدند و نخریدند','به همه پرسش‌های دیروز پیام پیگیری بده'],
  ['espresso','daily','ثبت سفارش‌ها و ارسال بسته‌ها','ارسال همان روز یا فردا صبح؛ کد رهگیری برای مشتری'],
  ['espresso','weekly','تولید و انتشار پست و ریلز','۳ پست یا ریلز: آموزش، مقایسه مدل‌ها، معرفی محصول'],
  ['espresso','weekly','بررسی آمار پیج','فالوور، بازدید، تعداد دایرکت و فروش هفته'],
  ['espresso','weekly','پیام به خریداران قبلی برای دان قهوه و لوازم جانبی','حداقل ۱۰ خریدار قبلی'],
  ['espresso','weekly','هماهنگی موجودی با انبار یا تأمین‌کننده','مدل‌های پرفروش ناموجود نشوند'],
  ['cafe','goal','۳ کافه جدید و فروش ۳۰ کیلو دان','جذب کافه‌های تازه‌تأسیس و سفارش تکراری دان'],
  ['cafe','daily','تماس با کافه‌ها و کافه‌های در حال تأسیس','حداقل ۱۰ تماس؛ نیاز هر کافه را بنویس'],
  ['cafe','daily','پیگیری سفارش تکراری دان قهوه','کافه‌هایی که دانشان رو به اتمام است سفارش بدهند'],
  ['cafe','daily','کنترل موجودی دان و تاریخ رست','دان کهنه فروخته نشود؛ کمبودها را گزارش کن'],
  ['cafe','weekly','بازدید از کافه‌ها با نمونه دان','حداقل ۳ بازدید با نمونه رایگان و لیست قیمت'],
  ['cafe','weekly','گزارش فروش هفته (کیلو دان و تجهیزات)','مقدار فروش، مشتریان جدید و از دست‌رفته'],
];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Auth-Token',
  'Access-Control-Max-Age': '86400',
};
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS } });
const err = (m, s = 400) => json({ error: m }, s);
const rid = (n = 24) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(b => b.toString(16).padStart(2, '0')).join(''); };
// شناسه‌ها فقط حروف انگلیسی، عدد، - و _ (برای جلوگیری از تزریق کد در صفحه)
const ID_RE = /^[A-Za-z0-9_-]{1,40}$/;
const okId = (v, allowEmpty) => (allowEmpty && (v === '' || v == null)) || ID_RE.test(String(v));
const okIds = v => String(v || '').split(',').filter(Boolean).every(x => ID_RE.test(x));
const str = (v, max = 2000) => String(v == null ? '' : v).slice(0, max);

async function hashPass(pw, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 10000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function seed(db) {
  const stmts = [];
  SEED_AREAS.forEach((a, i) => stmts.push(db.prepare('INSERT OR IGNORE INTO areas (id,name,sort) VALUES (?,?,?)').bind(a[0], a[1], i)));
  SEED_TASKS.forEach((t, i) => stmts.push(db.prepare("INSERT OR IGNORE INTO tasks (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,'',1,?)").bind('t' + (i + 1), t[0], t[1], t[2], t[3], i)));
  await db.batch(stmts);
}

// ---------- ادیتور خودکار ریلز: برنامه برش، متن روی تصویر و کپشن ----------
// با Binding «AI» (Workers AI رایگان) از روی پرامپت هم‌تیمی ساخته می‌شود؛ بدون آن یک برنامه ساده و قابل‌اعتماد برمی‌گردد.
// ساخت خود ویدیو روی گوشی (اپ اندروید) انجام می‌شود؛ این‌جا فقط «نقشه» ساخته می‌شود.
const AI_MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/zai-org/glm-4.7-flash'];
const AI_DAILY_LIMIT = 40;
const DEFAULT_CTA = 'برای قیمت و مشاوره، «قیمت» را دایرکت کنید';
const LOOKS = ['natural', 'bright', 'vivid'];
const clampN = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const oneLine = (v, max) => str(v, 400).replace(/<[^>]*>/g, '').replace(/[\u0000-\u001f<>]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

function reelInput(body) {
  const clips = (Array.isArray(body.clips) ? body.clips : []).slice(0, 12).map((c, i) => ({
    n: i, dur: clampN(c && c.dur, 0.5, 600, 5), label: oneLine(c && c.label, 60),
  }));
  return { prompt: str(body.prompt, 1200).trim(), clips, target: clampN(body.target, 8, 60, 25), contact: oneLine(body.contact, 60) };
}

function simplePlan(inp) {
  const n = inp.clips.length, per = clampN(inp.target / Math.max(1, n), 1.5, 5, 3);
  const first = inp.prompt.split(/[.!؟?\n،]/).map(s => s.trim()).filter(Boolean)[0] || '';
  return {
    ai: false,
    hook: first.slice(0, 45),
    segments: inp.clips.map(c => ({ clip: c.n, seconds: Math.min(per, Math.max(1, c.dur - 0.3)), text: c.label })),
    cta: DEFAULT_CTA, look: 'bright', keepAudio: true,
    caption: (inp.prompt.slice(0, 300) + '\n\n📩 ' + DEFAULT_CTA + '\n#یخچال_قصابی #یخچال_ویترینی #استیل_صنعتی #تجهیزات_قصابی #یخچال_صنعتی').trim(),
  };
}

// خروجی مدل هر چه باشد، فقط یک نقشه سالم و محدود از آن ساخته می‌شود
function cleanPlan(raw, inp) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.segments)) return null;
  const used = new Set(), segs = [];
  for (const s of raw.segments.slice(0, 15)) {
    const clip = Math.round(Number(s && s.clip));
    const c = inp.clips[clip];
    if (!c || used.has(clip)) continue;
    used.add(clip);
    segs.push({ clip, seconds: Math.min(clampN(s.seconds, 1, 10, 3), Math.max(0.8, c.dur - 0.2)), text: oneLine(s.text, 70) });
  }
  if (!segs.length) return null;
  let total = segs.reduce((a, s) => a + s.seconds, 0);
  if (total > 60) segs.forEach(s => { s.seconds = Math.max(0.8, s.seconds * 60 / total); });
  return {
    ai: true,
    hook: oneLine(raw.hook, 60),
    segments: segs,
    cta: oneLine(raw.cta, 70) || DEFAULT_CTA,
    look: LOOKS.includes(raw.look) ? raw.look : 'bright',
    keepAudio: raw.keepAudio !== false,
    caption: str(raw.caption, 2200).replace(/[<>]/g, '').trim(),
  };
}

function aiText(r) {
  if (!r) return '';
  if (typeof r.response === 'object' && r.response) return r.response;
  if (typeof r.response === 'string') return r.response;
  const c = r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content;
  return typeof c === 'string' ? c : '';
}
function parseJsonLoose(t) {
  if (t && typeof t === 'object') return t;
  const s = String(t || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
}

async function reelPlan(env, db, me, body) {
  const inp = reelInput(body);
  if (!inp.clips.length) return { ...simplePlan(inp), note: 'هیچ کلیپی انتخاب نشده است.' };
  if (!env.AI || typeof env.AI.run !== 'function') return { ...simplePlan(inp), note: 'هوش مصنوعی به سرور وصل نیست؛ نقشه ساده ساخته شد.' };
  const day = teheranToday();
  const used = await db.prepare('INSERT INTO ai_usage (user_id, date, n) VALUES (?,?,1) ON CONFLICT(user_id, date) DO UPDATE SET n = n + 1 RETURNING n').bind(me.id, day).first();
  if (used && used.n > AI_DAILY_LIMIT) return { ...simplePlan(inp), note: 'سقف استفاده روزانه از هوش مصنوعی پر شده؛ نقشه ساده ساخته شد.' };

  const sys = `You are a short-form video editor for an Iranian company that builds commercial refrigerators (butcher and protein-shop display fridges, single-door shop fridges, industrial stainless steel, fast-food and restaurant kitchen equipment). Customers are shop owners. The goal of every reel is trust and getting a DM or a call.
The user gives numbered raw clips (with duration in seconds and an optional label) and a request in Persian. Plan a vertical Instagram reel.
Rules:
- Return ONLY a JSON object, no prose.
- "segments": ordered list of {"clip": clip number, "seconds": how long to use, "text": short Persian on-screen text for that shot (max 6 words, may be empty)}. Use each clip at most once. Put the most eye-catching clip first. Each shot 1.5 to 4 seconds unless a clip is someone talking (then up to 8). Total length close to the target seconds.
- "hook": Persian hook text for the first 3 seconds, max 8 words, creates curiosity or names the customer's problem.
- "cta": Persian call to action, max 10 words, e.g. asking to DM the word «قیمت».
- "caption": Persian Instagram caption: 1 catchy first line, 2-3 short lines, the CTA, then 5 to 8 relevant Persian hashtags.
- "look": one of "natural", "bright", "vivid".
- "keepAudio": false if the clips are just workshop footage without speech, true if someone talks.
- Never invent technical numbers (temperatures, steel grade, warranty, prices) that the user did not give.`;
  const user = `Request: ${inp.prompt || '(none)'}\nTarget length: ${Math.round(inp.target)} seconds\nClips:\n` +
    inp.clips.map(c => `${c.n}: ${c.dur.toFixed(1)}s${c.label ? ' - ' + c.label : ''}`).join('\n');
  for (const model of AI_MODELS) {
    try {
      const r = await env.AI.run(model, { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], max_tokens: 1200, temperature: 0.4 });
      const p = cleanPlan(parseJsonLoose(aiText(r)), inp);
      if (p) return p;
    } catch (e) { /* مدل بعدی */ }
  }
  return { ...simplePlan(inp), note: 'هوش مصنوعی جواب درستی نداد؛ نقشه ساده ساخته شد.' };
}

let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch(SCHEMA.map(s => db.prepare(s)));
  ready = true;
}

async function auth(req, db) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!t) return null;
  const u = await db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND u.active = 1').bind(t).first();
  if (u) u._token = t;
  return u;
}
const pubUser = u => ({ id: u.id, name: u.name, username: u.username, role: u.role, areas: u.areas || '', active: u.active });

async function newSession(db, u) {
  const token = rid();
  if (u.pass) {
    // فقط اگر رمز هنوز همان رمزی است که بررسی شد (تغییر هم‌زمان رمز، این ورود را باطل می‌کند)
    const r = await db.prepare('INSERT INTO sessions (token, user_id, created_at) SELECT ?, id, ? FROM users WHERE id = ? AND pass = ? AND salt = ? AND active = 1')
      .bind(token, Date.now(), u.id, u.pass, u.salt).run();
    if (!r.meta || r.meta.changes !== 1) return null;
  } else {
    await db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?,?,?)').bind(token, u.id, Date.now()).run();
  }
  return { token, user: pubUser(u) };
}

function asciiDigits(s) { return s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }
function teheranToday() {
  const p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
  return `${p.year}-${p.month}-${p.day}`;
}
function daysAgo(d, n) { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() - n); return t.toISOString().slice(0, 10); }

async function handleApi(req, env, path) {
  const db = env.DB;
  if (!db) return err('دیتابیس D1 به Worker وصل نشده (Binding با نام DB بسازید).', 500);
  await init(db);
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  const count = async () => (await db.prepare('SELECT COUNT(*) AS c FROM users').first()).c;

  if (path === 'status') return json({ ok: true, needsSetup: (await count()) === 0 });

  if (path === 'setup') {
    if ((await count()) > 0) return err('سرور قبلاً راه‌اندازی شده است.');
    if (env.SETUP_CODE && str(body.code, 200) !== asciiDigits(String(env.SETUP_CODE).trim())) return err('کد راه‌اندازی اشتباه است.', 403);
    const name = str(body.name, 80) || 'مدیر', username = str(body.username, 40).toLowerCase(), pw = str(body.password, 100);
    if (!/^[a-z0-9._-]{3,}$/.test(username)) return err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
    if (pw.length < 6) return err('رمز عبور حداقل ۶ حرف باشد.');
    const salt = rid(8), id = rid(6);
    const claim = await db.prepare('INSERT INTO users (id,name,username,pass,salt,role,areas,active,created_at) SELECT ?,?,?,?,?,?,?,1,? WHERE NOT EXISTS (SELECT 1 FROM users)')
      .bind(id, name, username, await hashPass(pw, salt), salt, 'admin', SEED_AREAS.map(a => a[0]).join(','), Date.now()).run();
    if (!claim.meta || !claim.meta.changes) return err('سرور قبلاً راه‌اندازی شده است.');
    if (!(await db.prepare('SELECT COUNT(*) AS c FROM areas').first()).c) await seed(db).catch(() => {});
    return json(await newSession(db, { id, name, username, role: 'admin', areas: SEED_AREAS.map(a => a[0]).join(','), active: 1 }));
  }

  if (path === 'login') {
    const username = str(body.username, 40).toLowerCase();
    const u = await db.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
    if (!u || (await hashPass(str(body.password, 100), u.salt)) !== u.pass) return err('نام کاربری یا رمز اشتباه است.', 401);
    if (!u.active) return err('حساب شما غیرفعال است. با مدیر تماس بگیرید.', 403);
    const s = await newSession(db, u);
    return s ? json(s) : err('نام کاربری یا رمز اشتباه است.', 401);
  }

  const me = await auth(req, db);
  if (!me) return err('ابتدا وارد شوید.', 401);
  const admin = me.role === 'admin';

  if (path === 'logout') { await db.prepare('DELETE FROM sessions WHERE token = ?').bind(me._token).run(); return json({ ok: true }); }

  if (path === 'bootstrap') {
    if (admin && !(await db.prepare('SELECT COUNT(*) AS c FROM areas').first()).c) await seed(db); // اگر نمونه‌ها در راه‌اندازی ثبت نشدند
    await seedLessons(db);
    const from = daysAgo(teheranToday(), 62);
    const [areas, tasks, users, reports, lessons, done] = await Promise.all([
      db.prepare('SELECT id,name FROM areas ORDER BY sort, rowid').all(),
      db.prepare('SELECT * FROM tasks ORDER BY sort, rowid').all(),
      admin ? db.prepare('SELECT * FROM users ORDER BY role, created_at').all() : db.prepare('SELECT * FROM users WHERE id = ?').bind(me.id).all(),
      admin ? db.prepare('SELECT * FROM reports WHERE date >= ? ORDER BY date DESC, updated_at DESC').bind(from).all()
            : db.prepare('SELECT * FROM reports WHERE date >= ? AND user_id = ? ORDER BY date DESC, updated_at DESC').bind(from, me.id).all(),
      db.prepare(admin ? 'SELECT * FROM lessons ORDER BY sort, rowid' : 'SELECT * FROM lessons WHERE active = 1 ORDER BY sort, rowid').all(),
      // درس‌هایی که کامل شده‌اند (همه زمان‌ها، نه فقط ۶۲ روز اخیر)
      admin ? db.prepare("SELECT user_id, task_id, MAX(date) AS date FROM reports WHERE task_id LIKE 'L-%' AND status = 'done' GROUP BY user_id, task_id").all()
            : db.prepare("SELECT user_id, task_id, MAX(date) AS date FROM reports WHERE task_id LIKE 'L-%' AND status = 'done' AND user_id = ? GROUP BY task_id").bind(me.id).all(),
    ]);
    await acSeed(db, Date.now());
    const acUnread = (await db.prepare('SELECT COUNT(*) AS c FROM ac_notifs WHERE user_id = ? AND read_at IS NULL').bind(me.id).first()).c;
    return json({ user: pubUser(me), areas: areas.results, tasks: tasks.results, users: users.results.map(pubUser), reports: reports.results, lessons: lessons.results, lessonsDone: done.results, acUnread });
  }

  if (path === 'report') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.task_id, true) || !okId(body.area, true)) return err('شناسه گزارش نامعتبر است.');
    const ex = await db.prepare('SELECT user_id FROM reports WHERE id = ?').bind(id).first();
    if (ex && ex.user_id !== me.id && !admin) return err('اجازه ویرایش این گزارش را ندارید.', 403);
    const status = ['done', 'partial', 'problem'].includes(body.status) ? body.status : 'done';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : teheranToday();
    const res = await db.prepare(`INSERT INTO reports (id,user_id,task_id,task_title,area,date,status,value,note,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET task_id=excluded.task_id, task_title=excluded.task_title, area=excluded.area, status=excluded.status, value=excluded.value, note=excluded.note, updated_at=excluded.updated_at
      WHERE reports.user_id = ? OR ? = 1`)
      .bind(id, ex ? ex.user_id : me.id, str(body.task_id, 40), str(body.task_title, 300), str(body.area, 40), date, status, str(body.value, 30), str(body.note, 3000), Date.now(), me.id, admin ? 1 : 0).run();
    // اگر هم‌زمان کس دیگری همین شناسه را ساخته باشد، شرط بالا نوشتن را رد می‌کند
    if (!res.meta || !res.meta.changes) return err('اجازه ویرایش این گزارش را ندارید.', 403);
    return json({ ok: true });
  }

  if (path === 'reel-plan') return json(await reelPlan(env, db, me, body));

  // آکادمی هوشمند (درس روز، آزمون، امتیاز، مربی، پنل مدیر): مسیرهای ac/…
  const acRes = await academyApi(env, db, me, admin, path, body);
  if (acRes) return acRes;

  if (path === 'password') {
    if ((await hashPass(str(body.old, 100), me.salt)) !== me.pass) return err('رمز فعلی اشتباه است.');
    if (str(body.new).length < 4) return err('رمز جدید حداقل ۴ حرف باشد.');
    const salt = rid(8), np = await hashPass(str(body.new, 100), salt);
    // فقط اگر رمز در این فاصله (مثلاً با بازنشانی مدیر) عوض نشده باشد
    const [u] = await db.batch([
      db.prepare('UPDATE users SET pass = ?, salt = ? WHERE id = ? AND pass = ? AND salt = ?').bind(np, salt, me.id, me.pass, me.salt),
      db.prepare('DELETE FROM sessions WHERE user_id = ? AND token != ? AND (SELECT pass FROM users WHERE id = ?) = ?').bind(me.id, me._token, me.id, np),
    ]);
    if (!u.meta || u.meta.changes !== 1) return err('رمز در همین حین تغییر کرد؛ دوباره وارد شوید و تلاش کنید.', 409);
    return json({ ok: true });
  }

  // ----- فقط مدیر -----
  if (!admin) return err('این بخش فقط برای مدیر است.', 403);

  if (path === 'comment') {
    if (!okId(body.id)) return err('شناسه نامعتبر');
    await db.prepare('UPDATE reports SET admin_comment = ? WHERE id = ?').bind(str(body.comment, 2000), str(body.id, 40)).run();
    return json({ ok: true });
  }
  if (path === 'task') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.area, true) || !okId(body.assignee, true)) return err('شناسه نامعتبر');
    if (body.delete) { await db.prepare('DELETE FROM tasks WHERE id = ?').bind(id).run(); return json({ ok: true }); }
    const kind = ['goal', 'daily', 'weekly'].includes(body.kind) ? body.kind : 'daily';
    await db.prepare(`INSERT INTO tasks (id,area,kind,title,target,assignee,active,sort) VALUES (?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM tasks))
      ON CONFLICT(id) DO UPDATE SET area=excluded.area, kind=excluded.kind, title=excluded.title, target=excluded.target, assignee=excluded.assignee, active=excluded.active`)
      .bind(id, str(body.area, 40), kind, str(body.title, 300), str(body.target, 1000), str(body.assignee, 40), body.active ? 1 : 0).run();
    return json({ ok: true });
  }
  if (path === 'lesson') {
    const id = str(body.id, 40);
    if (!okId(id) || !okId(body.area, true)) return err('شناسه نامعتبر');
    if (body.delete) { await db.prepare('DELETE FROM lessons WHERE id = ?').bind(id).run(); return json({ ok: true }); }
    const topic = ['sales', 'marketing', 'service'].includes(body.topic) ? body.topic : 'sales';
    await db.prepare(`INSERT INTO lessons (id,area,topic,title,body,exercise,metric,sort,active) VALUES (?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM lessons),?)
      ON CONFLICT(id) DO UPDATE SET area=excluded.area, topic=excluded.topic, title=excluded.title, body=excluded.body, exercise=excluded.exercise, metric=excluded.metric, active=excluded.active`)
      .bind(id, str(body.area, 40), topic, str(body.title, 300), str(body.body, 8000), str(body.exercise, 3000), str(body.metric, 200), body.active ? 1 : 0).run();
    return json({ ok: true });
  }
  if (path === 'area') {
    if (!okId(body.id)) return err('شناسه نامعتبر');
    await db.prepare(`INSERT INTO areas (id,name,sort) VALUES (?,?,(SELECT COALESCE(MAX(sort),0)+1 FROM areas)) ON CONFLICT(id) DO UPDATE SET name=excluded.name`)
      .bind(str(body.id, 40), str(body.name, 100)).run();
    return json({ ok: true });
  }
  if (path === 'user') {
    const id = str(body.id, 40), username = str(body.username, 40).toLowerCase(), pw = str(body.password, 100);
    if (!okId(id) || !okIds(body.areas)) return err('شناسه نامعتبر');
    if (!/^[a-z0-9._-]{3,}$/.test(username)) return err('نام کاربری باید حداقل ۳ حرف انگلیسی یا عدد باشد.');
    const dup = await db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').bind(username, id).first();
    if (dup) return err('این نام کاربری قبلاً استفاده شده است.');
    const role = body.role === 'admin' ? 'admin' : 'employee';
    const active = body.active ? 1 : 0;
    if (id === me.id && (role !== 'admin' || !active)) return err('نمی‌توانید نقش مدیر یا فعال‌بودن حساب خودتان را بردارید.');
    const ex = await db.prepare('SELECT id FROM users WHERE id = ?').bind(id).first();
    if (!ex) {
      if (pw.length < 4) return err('رمز حداقل ۴ حرف باشد.');
      const salt = rid(8);
      await db.prepare('INSERT INTO users (id,name,username,pass,salt,role,areas,active,created_at) VALUES (?,?,?,?,?,?,?,?,?)')
        .bind(id, str(body.name, 80), username, await hashPass(pw, salt), salt, role, str(body.areas, 300), active, Date.now()).run();
    } else {
      // برداشتن مدیر یا غیرفعال‌کردن فقط وقتی که مدیر فعال دیگری بماند (در همان دستور، برای درخواست‌های هم‌زمان)
      const up = await db.prepare(`UPDATE users SET name=?, username=?, role=?, areas=?, active=? WHERE id=?
        AND (? = 1 OR EXISTS (SELECT 1 FROM users o WHERE o.id != ? AND o.role = 'admin' AND o.active = 1))`)
        .bind(str(body.name, 80), username, role, str(body.areas, 300), active, id, role === 'admin' && active ? 1 : 0, id).run();
      if (!up.meta || !up.meta.changes) return err('دست‌کم یک مدیر فعال باید بماند.', 409);
      if (pw) { const salt = rid(8); await db.batch([db.prepare('UPDATE users SET pass=?, salt=? WHERE id=?').bind(await hashPass(pw, salt), salt, id), db.prepare('DELETE FROM sessions WHERE user_id = ? AND token != ?').bind(id, me._token)]); }
      if (!active) await db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(id).run();
    }
    return json({ ok: true });
  }
  return err('مسیر نامعتبر', 404);
}

// __ACADEMY__

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (url.pathname.startsWith('/api/')) {
      // اگر Cron Trigger تعریف نشده باشد، زمان‌بندی آکادمی با همین درخواست‌ها جلو می‌رود
      if (env.DB && ctx && ctx.waitUntil) ctx.waitUntil(acMaybeTick(env).catch(() => {}));
      try { return await handleApi(req, env, url.pathname.slice(5)); }
      catch (e) { return err('خطای سرور: ' + (e && e.message || e), 500); }
    }
    return new Response(APP_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
  },
  // Cron Trigger (پیشنهاد: هر ۱۵ دقیقه، */15 * * * *): انتشار ۸ صبح، یادآوری ۱۸ و ۲۱، پایان مهلت ۲۲، تولید درس
  async scheduled(event, env, ctx) {
    const now = typeof env.TEST_NOW === 'function' ? env.TEST_NOW() : (event && event.scheduledTime) || Date.now();
    try { await acTick(env, now); }
    catch (e) { if (env.DB) await acLog(env.DB, 'error', 'cron', 'اجرای زمان‌بندی ناموفق: ' + (e && e.message || e), '', now); throw e; }
  },
};
