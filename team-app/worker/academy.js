// ================= آکادمی هوشمند آموزش روزانه =================
// این بخش در build.js داخل worker.js قرار می‌گیرد (پیش از export default).
// همه زمان‌بندی‌ها سمت سرور است: Cron Trigger هر ۱۵ دقیقه acTick را صدا می‌زند؛
// اگر Cron تعریف نشده باشد، درخواست‌های اپ هم (حداکثر هر ۱۰ دقیقه یک‌بار) همان کار را انجام می‌دهند.
// ایران از ۱۴۰۱ ساعت تابستانی ندارد: همیشه UTC+03:30.

const AC_SEED = __AC_SEED__;
const TZ_MIN = 210;
const AC_TOPICS = {
  marketing: 'بازاریابی و مارکتینگ', sales: 'تکنیک‌های حرفه‌ای فروش', psychology: 'روان‌شناسی مشتری',
  negotiation: 'مذاکره و متقاعدسازی', objections: 'مدیریت اعتراضات مشتری', loyalty: 'مشتری‌مداری و وفادارسازی',
  digital: 'بازاریابی دیجیتال', content: 'تولید محتوا و تبلیغات', crm: 'مدیریت ارتباط با مشتری',
  conversion: 'افزایش نرخ تبدیل', salesmgmt: 'مدیریت تیم فروش', communication: 'مهارت‌های ارتباطی',
  time: 'مدیریت زمان و بهره‌وری', leadership: 'اصول مدیریت و رهبری', ai: 'هوش مصنوعی در کسب‌وکار',
};
const AC_TOPIC_IDS = Object.keys(AC_TOPICS);
// واژه‌های کلیدی برای پیدا کردن مقاله مناسب هر موضوع در منابع انگلیسی
const AC_KEYWORDS = {
  marketing: ['marketing', 'brand', 'positioning', 'segment', 'campaign', 'pricing', 'market share', 'go-to-market'],
  sales: ['sales', 'selling', 'prospect', 'pipeline', 'closing', 'close deals', 'quota', 'deal', 'cold call', 'outreach', 'discovery call', 'salesperson', 'reps'],
  psychology: ['psychology', 'behavior', 'behaviour', 'buyer', 'bias', 'emotion', 'trust', 'decision-making', 'consumer'],
  negotiation: ['negotiat', 'persua', 'influence', 'concession', 'bargain'],
  objections: ['objection', 'pushback', 'rejection', 'too expensive', 'handle no'],
  loyalty: ['loyalty', 'retention', 'customer experience', 'churn', 'satisfaction', 'referral', 'customer service', 'customer success'],
  digital: ['digital', 'seo', 'social media', 'advertis', 'search', 'instagram', 'email marketing', 'online', 'youtube', 'tiktok'],
  content: ['content', 'video', 'storytelling', 'copywriting', 'creative', 'blog', 'creator'],
  crm: ['crm', 'customer relationship', 'follow-up', 'follow up', 'customer data', 'database', 'lead management'],
  conversion: ['conversion', 'funnel', 'landing page', 'checkout', 'optimization', 'a/b', 'cro'],
  salesmgmt: ['sales team', 'sales manager', 'sales leader', 'coaching', 'compensation', 'forecast', 'sales enablement', 'sales process'],
  communication: ['communicat', 'listening', 'conversation', 'feedback', 'presentation', 'rapport', 'storytelling'],
  time: ['productivity', 'time management', 'focus', 'prioriti', 'habit', 'burnout', 'meeting'],
  leadership: ['leader', 'leadership', 'manager', 'management', 'culture', 'strategy', 'team'],
  ai: ['\\bai\\b', 'artificial intelligence', 'generative', 'chatgpt', 'automation', 'agentic', 'llm', 'machine learning'],
};
const AC_DEFAULT_SOURCES = [
  ['hubspot-sales', 'HubSpot Sales Blog', 'https://blog.hubspot.com/sales/rss.xml', 'rss', ''],
  ['hubspot-marketing', 'HubSpot Marketing Blog', 'https://blog.hubspot.com/marketing/rss.xml', 'rss', ''],
  ['hubspot-service', 'HubSpot Service Blog', 'https://blog.hubspot.com/service/rss.xml', 'rss', ''],
  ['salesforce', 'Salesforce Blog', 'https://www.salesforce.com/blog/feed/', 'rss', ''],
  ['mckinsey', 'McKinsey Insights', 'https://www.mckinsey.com/insights/rss', 'rss', ''],
  ['mitsmr', 'MIT Sloan Management Review', 'https://sloanreview.mit.edu/feed/', 'rss', ''],
  ['hbr', 'Harvard Business Review (Sales & Marketing)', 'https://hbr.org/topic/subject/sales-and-marketing?sort=newest', 'html', '^https://hbr\\.org/20\\d\\d/\\d\\d/[a-z0-9-]+$'],
  ['thinkgoogle', 'Think with Google', 'https://business.google.com/us/think/search-and-video/', 'html', '^https://business\\.google\\.com/us/think/[a-z-]+/[a-z0-9-]+/$'],
  ['shopify', 'Shopify Blog', 'https://www.shopify.com/blog', 'html', '^https://www\\.shopify\\.com/blog/[a-z0-9-]+$'],
];
const AC_DEFAULT_CFG = {
  times: { gen: '14:00', publish: '08:00', rem1: '18:00', rem2: '21:00', deadline: '22:00', early: '12:00' },
  mode: 'auto', paused: false, topics: AC_TOPIC_IDS.slice(),
  points: { complete: 10, perfect: 10, early: 5, weekly: 20 },
  maxAgeDays: 120, showBoard: true,
  notifText: 'درس جدید امروز منتشر شد! امروز فقط ۵ دقیقه برای یادگیری یک مهارت جدید وقت بگذارید. مهلت تکمیل درس تا ساعت ۲۲ است.',
};
const AC_BADGES = {
  first: ['🌱', 'اولین قدم', 'اولین درس را کامل کرد'],
  ten: ['📚', 'ده درس', '۱۰ درس کامل'],
  thirty: ['🏛', 'سی درس', '۳۰ درس کامل'],
  streak5: ['🔥', 'پنج روز پیاپی', '۵ درس پشت‌سرهم به‌موقع'],
  perfect3: ['🎯', 'دقیق', '۳ آزمون با نمره کامل'],
  early5: ['🌅', 'سحرخیز', '۵ درس قبل از ظهر'],
  master: ['🏅', 'استاد موضوع', 'میانگین ۹۰٪ در دست‌کم ۳ درس یک موضوع'],
};

SCHEMA.push(
  `CREATE TABLE IF NOT EXISTS ac_sources (id TEXT PRIMARY KEY, name TEXT, url TEXT, kind TEXT DEFAULT 'rss', pattern TEXT DEFAULT '', enabled INTEGER DEFAULT 1, last_at INTEGER, last_ok_at INTEGER, last_error TEXT DEFAULT '', last_count INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS ac_items (id TEXT PRIMARY KEY, source_id TEXT, url TEXT, title TEXT, norm TEXT, summary TEXT, body TEXT DEFAULT '', pub_date TEXT, fetched_at INTEGER, status TEXT DEFAULT 'new', reason TEXT DEFAULT '')`,
  `CREATE INDEX IF NOT EXISTS ac_items_st ON ac_items(status, pub_date)`,
  `CREATE TABLE IF NOT EXISTS ac_lessons (id TEXT PRIMARY KEY, topic TEXT, title TEXT, norm TEXT, summary TEXT, body TEXT, example TEXT, technique TEXT, exercise TEXT, keypoints TEXT, quiz TEXT, source_name TEXT DEFAULT '', source_url TEXT DEFAULT '', source_title TEXT DEFAULT '', source_date TEXT DEFAULT '', origin TEXT DEFAULT 'ai', status TEXT DEFAULT 'draft', model TEXT DEFAULT '', created_at INTEGER, reviewed_by TEXT DEFAULT '', reviewed_at INTEGER, edited INTEGER DEFAULT 0, note TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS ac_daily (id TEXT PRIMARY KEY, date TEXT, group_id TEXT, lesson_id TEXT, published_at INTEGER, deadline_at INTEGER, closed INTEGER DEFAULT 0, manual INTEGER DEFAULT 0, UNIQUE(date, group_id))`,
  `CREATE TABLE IF NOT EXISTS ac_progress (user_id TEXT, daily_id TEXT, lesson_id TEXT, date TEXT, viewed_at INTEGER, completed_at INTEGER, status TEXT, score INTEGER, total INTEGER, PRIMARY KEY (user_id, daily_id))`,
  `CREATE TABLE IF NOT EXISTS ac_attempts (id TEXT PRIMARY KEY, user_id TEXT, lesson_id TEXT, daily_id TEXT DEFAULT '', topic TEXT, answers TEXT, score INTEGER, total INTEGER, first INTEGER DEFAULT 0, created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_att_user ON ac_attempts(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS ac_points (id TEXT PRIMARY KEY, user_id TEXT, date TEXT, kind TEXT, pts INTEGER, ref TEXT, created_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_pts_date ON ac_points(date)`,
  `CREATE TABLE IF NOT EXISTS ac_notifs (id TEXT PRIMARY KEY, user_id TEXT, kind TEXT, title TEXT, body TEXT, created_at INTEGER, read_at INTEGER, pushed_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ac_notif_user ON ac_notifs(user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS ac_groups (id TEXT PRIMARY KEY, name TEXT, topics TEXT DEFAULT '', workdays TEXT DEFAULT '6,0,1,2,3,4', active INTEGER DEFAULT 1)`,
  `CREATE TABLE IF NOT EXISTS ac_members (user_id TEXT PRIMARY KEY, group_id TEXT)`,
  `CREATE TABLE IF NOT EXISTS ac_holidays (date TEXT PRIMARY KEY, note TEXT)`,
  `CREATE TABLE IF NOT EXISTS ac_jobs (k TEXT PRIMARY KEY, status TEXT, attempts INTEGER DEFAULT 0, last_error TEXT DEFAULT '', next_at INTEGER DEFAULT 0, updated_at INTEGER, data TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS ac_log (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, level TEXT, kind TEXT, msg TEXT, user_id TEXT DEFAULT '')`,
);

// ---------- ابزار زمان (تهران) ----------
const acNow = env => (env && typeof env.TEST_NOW === 'function') ? env.TEST_NOW() : Date.now(); // فقط تست‌ها تابع می‌دهند
function tparts(ms) { const d = new Date(ms + TZ_MIN * 60000), iso = d.toISOString(); return { date: iso.slice(0, 10), hm: iso.slice(11, 16), dow: d.getUTCDay() }; }
function tts(date, hm) { const [h, m] = String(hm).split(':').map(Number); return Date.parse(date + 'T00:00:00Z') + ((h * 60 + m) - TZ_MIN) * 60000; }
const addD = (d, n) => { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const dowOf = d => new Date(d + 'T00:00:00Z').getUTCDay();
const weekSat = d => addD(d, -((dowOf(d) + 1) % 7)); // هفته از شنبه
function jParts(d) { // روز و ماه شمسی
  try { const p = {}; new Intl.DateTimeFormat('en-US-u-ca-persian', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(d + 'T12:00:00Z')).forEach(x => { p[x.type] = x.value; }); return { y: +String(p.year).replace(/\D/g, ''), m: +p.month, d: +p.day }; }
  catch (e) { return { y: 0, m: 0, d: 1 }; }
}
function jMonthStart(d) { let x = d; for (let i = 0; i < 32 && jParts(x).d !== 1; i++) x = addD(x, -1); return x; }
const HM_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

// ---------- ابزار متن ----------
const acClean = (v, max) => String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f<>]/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
const decodeEnt = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const htmlText = h => decodeEnt(String(h || '').replace(/<(script|style|noscript|svg|nav|footer|header|form)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/p>|<\/h\d>|<\/li>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t\r\f\v]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const normTitle = s => String(s || '').toLowerCase().replace(/[\u064B-\u065F\u200c]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function similar(a, b) { // شباهت واژگانی دو عنوان (Jaccard)
  const A = new Set(normTitle(a).split(' ').filter(w => w.length > 2)), B = new Set(normTitle(b).split(' ').filter(w => w.length > 2));
  if (!A.size || !B.size) return 0;
  let n = 0; A.forEach(w => { if (B.has(w)) n++; });
  return n / (A.size + B.size - n);
}
async function sha(s) { const b = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join(''); }
const wordsOf = s => String(s || '').split(/\s+/).filter(Boolean).length;
const persianRatio = s => { const l = String(s).match(/\p{L}/gu) || []; if (!l.length) return 0; return (String(s).match(/[\u0600-\u06FF]/g) || []).length / l.length; };

// ---------- تنظیمات و لاگ ----------
async function acCfg(db) {
  const r = await db.prepare("SELECT v FROM meta WHERE k = 'ac_cfg'").first();
  let c = {}; try { c = r ? JSON.parse(r.v) : {}; } catch (e) { c = {}; }
  return { ...AC_DEFAULT_CFG, ...c, times: { ...AC_DEFAULT_CFG.times, ...(c.times || {}) }, points: { ...AC_DEFAULT_CFG.points, ...(c.points || {}) }, topics: Array.isArray(c.topics) && c.topics.length ? c.topics.filter(t => AC_TOPICS[t]) : AC_DEFAULT_CFG.topics.slice() };
}
function cleanCfg(b, old) {
  const c = { ...old }, t = { ...old.times }, p = { ...old.points };
  if (b.times && typeof b.times === 'object') for (const k of Object.keys(AC_DEFAULT_CFG.times)) if (HM_RE.test(String(b.times[k] || ''))) t[k] = b.times[k];
  if (!(t.publish < t.rem1 && t.rem1 <= t.rem2 && t.rem2 < t.deadline)) throw new Error('ترتیب ساعت‌ها باید این باشد: انتشار، یادآوری اول، یادآوری دوم، پایان مهلت.');
  if (b.points && typeof b.points === 'object') for (const k of Object.keys(p)) if (b.points[k] !== undefined) p[k] = Math.max(0, Math.min(1000, Math.round(Number(b.points[k]) || 0)));
  if (b.mode === 'auto' || b.mode === 'approve') c.mode = b.mode;
  if (typeof b.paused === 'boolean') c.paused = b.paused;
  if (typeof b.showBoard === 'boolean') c.showBoard = b.showBoard;
  if (Array.isArray(b.topics)) { const ts = b.topics.filter(x => AC_TOPICS[x]); if (!ts.length) throw new Error('دست‌کم یک موضوع آموزشی انتخاب کنید.'); c.topics = ts; }
  if (b.maxAgeDays !== undefined) c.maxAgeDays = Math.max(7, Math.min(730, Math.round(Number(b.maxAgeDays) || 120)));
  if (typeof b.notifText === 'string' && b.notifText.trim()) c.notifText = acClean(b.notifText, 300);
  c.times = t; c.points = p;
  return c;
}
async function acLog(db, level, kind, msg, user, now) {
  try { await db.prepare('INSERT INTO ac_log (ts, level, kind, msg, user_id) VALUES (?,?,?,?,?)').bind(now || Date.now(), level, kind, String(msg).slice(0, 1000), user || '').run(); } catch (e) { }
}
// اعلان به مدیرها (کلید یکتا: تکراری ثبت نمی‌شود)
async function notifyAdmins(db, key, title, body, now) {
  const ads = (await db.prepare("SELECT id FROM users WHERE role = 'admin' AND active = 1").all()).results;
  if (ads.length) await db.batch(ads.map(a => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind(key + ':' + a.id, a.id, 'sys', title, body, now)));
}

let acSeeded = false;
async function acSeed(db, now) {
  if (acSeeded) return;
  if (!(await db.prepare("SELECT v FROM meta WHERE k = 'ac_seed_v1'").first())) {
    const st = [];
    AC_DEFAULT_SOURCES.forEach(s => st.push(db.prepare('INSERT OR IGNORE INTO ac_sources (id,name,url,kind,pattern,enabled) VALUES (?,?,?,?,?,1)').bind(...s)));
    st.push(db.prepare("INSERT OR IGNORE INTO ac_groups (id,name,topics,workdays,active) VALUES ('all','همه کارکنان','','6,0,1,2,3,4',1)"));
    AC_SEED.forEach((l, i) => st.push(db.prepare(`INSERT OR IGNORE INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'seed','approved',?)`).bind(l.id, l.topic, l.title, normTitle(l.title), l.summary, l.body, l.example, l.technique, l.exercise, JSON.stringify(l.keypoints), JSON.stringify(l.quiz), l.source_name || '', l.source_url || '', l.source_title || '', l.source_date || '', (now || Date.now()) - (AC_SEED.length - i) * 1000)));
    st.push(db.prepare("INSERT OR IGNORE INTO meta (k,v) VALUES ('ac_seed_v1','1')"));
    await db.batch(st);
  }
  acSeeded = true;
}

// ---------- گروه‌ها و اعضا ----------
async function acGroups(db) { return (await db.prepare('SELECT * FROM ac_groups ORDER BY rowid').all()).results; }
async function acLearners(db) { // کارکنان فعال (غیرمدیر) با گروهشان
  return (await db.prepare("SELECT u.id, u.name, u.created_at, COALESCE(m.group_id,'all') AS group_id FROM users u LEFT JOIN ac_members m ON m.user_id = u.id WHERE u.active = 1 AND u.role != 'admin' ORDER BY u.created_at").all()).results;
}
async function groupOf(db, uid) { const r = await db.prepare('SELECT group_id FROM ac_members WHERE user_id = ?').bind(uid).first(); return r ? r.group_id : 'all'; }
const workdaysOf = g => String(g.workdays || '').split(',').filter(x => /^[0-6]$/.test(x)).map(Number);
async function isWorkday(db, g, date) {
  if (!workdaysOf(g).includes(dowOf(date))) return false;
  return !(await db.prepare('SELECT 1 FROM ac_holidays WHERE date = ?').bind(date).first());
}

// ---------- موتور تحقیق: خواندن منابع ----------
async function readCapped(res, max) { // فقط ابتدای پاسخ خوانده می‌شود (فیدهای بزرگ، CPU محدود)
  if (!res.body || !res.body.getReader) return (await res.text()).slice(0, max);
  const rd = res.body.getReader(), dec = new TextDecoder(); let out = '';
  while (out.length < max) { const { done, value } = await rd.read(); if (done) break; out += dec.decode(value, { stream: true }); }
  try { rd.cancel(); } catch (e) { }
  return out.slice(0, max);
}
async function fetchText(url, max) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TeamAcademyBot/1.0)', 'Accept': 'application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.5' }, redirect: 'follow', cf: { cacheTtl: 1800 } });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return readCapped(res, max);
}
const tagVal = (blk, tag) => { const m = blk.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + tag + '>', 'i')); return m ? decodeEnt(m[1]).trim() : ''; };
function parseFeed(xml) {
  const items = [], blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks.slice(0, 40)) {
    let link = tagVal(b, 'link'); if (!link) { const m = b.match(/<link[^>]*href="([^"]+)"/i); link = m ? m[1] : ''; }
    const title = htmlText(tagVal(b, 'title'));
    const date = tagVal(b, 'pubDate') || tagVal(b, 'published') || tagVal(b, 'updated') || tagVal(b, 'dc:date');
    const full = tagVal(b, 'content:encoded') || tagVal(b, 'content');
    const desc = tagVal(b, 'description') || tagVal(b, 'summary');
    if (/^https?:\/\//.test(link) && title) items.push({ url: link.trim(), title, date, summary: htmlText(desc).slice(0, 600), body: htmlText(full).slice(0, 8000) });
  }
  return items;
}
function parseListing(html, base, pattern) {
  let re; try { re = new RegExp(pattern); } catch (e) { return []; }
  const seen = new Set(), items = [];
  const rx = /<a\s[^>]*href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/gi; let m;
  while ((m = rx.exec(html)) && items.length < 30) {
    let u; try { u = new URL(decodeEnt(m[1]), base).href; } catch (e) { continue; }
    if (!re.test(u) || seen.has(u)) continue;
    const t = htmlText(m[2]).replace(/\s+/g, ' ').trim();
    if (t.length < 12) continue;
    seen.add(u); items.push({ url: u, title: t.slice(0, 200), date: '', summary: '', body: '' });
  }
  return items;
}
const isoDate = s => { const t = Date.parse(s); return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : ''; };

async function acResearch(env, db, now) {
  const srcs = (await db.prepare('SELECT * FROM ac_sources WHERE enabled = 1 ORDER BY rowid').all()).results.slice(0, 12);
  let added = 0; const report = [];
  for (const s of srcs) {
    try {
      const txt = await fetchText(s.url, 300000);
      const items = s.kind === 'html' ? parseListing(txt, s.url, s.pattern) : parseFeed(txt);
      const st = [];
      for (const it of items) {
        const id = await sha(it.url);
        st.push(db.prepare('INSERT OR IGNORE INTO ac_items (id,source_id,url,title,norm,summary,body,pub_date,fetched_at,status) VALUES (?,?,?,?,?,?,?,?,?,?)')
          .bind(id, s.id, it.url, it.title.slice(0, 300), normTitle(it.title), it.summary, it.body, isoDate(it.date), now, 'new'));
      }
      st.push(db.prepare("UPDATE ac_sources SET last_at = ?, last_ok_at = ?, last_error = '', last_count = ? WHERE id = ?").bind(now, now, items.length, s.id));
      const res = await db.batch(st);
      const n = res.slice(0, -1).reduce((a, r) => a + ((r.meta && r.meta.changes) || 0), 0);
      added += n; report.push(s.name + ': ' + items.length + ' مورد، ' + n + ' جدید');
    } catch (e) {
      await db.prepare('UPDATE ac_sources SET last_at = ?, last_error = ? WHERE id = ?').bind(now, String(e && e.message || e).slice(0, 300), s.id).run();
      report.push(s.name + ': خطا (' + (e && e.message || e) + ')');
    }
  }
  await acLog(db, 'info', 'research', 'بررسی منابع: ' + report.join(' | '), '', now);
  return { added, report };
}

// ---------- انتخاب موضوع و مقاله ----------
function topicScore(it, topic) {
  const t = (it.title || '').toLowerCase(), s = ((it.summary || '') + ' ' + (it.body || '').slice(0, 1500)).toLowerCase();
  let n = 0;
  for (const k of AC_KEYWORDS[topic] || []) {
    const re = new RegExp(k.startsWith('\\b') ? k : k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), 'g');
    n += ((t.match(re) || []).length) * 3 + Math.min(3, (s.match(re) || []).length);
  }
  return n;
}
async function topicOrder(db, cfg, now) {
  // موضوعی که مدت بیشتری درس نداشته و تیم در آن ضعیف‌تر است جلوتر می‌آید
  // آخرین انتشار هر موضوع، و درس‌های آماده‌ای که هنوز منتشر نشده‌اند (تا چند درس هم‌موضوع پشت هم ساخته نشود)
  const last = Object.fromEntries((await db.prepare('SELECT l.topic, MAX(d.published_at) AS t FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id GROUP BY l.topic').all()).results.map(r => [r.topic, r.t]));
  const queued = new Set((await db.prepare("SELECT DISTINCT topic FROM ac_lessons l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id)").all()).results.map(r => r.topic));
  const weak = Object.fromEntries((await db.prepare('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM ac_attempts WHERE first = 1 AND total > 0 AND created_at > ? GROUP BY topic').bind(now - 60 * 864e5).all()).results.map(r => [r.topic, r]));
  return cfg.topics.map(t => {
    const days = last[t] ? (now - last[t]) / 864e5 : 60;
    const w = weak[t] && weak[t].n >= 2 ? (1 - weak[t].a) * 20 : 0;
    return { t, s: Math.min(days, 60) + w - (queued.has(t) ? 45 : 0) };
  }).sort((a, b) => b.s - a.s).map(x => x.t);
}
async function pickCandidates(db, cfg, now) {
  const from = new Date(now - cfg.maxAgeDays * 864e5).toISOString().slice(0, 10);
  const items = (await db.prepare("SELECT i.*, s.name AS source_name FROM ac_items i JOIN ac_sources s ON s.id = i.source_id WHERE i.status = 'new' AND (i.pub_date >= ? OR i.pub_date = '') ORDER BY i.fetched_at DESC LIMIT 200").bind(from).all()).results;
  const used = (await db.prepare("SELECT title FROM ac_items WHERE status = 'used' ORDER BY fetched_at DESC LIMIT 300").all()).results.map(r => r.title);
  const fresh = items.filter(it => !used.some(u => similar(u, it.title) > 0.6));
  const order = await topicOrder(db, cfg, now), out = [];
  for (const t of order) {
    const best = fresh.map(it => ({ it, s: topicScore(it, t) })).filter(x => x.s >= 3).sort((a, b) => b.s - a.s || (b.it.pub_date > a.it.pub_date ? 1 : -1)).slice(0, 2);
    best.forEach(b => out.push({ topic: t, item: b.it }));
    if (out.length >= 4) break;
  }
  return out;
}

// ---------- تولید درس با هوش مصنوعی ----------
const AC_COMPANY = 'An Iranian company with three businesses: (1) commercial refrigerators (butcher and protein-shop display fridges, single-door shop fridges, industrial stainless steel, fast-food and restaurant kitchen equipment) sold B2B to shop owners; (2) home espresso machines sold on Instagram; (3) cafe equipment and coffee beans sold to cafes. Staff do phone sales, follow-ups, Instagram DMs, store visits and content.';
function lessonPrompt(topic, it, text) {
  const sys = `You are the head of training for this company: ${AC_COMPANY}
Write ONE original daily micro-lesson in fluent, professional Persian (Farsi) for the sales and marketing staff, about the topic "${AC_TOPICS[topic]}", using the source article only as research input.
Rules:
- Do NOT translate or copy the article. Extract the most useful, practical idea and teach it in your own words, adapted to this company's customers in Iran.
- First judge the article: if it is an advertisement, too thin, not credible, or has nothing practical for this team, return {"usable": false, "reason": "..."} and nothing else.
- Never invent statistics, studies or numbers. If you mention a number from the article, say it comes from the source.
- Reading time about 5 minutes in total.
Return ONLY a JSON object with these keys:
"usable": true,
"title": Persian title, max 70 characters,
"summary": one Persian sentence,
"body": the main lesson, 350 to 600 Persian words, short paragraphs separated by blank lines, no markdown symbols,
"example": a concrete, realistic example from this company's daily work (a butcher shop buying a fridge, an Instagram customer asking about an espresso machine, or a cafe ordering beans), 60 to 150 words,
"technique": one step-by-step technique the staff can apply today, as 3 to 5 numbered lines,
"exercise": a practical exercise for today, about 10 minutes, with what to write in the report,
"keypoints": array of 3 to 5 short Persian sentences,
"quiz": array of exactly 3 multiple-choice questions, each {"q": question, "options": [4 different Persian options], "answer": index 0-3 of the correct option, "why": one-sentence Persian explanation}. Questions must test understanding and application, not memorising the article.`;
  const user = `Topic: ${AC_TOPICS[topic]} (${topic})\nSource: ${it.source_name}\nTitle: ${it.title}\nURL: ${it.url}\nPublished: ${it.pub_date || 'unknown'}\n\nArticle text:\n${text}`;
  return { sys, user };
}
function cleanLesson(raw) {
  if (!raw || typeof raw !== 'object') return { err: 'خروجی JSON نبود' };
  if (raw.usable === false) return { skip: acClean(raw.reason, 200) || 'مقاله کاربردی نبود' };
  const L = {
    title: acClean(raw.title, 90), summary: acClean(raw.summary, 300), body: acClean(raw.body, 9000), example: acClean(raw.example, 2500),
    technique: acClean(raw.technique, 2000), exercise: acClean(raw.exercise, 1500),
    keypoints: (Array.isArray(raw.keypoints) ? raw.keypoints : []).map(k => acClean(k, 240)).filter(Boolean).slice(0, 5),
  };
  const quiz = (Array.isArray(raw.quiz) ? raw.quiz : []).slice(0, 3).map(q => ({
    q: acClean(q && q.q, 300), options: (Array.isArray(q && q.options) ? q.options : []).slice(0, 4).map(o => acClean(o, 200)),
    answer: Math.round(Number(q && q.answer)), why: acClean(q && q.why, 400),
  }));
  const problems = [];
  if (L.title.length < 6) problems.push('عنوان');
  const w = wordsOf(L.body) + wordsOf(L.example) + wordsOf(L.technique);
  if (w < 330) problems.push('متن کوتاه (' + w + ' واژه)');
  if (w > 1300) problems.push('متن طولانی (' + w + ' واژه)');
  if (L.example.length < 40 || L.technique.length < 40 || L.exercise.length < 30) problems.push('مثال/تکنیک/تمرین');
  if (L.keypoints.length < 2) problems.push('نکات کلیدی');
  if (quiz.length !== 3 || quiz.some(q => q.q.length < 8 || q.options.length !== 4 || q.options.some(o => !o) || new Set(q.options).size !== 4 || !(q.answer >= 0 && q.answer <= 3) || q.why.length < 5)) problems.push('آزمون');
  if (persianRatio(L.title + L.body + L.example) < 0.75) problems.push('فارسی نیست');
  if (problems.length) return { err: 'درس ناقص: ' + problems.join('، ') };
  L.quiz = quiz;
  return { lesson: L };
}
function copiedFromSource(L, text) { // جلوگیری از کپی جمله‌های انگلیسی منبع
  const words = String(text).toLowerCase().split(/\s+/), body = (L.body + ' ' + L.example).toLowerCase();
  for (let i = 0; i + 10 <= words.length; i += 5) { const g = words.slice(i, i + 10).join(' '); if (/[a-z]/.test(g) && body.includes(g)) return true; }
  return false;
}
async function aiRun(env, sys, user, maxTokens, temp) {
  let lastErr = 'هوش مصنوعی وصل نیست (Binding با نام AI)';
  if (!env.AI || typeof env.AI.run !== 'function') throw new Error(lastErr);
  for (const model of AI_MODELS) {
    try {
      const r = await env.AI.run(model, { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], max_tokens: maxTokens, temperature: temp });
      const t = aiText(r);
      if (t) return { text: t, model };
      lastErr = model + ': پاسخ خالی';
    } catch (e) { lastErr = model + ': ' + (e && e.message || e); }
  }
  throw new Error(lastErr);
}
async function generateFrom(env, db, cfg, cand, now) {
  const it = cand.item;
  let text = it.body || '';
  if (text.length < 1500) {
    try {
      const html = await fetchText(it.url, 400000);
      const dm = html.match(/"datePublished"\s*:\s*"([^"]+)"/) || html.match(/<meta[^>]+property="article:published_time"[^>]+content="([^"]+)"/i) || html.match(/<time[^>]+datetime="([^"]+)"/i);
      if (dm && !it.pub_date) { it.pub_date = isoDate(dm[1]); await db.prepare('UPDATE ac_items SET pub_date = ? WHERE id = ?').bind(it.pub_date, it.id).run(); }
      const art = html.match(/<article[\s\S]*?<\/article>/i);
      const t2 = htmlText(art ? art[0] : html);
      if (t2.length > text.length) text = t2;
    } catch (e) { /* متن RSS کافی است یا نه، پایین بررسی می‌شود */ }
  }
  text = text.slice(0, 7000);
  // اعتبار: تاریخ انتشار معلوم و در بازه مجاز، و متن کافی
  const from = new Date(now - cfg.maxAgeDays * 864e5).toISOString().slice(0, 10);
  if (!it.pub_date || it.pub_date < from) return { reject: 'تاریخ انتشار نامعلوم یا قدیمی' };
  if (text.length < 1200) return { reject: 'متن مقاله در دسترس نبود یا خیلی کوتاه بود' };
  const { sys, user } = lessonPrompt(cand.topic, it, text);
  const r = await aiRun(env, sys, user, 6000, 0.5);
  const c = cleanLesson(parseJsonLoose(r.text));
  if (c.skip) return { reject: 'هوش مصنوعی: ' + c.skip };
  if (c.err) return { error: c.err + ' (' + r.model + ')' };
  const L = c.lesson;
  if (copiedFromSource(L, text)) return { error: 'متن درس از مقاله کپی شده بود' };
  const titles = (await db.prepare("SELECT title FROM ac_lessons WHERE status != 'rejected'").all()).results;
  if (titles.some(x => similar(x.title, L.title) > 0.6)) return { reject: 'درس تکراری: عنوان مشابه قبلاً ساخته شده' };
  const id = 'AC-' + tparts(now).date.replace(/-/g, '') + '-' + rid(3);
  const status = cfg.mode === 'approve' ? 'draft' : 'approved';
  await db.batch([
    db.prepare(`INSERT INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,model,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'ai',?,?,?)`)
      .bind(id, cand.topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(L.quiz), it.source_name, it.url, it.title, it.pub_date, status, r.model, now),
    db.prepare("UPDATE ac_items SET status = 'used', reason = ? WHERE id = ?").bind(id, it.id),
  ]);
  return { id, status, title: L.title };
}
// یک مرحله تولید: تا ۳ مقاله را امتحان می‌کند؛ درس ناقص هرگز ذخیره نمی‌شود
async function acGenerate(env, db, cfg, now) {
  const cands = await pickCandidates(db, cfg, now);
  if (!cands.length) return { none: true, msg: 'مقاله تازه و مرتبطی در منابع پیدا نشد' };
  let lastErr = '';
  for (const cand of cands.slice(0, 3)) {
    try {
      const r = await generateFrom(env, db, cfg, cand, now);
      if (r.id) { await acLog(db, 'info', 'generate', 'درس ساخته شد (' + (r.status === 'draft' ? 'منتظر تأیید' : 'تأییدشده') + '): ' + r.title + ' | منبع: ' + cand.item.url, '', now); return r; }
      if (r.reject) { await db.prepare("UPDATE ac_items SET status = 'rejected', reason = ? WHERE id = ?").bind(r.reject, cand.item.id).run(); await acLog(db, 'info', 'generate', 'مقاله رد شد: ' + cand.item.title + ' — ' + r.reject, '', now); continue; }
      lastErr = r.error;
    } catch (e) { lastErr = String(e && e.message || e); if (/AI|هوش/.test(lastErr)) break; }
  }
  if (lastErr) throw new Error(lastErr);
  return { none: true, msg: 'هیچ‌کدام از مقاله‌های تازه برای درس مناسب نبود' };
}

// ---------- انتشار، یادآوری، مهلت ----------
async function chooseLesson(db, g, date) {
  const topics = String(g.topics || '').split(',').filter(Boolean);
  const tf = topics.length ? ' AND l.topic IN (' + topics.map(() => '?').join(',') + ')' : '';
  const recent = (await db.prepare('SELECT l.topic FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 2').bind(g.id).all()).results.map(r => r.topic);
  // ۱) درس تأییدشده‌ای که هنوز برای این گروه منتشر نشده (اول درس‌های تازه تحقیق، بعد بانک درس)
  const fresh = (await db.prepare(`SELECT l.id, l.topic, l.origin FROM ac_lessons l WHERE l.status = 'approved'${tf} AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id AND d.group_id = ?) ORDER BY CASE l.origin WHEN 'seed' THEN 1 ELSE 0 END, l.created_at LIMIT 30`).bind(...topics, g.id).all()).results;
  // اولویت: درس تازه تحقیق‌شده با موضوع متفاوت از دو روز اخیر، بعد هر درس تازه، بعد بانک درس
  const ok = l => !recent.includes(l.topic), ai = fresh.filter(l => l.origin !== 'seed'), bank = fresh.filter(l => l.origin === 'seed');
  const pick = ai.find(ok) || ai[0] || bank.find(ok) || bank[0];
  if (pick) return { id: pick.id, reuse: false };
  // ۲) بازانتشار آخرین محتوای معتبر: درسی که بیش از ۳۰ روز پیش برای این گروه منتشر شده
  const old = await db.prepare(`SELECT l.id FROM ac_lessons l JOIN ac_daily d ON d.lesson_id = l.id AND d.group_id = ? WHERE l.status = 'approved'${tf} GROUP BY l.id HAVING MAX(d.date) <= ? ORDER BY MAX(d.date) LIMIT 1`).bind(g.id, ...topics, addD(date, -30)).first();
  return old ? { id: old.id, reuse: true } : null;
}
async function publishFor(db, cfg, g, date, now, lessonId, manual) {
  const id = 'D-' + date.replace(/-/g, '') + '-' + g.id;
  const deadline = tts(date, cfg.times.deadline);
  const r = await db.prepare('INSERT OR IGNORE INTO ac_daily (id,date,group_id,lesson_id,published_at,deadline_at,closed,manual) VALUES (?,?,?,?,?,?,0,?)').bind(id, date, g.id, lessonId, now, deadline, manual ? 1 : 0).run();
  if (!r.meta || !r.meta.changes) return null;
  const members = (await acLearners(db)).filter(u => u.group_id === g.id);
  const l = await db.prepare('SELECT title FROM ac_lessons WHERE id = ?').bind(lessonId).first();
  if (members.length) await db.batch(members.map(u => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)')
    .bind('pub:' + id + ':' + u.id, u.id, 'publish', '🎓 درس جدید امروز منتشر شد', cfg.notifText.replace('۲۲', faDigits(cfg.times.deadline.replace(/^0/, '').replace(/:00$/, ''))) + (l ? '\n«' + l.title + '»' : ''), now)));
  return id;
}
const faDigits = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

async function acTick(env, now, opt) {
  const db = env.DB; if (!db) return { error: 'no DB' };
  await init(db); await acSeed(db, now);
  const cfg = await acCfg(db), { date, hm } = tparts(now), T = cfg.times, out = { date, hm, did: [] };
  await db.prepare("INSERT INTO meta (k,v) VALUES ('ac_last_tick', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(String(now)).run();

  // ۱) تولید محتوا (روز قبل، تا مدیر فرصت تأیید داشته باشد): مرحله تحقیق و مرحله تولید در دو اجرای جدا (محدودیت CPU)
  if (!cfg.paused && !(opt && opt.skipGen) && hm >= T.gen) {
    const k = 'gen:' + date;
    const job = await db.prepare('SELECT * FROM ac_jobs WHERE k = ?').bind(k).first();
    const pool = (await db.prepare("SELECT COUNT(*) AS c FROM ac_lessons l WHERE l.status IN ('approved','draft') AND l.origin != 'seed' AND NOT EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id)").first()).c;
    if (!job && pool >= 3) { await db.prepare("INSERT OR IGNORE INTO ac_jobs (k,status,updated_at) VALUES (?, 'skipped', ?)").bind(k, now).run(); out.did.push('gen-skip-pool'); }
    else if (!job || (['pending', 'researched', 'retry'].includes(job.status) && now >= (job.next_at || 0))) {
      if (!job) await db.prepare("INSERT OR IGNORE INTO ac_jobs (k,status,attempts,updated_at) VALUES (?, 'pending', 0, ?)").bind(k, now).run();
      const st = job ? job.status : 'pending';
      if (st === 'pending') {
        await acResearch(env, db, now);
        await db.prepare("UPDATE ac_jobs SET status = 'researched', updated_at = ? WHERE k = ?").bind(now, k).run();
        out.did.push('research');
      } else {
        const attempts = (job.attempts || 0) + 1;
        try {
          const r = await acGenerate(env, db, cfg, now);
          await db.prepare('UPDATE ac_jobs SET status = ?, attempts = ?, last_error = ?, updated_at = ? WHERE k = ?').bind(r.id ? 'done' : 'nothing', attempts, r.msg || '', now, k).run();
          if (r.id && r.status === 'draft') await notifyAdmins(db, 'draft:' + r.id, '📝 درس تازه منتظر تأیید شماست', '«' + r.title + '» — در تب آموزش ← درس‌ها تأیید یا رد کنید. اگر تا ساعت انتشار تأیید نشود، درس تأییدشده دیگری منتشر می‌شود.', now);
          if (r.none) { await acLog(db, 'warn', 'generate', r.msg + '؛ از درس‌های تأییدشده موجود استفاده می‌شود.', '', now); }
          out.did.push(r.id ? 'generated:' + r.id : 'gen-none');
        } catch (e) {
          const msg = String(e && e.message || e);
          const fin = attempts >= 3;
          await db.prepare('UPDATE ac_jobs SET status = ?, attempts = ?, last_error = ?, next_at = ?, updated_at = ? WHERE k = ?').bind(fin ? 'failed' : 'retry', attempts, msg.slice(0, 500), now + 30 * 60000, now, k).run();
          await acLog(db, 'error', 'generate', 'تلاش ' + attempts + ' از ۳ ناموفق: ' + msg, '', now);
          if (fin) await notifyAdmins(db, 'genfail:' + date, '⚠️ تولید درس امروز ناموفق بود', 'بعد از ۳ تلاش: ' + msg.slice(0, 200) + '\nدرس فردا از درس‌های تأییدشده موجود منتشر می‌شود. جزئیات در «گزارش رویدادها».', now);
          out.did.push('gen-error');
        }
      }
    }
  }

  // ۲) انتشار، یادآوری و بستن مهلت برای هر گروه
  const groups = (await acGroups(db)).filter(g => g.active);
  let learners = null;
  for (const g of groups) {
    const daily = await db.prepare('SELECT * FROM ac_daily WHERE date = ? AND group_id = ?').bind(date, g.id).first();
    if (!daily) {
      if (hm >= T.publish && hm < T.deadline && await isWorkday(db, g, date)) {
        learners = learners || await acLearners(db);
        if (!learners.some(u => u.group_id === g.id)) continue;
        const ch = await chooseLesson(db, g, date);
        if (!ch) {
          await acLog(db, 'error', 'publish', 'هیچ درس تأییدشده‌ای برای گروه «' + g.name + '» نیست؛ امروز درسی منتشر نشد.', '', now);
          await notifyAdmins(db, 'nolesson:' + date + ':' + g.id, '⚠️ درس امروز منتشر نشد', 'برای گروه «' + g.name + '» درس تأییدشده‌ای وجود ندارد. یک درس تأیید یا دستی منتشر کنید.', now);
          continue;
        }
        const id = await publishFor(db, cfg, g, date, now, ch.id, false);
        if (id) { await acLog(db, 'info', 'publish', 'انتشار درس برای «' + g.name + '»' + (ch.reuse ? ' (بازانتشار درس قدیمی)' : '') + ': ' + ch.id, '', now); out.did.push('publish:' + g.id); }
      }
      continue;
    }
    if (daily.closed) continue;
    learners = learners || await acLearners(db);
    const members = learners.filter(u => u.group_id === g.id);
    const done = new Set((await db.prepare("SELECT user_id FROM ac_progress WHERE daily_id = ? AND status IN ('done','late')").bind(daily.id).all()).results.map(r => r.user_id));
    const open = members.filter(u => !done.has(u.id));
    if (hm >= T.deadline) {
      // پایان مهلت: ثبت وضعیت نهایی (انجام‌نشده) و بستن درس روز
      const st = open.map(u => db.prepare("INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,status) VALUES (?,?,?,?,'missed') ON CONFLICT(user_id,daily_id) DO UPDATE SET status = 'missed' WHERE ac_progress.status NOT IN ('done','late')").bind(u.id, daily.id, daily.lesson_id, date));
      st.push(db.prepare('UPDATE ac_daily SET closed = 1 WHERE id = ?').bind(daily.id));
      await db.batch(st);
      await acLog(db, 'info', 'deadline', 'پایان مهلت «' + g.name + '»: ' + (members.length - open.length) + ' از ' + members.length + ' نفر کامل کردند.', '', now);
      out.did.push('close:' + g.id);
      await weeklyBonus(db, cfg, g, date, now, members);
      continue;
    }
    for (const [key, at, title] of [['rem2', T.rem2, '⏰ آخرین یادآوری درس امروز'], ['rem1', T.rem1, '📚 درس امروز هنوز منتظر شماست']]) {
      if (hm < at) continue;
      if (open.length) {
        const left = Math.max(0, Math.round((daily.deadline_at - now) / 60000));
        const body = key === 'rem2' ? 'فقط ' + faDigits(Math.floor(left / 60)) + ' ساعت و ' + faDigits(left % 60) + ' دقیقه تا پایان مهلت مانده. ۵ دقیقه وقت بگذارید و درس و آزمون را کامل کنید.' : 'هنوز درس امروز را کامل نکرده‌اید. ۵ دقیقه وقت بگذارید؛ مهلت تا ساعت ' + faDigits(T.deadline) + ' است.';
        const res = await db.batch(open.map(u => db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind(key + ':' + daily.id + ':' + u.id, u.id, key, title, body, now)));
        const n = res.reduce((a, r) => a + ((r.meta && r.meta.changes) || 0), 0);
        if (n) out.did.push(key + ':' + g.id + ':' + n);
      }
      break; // در یک اجرا فقط یادآوری آخرِ رسیده
    }
  }
  return out;
}
// امتیاز تشویقی هفته: اگر امروز آخرین روز کاری هفته گروه است، به کسانی که همه درس‌های هفته را به‌موقع کامل کرده‌اند
async function weeklyBonus(db, cfg, g, date, now, members) {
  for (let d = addD(date, 1); dowOf(d) !== 6; d = addD(d, 1)) if (await isWorkday(db, g, d)) return;
  const ws = weekSat(date);
  const dailies = (await db.prepare('SELECT id FROM ac_daily WHERE group_id = ? AND date >= ? AND date <= ?').bind(g.id, ws, date).all()).results;
  if (dailies.length < 2 || !cfg.points.weekly) return;
  const rows = (await db.prepare(`SELECT user_id, COUNT(*) AS n FROM ac_progress WHERE status = 'done' AND daily_id IN (${dailies.map(() => '?').join(',')}) GROUP BY user_id`).bind(...dailies.map(x => x.id)).all()).results;
  const full = rows.filter(r => r.n === dailies.length && members.some(u => u.id === r.user_id));
  if (!full.length) return;
  await db.batch(full.flatMap(r => [
    db.prepare('INSERT OR IGNORE INTO ac_points (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)').bind('w:' + g.id + ':' + ws + ':' + r.user_id, r.user_id, date, 'weekly', cfg.points.weekly, ws, now),
    db.prepare('INSERT OR IGNORE INTO ac_notifs (id,user_id,kind,title,body,created_at) VALUES (?,?,?,?,?,?)').bind('wk:' + ws + ':' + r.user_id, r.user_id, 'reward', '🏆 هفته کامل!', 'همه درس‌های این هفته را به‌موقع کامل کردید: ' + faDigits(cfg.points.weekly) + ' امتیاز تشویقی گرفتید.', now),
  ]));
  await acLog(db, 'info', 'points', 'امتیاز هفتگی «' + g.name + '» برای ' + full.length + ' نفر', '', now);
}

// اجرای خودکار بدون Cron: درخواست‌های اپ حداکثر هر ۱۰ دقیقه یک‌بار زمان‌بندی را جلو می‌برند (بدون تولید محتوا)
let acLastCheck = 0;
async function acMaybeTick(env) {
  const now = acNow(env);
  if (now - acLastCheck < 10 * 60000) return;
  acLastCheck = now;
  const r = await env.DB.prepare("SELECT v FROM meta WHERE k = 'ac_last_tick'").first();
  if (r && now - Number(r.v) < 10 * 60000) return;
  await acTick(env, now, { skipGen: true });
}

// ---------- داده‌های کارمند ----------
const parseJ = (s, d) => { try { const v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } };
function lessonOut(l, withAnswers) {
  const quiz = parseJ(l.quiz, []);
  return {
    id: l.id, topic: l.topic, topicName: AC_TOPICS[l.topic] || '', title: l.title, summary: l.summary, body: l.body, example: l.example, technique: l.technique, exercise: l.exercise,
    keypoints: parseJ(l.keypoints, []), quiz: quiz.map(q => withAnswers ? q : { q: q.q, options: q.options }),
    source: { name: l.source_name, url: l.source_url, title: l.source_title, date: l.source_date }, origin: l.origin, status: l.status, created_at: l.created_at, model: l.model, edited: l.edited, note: l.note,
  };
}
async function canSee(db, me, lessonId) {
  if (me.role === 'admin') return true;
  const g = await groupOf(db, me.id);
  if (await db.prepare('SELECT 1 FROM ac_daily WHERE lesson_id = ? AND group_id = ?').bind(lessonId, g).first()) return true;
  // درس‌های تأییدشده‌ای که به‌عنوان آموزش تکمیلی پیشنهاد می‌شوند
  return !!(await db.prepare("SELECT 1 FROM ac_lessons WHERE id = ? AND status = 'approved' AND EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = ac_lessons.id)").bind(lessonId).first());
}
async function myPoints(db, uid, from, to) { return (await db.prepare('SELECT COALESCE(SUM(pts),0) AS p FROM ac_points WHERE user_id = ? AND date >= ? AND date <= ?').bind(uid, from, to).first()).p; }
async function board(db, from, to) {
  const learners = await acLearners(db);
  const pts = Object.fromEntries((await db.prepare('SELECT user_id, SUM(pts) AS p FROM ac_points WHERE date >= ? AND date <= ? GROUP BY user_id').bind(from, to).all()).results.map(r => [r.user_id, r.p]));
  const rows = learners.map(u => ({ id: u.id, name: u.name, pts: pts[u.id] || 0 })).sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
  let rank = 0, prev = null;
  rows.forEach((r, i) => { if (r.pts !== prev) { rank = i + 1; prev = r.pts; } r.rank = rank; });
  return rows;
}
async function acProfile(db, cfg, uid, now) {
  const { date } = tparts(now);
  const prog = (await db.prepare('SELECT p.*, l.topic, l.title FROM ac_progress p LEFT JOIN ac_lessons l ON l.id = p.lesson_id WHERE p.user_id = ? ORDER BY p.date DESC').bind(uid).all()).results;
  const atts = (await db.prepare('SELECT topic, score, total, created_at, lesson_id FROM ac_attempts WHERE user_id = ? AND first = 1 ORDER BY created_at').bind(uid).all()).results;
  const topics = {};
  atts.forEach(a => { const t = topics[a.topic] = topics[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.total ? a.score / a.total : 0; });
  const tstats = Object.entries(topics).map(([t, v]) => ({ topic: t, name: AC_TOPICS[t] || t, n: v.n, avg: Math.round(v.s * 100 / v.n) })).sort((a, b) => b.avg - a.avg);
  const strong = tstats.filter(t => t.n >= 2 && t.avg >= 80), weak = tstats.filter(t => t.avg < 60).sort((a, b) => a.avg - b.avg);
  // درس‌هایی که مهلتشان گذشته یا امروز تمام شده‌اند
  const due = prog.filter(p => p.status === 'done' || p.status === 'late' || p.status === 'missed' || p.date < date);
  const done = prog.filter(p => p.status === 'done' || p.status === 'late');
  const avg = atts.length ? Math.round(atts.reduce((a, x) => a + (x.total ? x.score / x.total : 0), 0) * 100 / atts.length) : null;
  const last30 = due.filter(p => p.date >= addD(date, -30));
  const participation = last30.length ? Math.round(last30.filter(p => p.status === 'done' || p.status === 'late').length * 100 / last30.length) : null;
  // روند ۸ هفته اخیر
  const trend = [];
  for (let i = 7; i >= 0; i--) {
    const ws = addD(weekSat(date), -7 * i), we = addD(ws, 6);
    const wp = due.filter(p => p.date >= ws && p.date <= we), wa = atts.filter(a => { const d = tparts(a.created_at).date; return d >= ws && d <= we; });
    trend.push({ week: ws, pub: wp.length, done: wp.filter(p => p.status === 'done' || p.status === 'late').length, avg: wa.length ? Math.round(wa.reduce((a, x) => a + x.score / x.total, 0) * 100 / wa.length) : null });
  }
  // نشان‌ها
  const badges = [];
  const onTime = prog.filter(p => p.status === 'done');
  if (done.length >= 1) badges.push('first');
  if (done.length >= 10) badges.push('ten');
  if (done.length >= 30) badges.push('thirty');
  let run = 0, best = 0; due.slice().reverse().forEach(p => { if (p.status === 'done') { run++; best = Math.max(best, run); } else if (p.date < date) run = 0; });
  if (best >= 5) badges.push('streak5');
  if (atts.filter(a => a.total && a.score === a.total).length >= 3) badges.push('perfect3');
  const earlyN = (await db.prepare("SELECT COUNT(*) AS c FROM ac_points WHERE user_id = ? AND kind = 'early'").bind(uid).first()).c;
  if (earlyN >= 5) badges.push('early5');
  const masters = tstats.filter(t => t.n >= 3 && t.avg >= 90).map(t => t.name);
  if (masters.length) badges.push('master');
  // آموزش تکمیلی: درس‌های منتشرشده در موضوع‌های ضعیف که هنوز آزمونش را نداده
  const tried = new Set(atts.map(a => a.lesson_id));
  let recs = [];
  if (weak.length) {
    const wt = weak.slice(0, 3).map(w => w.topic);
    recs = (await db.prepare(`SELECT l.id, l.title, l.topic FROM ac_lessons l WHERE l.status = 'approved' AND l.topic IN (${wt.map(() => '?').join(',')}) AND EXISTS (SELECT 1 FROM ac_daily d WHERE d.lesson_id = l.id) ORDER BY l.created_at DESC LIMIT 20`).bind(...wt).all()).results
      .filter(l => !tried.has(l.id)).slice(0, 3).map(l => ({ ...l, topicName: AC_TOPICS[l.topic] }));
  }
  const missedRecent = prog.filter(p => p.status === 'missed').slice(0, 5).map(p => ({ lesson_id: p.lesson_id, title: p.title, date: p.date }));
  return {
    completed: done.length, onTime: onTime.length, avg, participation, strong, weak, topics: tstats, trend, badges, masters, recs, missedRecent,
    streak: run, history: prog.slice(0, 40).map(p => ({ date: p.date, lesson_id: p.lesson_id, title: p.title, topic: p.topic, status: p.status, score: p.score, total: p.total })),
  };
}

async function acHome(db, cfg, me, now) {
  const { date } = tparts(now);
  const g = await groupOf(db, me.id);
  const daily = await db.prepare('SELECT d.*, l.* , d.id AS daily_id FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.group_id = ? AND d.date = ?').bind(g, date).first();
  let today = null;
  if (daily) {
    const p = await db.prepare('SELECT * FROM ac_progress WHERE user_id = ? AND daily_id = ?').bind(me.id, daily.daily_id).first();
    const att = p && (p.status === 'done' || p.status === 'late') ? await db.prepare('SELECT answers FROM ac_attempts WHERE user_id = ? AND daily_id = ? AND first = 1').bind(me.id, daily.daily_id).first() : null;
    today = { daily_id: daily.daily_id, date, deadline_at: daily.deadline_at, closed: !!daily.closed, lesson: lessonOut(daily, !!att), progress: p || null, answers: att ? parseJ(att.answers, []) : null };
  }
  const ws = weekSat(date), ms = jMonthStart(date);
  const unread = (await db.prepare('SELECT COUNT(*) AS c FROM ac_notifs WHERE user_id = ? AND read_at IS NULL').bind(me.id).first()).c;
  const wkDailies = (await db.prepare('SELECT d.id FROM ac_daily d WHERE d.group_id = ? AND d.date >= ? AND d.date <= ?').bind(g, ws, date).all()).results.length;
  const wkDone = (await db.prepare("SELECT COUNT(*) AS c FROM ac_progress p JOIN ac_daily d ON d.id = p.daily_id WHERE p.user_id = ? AND d.group_id = ? AND d.date >= ? AND p.status IN ('done','late')").bind(me.id, g, ws).first()).c;
  const out = { now, date, today, unread, week: { published: wkDailies, done: wkDone, points: await myPoints(db, me.id, ws, date) }, month: { points: await myPoints(db, me.id, ms, date) }, times: cfg.times, pointsCfg: cfg.points, topics: AC_TOPICS };
  if (cfg.showBoard || me.role === 'admin') {
    const wb = await board(db, ws, date), mb = await board(db, ms, date);
    const mine = r => { const x = r.find(y => y.id === me.id); return x ? x.rank : null; };
    out.board = { week: wb.slice(0, 10), month: mb.slice(0, 10), myWeekRank: mine(wb), myMonthRank: mine(mb), n: wb.length };
  }
  return out;
}

async function acQuiz(db, cfg, me, body, now) {
  const lid = str(body.lesson_id, 60);
  if (!okId(lid)) throw new Error('شناسه درس نامعتبر است.');
  const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(lid).first();
  if (!l || !(await canSee(db, me, lid))) throw new Error('این درس در دسترس شما نیست.');
  const quiz = parseJ(l.quiz, []);
  const ans = (Array.isArray(body.answers) ? body.answers : []).slice(0, quiz.length).map(a => Math.round(Number(a)));
  if (ans.length !== quiz.length || ans.some(a => !(a >= 0 && a <= 3))) throw new Error('به همه سؤال‌ها پاسخ بدهید.');
  const score = quiz.reduce((s, q, i) => s + (q.answer === ans[i] ? 1 : 0), 0), total = quiz.length;
  const { date, hm } = tparts(now);
  const g = await groupOf(db, me.id);
  const daily = await db.prepare('SELECT * FROM ac_daily WHERE lesson_id = ? AND group_id = ? ORDER BY date DESC LIMIT 1').bind(lid, g).first();
  const first = !(await db.prepare('SELECT 1 FROM ac_attempts WHERE user_id = ? AND lesson_id = ?').bind(me.id, lid).first());
  const st = [db.prepare('INSERT INTO ac_attempts (id,user_id,lesson_id,daily_id,topic,answers,score,total,first,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(rid(8), me.id, lid, daily ? daily.id : '', l.topic, JSON.stringify(ans), score, total, first ? 1 : 0, now)];
  const earned = [];
  let status = null;
  if (daily && first && me.role !== 'admin') {
    const prev = await db.prepare('SELECT status FROM ac_progress WHERE user_id = ? AND daily_id = ?').bind(me.id, daily.id).first();
    if (!prev || !['done', 'late'].includes(prev.status)) {
      // تکمیل بعد از مهلت فقط ثبت می‌شود (بدون امتیاز، بدون جریمه)
      status = now <= daily.deadline_at && prev?.status !== 'missed' ? 'done' : 'late';
      st.push(db.prepare(`INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,viewed_at,completed_at,status,score,total) VALUES (?,?,?,?,?,?,?,?,?)
        ON CONFLICT(user_id,daily_id) DO UPDATE SET completed_at = excluded.completed_at, status = excluded.status, score = excluded.score, total = excluded.total, viewed_at = COALESCE(ac_progress.viewed_at, excluded.viewed_at)`)
        .bind(me.id, daily.id, lid, daily.date, now, now, status, score, total));
      if (status === 'done') {
        const P = cfg.points, add = (k, kind, pts, label) => { if (pts > 0) { st.push(db.prepare('INSERT OR IGNORE INTO ac_points (id,user_id,date,kind,pts,ref,created_at) VALUES (?,?,?,?,?,?,?)').bind(k + ':' + daily.id + ':' + me.id, me.id, date, kind, pts, daily.id, now)); earned.push({ kind, pts, label }); } };
        add('c', 'complete', P.complete, 'تکمیل درس');
        if (score === total) add('p', 'perfect', P.perfect, 'نمره کامل آزمون');
        if (daily.date === date && hm < cfg.times.early) add('e', 'early', P.early, 'تکمیل زودهنگام');
      }
    }
  }
  await db.batch(st);
  return { score, total, status, first, earned, correct: quiz.map(q => q.answer), why: quiz.map(q => q.why) };
}

// ---------- مربی هوشمند ----------
const COACH_MODES = {
  explain: 'Explain the concept again, more simply, with a short analogy.',
  examples: 'Give 2-3 more concrete examples from the company\'s daily work.',
  roleplay: 'Role-play a customer conversation. YOU play the customer (a butcher-shop owner, a cafe owner or an Instagram buyer, whichever fits). Stay in character, keep each turn short, and after the employee has replied 4-5 times, step out of character and give feedback: what was good, what to improve.',
  negotiation: 'Run a negotiation practice: you are a tough buyer who pushes on price and terms. Keep turns short. After a few rounds, give feedback.',
  objection: 'Train objection handling: state one realistic customer objection at a time, wait for the employee\'s answer, then rate it and suggest a better answer.',
  tips: 'Give practical suggestions to improve the employee\'s sales based on what they describe.',
  qa: 'Answer the employee\'s question.',
};
async function acCoach(env, db, me, body, now) {
  if (!env.AI || typeof env.AI.run !== 'function') return { reply: 'مربی هوشمند فعلاً در دسترس نیست (هوش مصنوعی به سرور وصل نشده). از مدیر بخواهید Binding با نام AI را اضافه کند.', off: true };
  const used = await db.prepare('INSERT INTO ai_usage (user_id, date, n) VALUES (?,?,1) ON CONFLICT(user_id, date) DO UPDATE SET n = n + 1 RETURNING n').bind('coach:' + me.id, tparts(now).date).first();
  if (used && used.n > 40) return { reply: 'سقف گفت‌وگوی امروز با مربی (۴۰ پیام) پر شده. فردا دوباره ادامه می‌دهیم.', limit: true };
  const mode = COACH_MODES[body.mode] ? body.mode : 'qa';
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-12)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }));
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') throw new Error('پیامی نوشته نشده.');
  let ctx = '';
  const lid = str(body.lesson_id, 60);
  if (lid && okId(lid) && await canSee(db, me, lid)) {
    const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(lid).first();
    if (l) ctx = `\nThe lesson the employee is studying (Persian):\nTitle: ${l.title}\n${l.body}\nExample: ${l.example}\nTechnique: ${l.technique}\nKey points: ${parseJ(l.keypoints, []).join(' / ')}`.slice(0, 6000);
  }
  // فقط داده‌های خود همین کارمند (نه دیگران)
  const weak = (await db.prepare('SELECT topic, AVG(score * 1.0 / total) AS a, COUNT(*) AS n FROM ac_attempts WHERE user_id = ? AND first = 1 AND total > 0 GROUP BY topic').bind(me.id).all()).results.filter(r => r.a < 0.6).map(r => AC_TOPICS[r.topic]).filter(Boolean);
  const sys = `You are a friendly, professional sales and marketing coach for this company: ${AC_COMPANY}
You coach one employee, named ${String(me.name).slice(0, 40)}. Always answer in natural, fluent, professional Persian. Be practical and concise (usually under 180 words), use short paragraphs or numbered steps.
Task now: ${COACH_MODES[mode]}
${weak.length ? 'This employee recently scored low in: ' + weak.join('، ') + '. Where relevant, help them in these areas.' : ''}
Rules: Base your teaching on well-established sales, marketing and management practice and on the lesson content. Never invent statistics, prices, warranties or technical specs. You have no access to other employees' data, salaries or company secrets; if asked, say you cannot share that. If asked something unrelated to work skills, briefly steer back.${ctx}`;
  const r = await aiRun(env, sys, msgs.map(m => `${m.role === 'user' ? 'Employee' : 'Coach'}: ${m.content}`).join('\n\n') + '\n\nCoach:', 900, 0.6);
  const reply = acClean(String(r.text).replace(/^\s*Coach:\s*/i, ''), 4000);
  return { reply: reply || 'متأسفم، الان پاسخی آماده نشد. دوباره بپرسید.' };
}

// ---------- داشبورد مدیر ----------
function pearson(xs, ys) {
  const n = xs.length; if (n < 3) return null;
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sx += (xs[i] - mx) ** 2; sy += (ys[i] - my) ** 2; }
  return sx && sy ? sxy / Math.sqrt(sx * sy) : null;
}
async function acOverview(db, cfg, body, now) {
  const { date } = tparts(now);
  const to = /^\d{4}-\d{2}-\d{2}$/.test(body.to) ? body.to : date, from = /^\d{4}-\d{2}-\d{2}$/.test(body.from) ? body.from : addD(to, -29);
  const gf = okId(body.group, true) ? str(body.group, 40) : '', uf = okId(body.user, true) ? str(body.user, 40) : '';
  let learners = await acLearners(db);
  if (gf) learners = learners.filter(u => u.group_id === gf);
  if (uf) learners = learners.filter(u => u.id === uf);
  const ids = new Set(learners.map(u => u.id));
  const prog = (await db.prepare('SELECT p.*, l.topic FROM ac_progress p LEFT JOIN ac_lessons l ON l.id = p.lesson_id WHERE p.date >= ? AND p.date <= ?').bind(addD(from, -180), to).all()).results.filter(p => ids.has(p.user_id));
  const dailies = (await db.prepare('SELECT d.*, l.title, l.topic FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id WHERE d.date >= ? AND d.date <= ? ORDER BY d.date DESC').bind(addD(from, -180), to).all()).results.filter(d => !gf || d.group_id === gf);
  const atts = (await db.prepare('SELECT * FROM ac_attempts WHERE first = 1 AND created_at >= ?').bind(tts(addD(from, -180), '00:00')).all()).results.filter(a => ids.has(a.user_id));
  const inRange = d => d >= from && d <= to;
  // «انتظار»: برای هر عضو، هر درس منتشرشده گروهش (بعد از عضویت)
  const expected = [];
  learners.forEach(u => dailies.filter(d => d.group_id === u.group_id && d.published_at >= (u.created_at || 0) - 864e5).forEach(d => expected.push({ u: u.id, d })));
  const pmap = new Map(prog.map(p => [p.user_id + '|' + p.daily_id, p]));
  const isDone = e => { const p = pmap.get(e.u + '|' + e.d.id); return p && (p.status === 'done' || p.status === 'late'); };
  const exR = expected.filter(e => inRange(e.d.date) && (e.d.closed || e.d.date < date || isDone(e)));
  const doneR = exR.filter(isDone);
  const attR = atts.filter(a => inRange(tparts(a.created_at).date));
  const avg = attR.length ? Math.round(attR.reduce((a, x) => a + x.score / x.total, 0) * 100 / attR.length) : null;
  const active7 = new Set(prog.filter(p => (p.status === 'done' || p.status === 'late') && p.date >= addD(to, -6)).map(p => p.user_id));
  const behindUsers = learners.filter(u => expected.some(e => e.u === u.id && e.d.date >= addD(to, -6) && e.d.date <= to && (e.d.closed || e.d.date < date) && !isDone(e)));
  // نمودار هفتگی (۸ هفته) و ماهانه (۶ ماه شمسی)
  const bucket = (s, e) => { const ex = expected.filter(x => x.d.date >= s && x.d.date <= e && (x.d.closed || x.d.date < date || isDone(x))); const at = atts.filter(a => { const d = tparts(a.created_at).date; return d >= s && d <= e; }); return { pct: ex.length ? Math.round(ex.filter(isDone).length * 100 / ex.length) : null, avg: at.length ? Math.round(at.reduce((a, x) => a + x.score / x.total, 0) * 100 / at.length) : null, n: ex.length }; };
  const weekly = []; for (let i = 7; i >= 0; i--) { const s = addD(weekSat(to), -7 * i); weekly.push({ label: s, ...bucket(s, addD(s, 6)) }); }
  const monthly = []; let me_ = jMonthStart(to); const months = [];
  for (let i = 0; i < 6; i++) { months.unshift(me_); me_ = jMonthStart(addD(me_, -1)); }
  months.forEach((s, i) => { const e = i < 5 ? addD(months[i + 1], -1) : to; const jp = jParts(s); monthly.push({ label: s, jm: jp.m, ...bucket(s, e) }); });
  // مهارت‌های ضعیف مجموعه
  const tp = {}; attR.forEach(a => { const t = tp[a.topic] = tp[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.score / a.total; });
  const topics = Object.entries(tp).map(([t, v]) => ({ topic: t, name: AC_TOPICS[t] || t, n: v.n, avg: Math.round(v.s * 100 / v.n) })).sort((a, b) => a.avg - b.avg);
  // عملکرد هر کارمند + ارتباط با گزارش‌های کاری
  const reps = (await db.prepare("SELECT user_id, date, status, value, note, task_id FROM reports WHERE date >= ? AND date <= ? AND task_id NOT LIKE 'L-%'").bind(addD(from, -28), to).all()).results.filter(r => ids.has(r.user_id));
  const goalTasks = new Set((await db.prepare("SELECT id FROM tasks WHERE kind = 'goal'").all()).results.map(t => t.id));
  const pts = Object.fromEntries((await db.prepare('SELECT user_id, SUM(pts) AS p FROM ac_points WHERE date >= ? AND date <= ? GROUP BY user_id').bind(from, to).all()).results.map(r => [r.user_id, r.p]));
  const people = learners.map(u => {
    const ex = exR.filter(e => e.u === u.id), dn = ex.filter(isDone), at = attR.filter(a => a.user_id === u.id);
    const rr = reps.filter(r => inRange(r.date) && r.user_id === u.id), rb = reps.filter(r => r.date < from && r.user_id === u.id);
    const rate = a => a.length ? Math.round(a.filter(r => r.status === 'done').length * 100 / a.length) : null;
    const quality = a => a.length ? Math.round(a.reduce((s, r) => s + Math.min(1, String(r.note || '').trim().length / 80) * 0.6 + (String(r.value || '').trim() ? 0.4 : 0), 0) * 100 / a.length) : null;
    const sales = rr.filter(r => goalTasks.has(r.task_id) && /^\d+(\.\d+)?$/.test(String(r.value || '').trim())).reduce((s, r) => s + Number(r.value), 0);
    const ut = {}; at.forEach(a => { const t = ut[a.topic] = ut[a.topic] || { n: 0, s: 0 }; t.n++; t.s += a.score / a.total; });
    const weakT = Object.entries(ut).filter(([, v]) => v.s / v.n < 0.6).map(([t]) => AC_TOPICS[t]);
    return {
      id: u.id, name: u.name, group: u.group_id, expected: ex.length, done: dn.length, pct: ex.length ? Math.round(dn.length * 100 / ex.length) : null,
      avg: at.length ? Math.round(at.reduce((a, x) => a + x.score / x.total, 0) * 100 / at.length) : null, points: pts[u.id] || 0,
      missed: ex.length - dn.length, weak: weakT,
      tasks: { reports: rr.length, rate: rate(rr), quality: quality(rr), before: rate(rb), beforeN: rb.length, sales: sales || null },
    };
  }).sort((a, b) => b.points - a.points);
  // ارتباط آموزش و نتایج کاری: فقط با داده کافی و بدون ادعای علت‌ومعلول
  const both = people.filter(p => p.pct != null && p.tasks.rate != null && p.expected >= 5 && p.tasks.reports >= 5);
  const r = both.length >= 5 ? pearson(both.map(p => p.pct), both.map(p => p.tasks.rate)) : null;
  let corr;
  if (both.length < 5) corr = { enough: false, n: both.length, text: 'داده کافی نیست: برای بررسی ارتباط آموزش و عملکرد، دست‌کم ۵ نفر با حداقل ۵ درس و ۵ گزارش کاری در این بازه لازم است.' };
  else {
    const strength = Math.abs(r) < 0.3 ? 'ضعیف یا بدون ارتباط روشن' : Math.abs(r) < 0.6 ? 'متوسط' : 'قوی';
    corr = { enough: true, n: both.length, r: Math.round(r * 100) / 100, text: `هم‌بستگی بین درصد تکمیل آموزش و درصد انجام کارها در ${both.length} نفر: ${r >= 0 ? 'مثبت' : 'منفی'} و ${strength} (r = ${(Math.round(r * 100) / 100)}). این فقط هم‌زمانی را نشان می‌دهد، نه علت را؛ عوامل دیگر (فصل، حجم کار، بازار) هم اثر دارند.` };
  }
  const pubCount = dailies.filter(d => inRange(d.date)).length;
  return {
    from, to, groups: await acGroups(db), learners: learners.map(u => ({ id: u.id, name: u.name, group: u.group_id })),
    stats: { published: pubCount, completion: exR.length ? Math.round(doneR.length * 100 / exR.length) : null, active: active7.size, total: learners.length, behind: behindUsers.map(u => ({ id: u.id, name: u.name })), avg },
    weekly, monthly, topics, people, corr, board: (await board(db, from, to)).filter(x => ids.has(x.id)),
    recent: dailies.filter(d => inRange(d.date)).slice(0, 15).map(d => ({ date: d.date, group: d.group_id, title: d.title, topic: AC_TOPICS[d.topic], closed: !!d.closed, done: prog.filter(p => p.daily_id === d.id && (p.status === 'done' || p.status === 'late')).length, members: learners.filter(u => u.group_id === d.group_id).length })),
  };
}

// ---------- API آکادمی ----------
async function academyApi(env, db, me, admin, path, body) {
  if (!path.startsWith('ac/')) return null;
  const now = acNow(env);
  await acSeed(db, now);
  const cfg = await acCfg(db);
  const p = path.slice(3);
  try {
    if (p === 'home') return json(await acHome(db, cfg, me, now));
    if (p === 'lesson') {
      const id = str(body.id, 60);
      if (!okId(id)) return err('شناسه نامعتبر');
      const l = await db.prepare('SELECT * FROM ac_lessons WHERE id = ?').bind(id).first();
      if (!l || !(await canSee(db, me, id))) return err('این درس در دسترس شما نیست.', 404);
      const tried = await db.prepare('SELECT answers, score, total FROM ac_attempts WHERE user_id = ? AND lesson_id = ? AND first = 1').bind(me.id, id).first();
      return json({ lesson: lessonOut(l, admin || !!tried), attempt: tried ? { answers: parseJ(tried.answers, []), score: tried.score, total: tried.total } : null });
    }
    if (p === 'view') {
      const did = str(body.daily_id, 60); if (!okId(did)) return err('شناسه نامعتبر');
      const d = await db.prepare('SELECT * FROM ac_daily WHERE id = ?').bind(did).first();
      if (!d || d.group_id !== await groupOf(db, me.id)) return err('درس پیدا نشد', 404);
      await db.prepare("INSERT INTO ac_progress (user_id,daily_id,lesson_id,date,viewed_at,status) VALUES (?,?,?,?,?,'viewed') ON CONFLICT(user_id,daily_id) DO UPDATE SET viewed_at = COALESCE(ac_progress.viewed_at, excluded.viewed_at)").bind(me.id, did, d.lesson_id, d.date, now).run();
      return json({ ok: true });
    }
    if (p === 'quiz') return json(await acQuiz(db, cfg, me, body, now));
    if (p === 'archive') {
      const g = await groupOf(db, me.id);
      const rows = (await db.prepare("SELECT d.id AS daily_id, d.date, l.id, l.title, l.topic, l.source_name, p.status, p.score, p.total FROM ac_daily d JOIN ac_lessons l ON l.id = d.lesson_id LEFT JOIN ac_progress p ON p.daily_id = d.id AND p.user_id = ? WHERE d.group_id = ? ORDER BY d.date DESC LIMIT 120").bind(me.id, g).all()).results;
      return json({ items: rows.map(r => ({ ...r, topicName: AC_TOPICS[r.topic] })) });
    }
    if (p === 'profile') {
      const uid = admin && okId(body.user) ? str(body.user, 40) : me.id; // کارمند فقط پروفایل خودش
      return json(await acProfile(db, cfg, uid, now));
    }
    if (p === 'notifs') {
      if (body.read === 'all') await db.prepare('UPDATE ac_notifs SET read_at = ? WHERE user_id = ? AND read_at IS NULL').bind(now, me.id).run();
      const rows = (await db.prepare('SELECT id, kind, title, body, created_at, read_at FROM ac_notifs WHERE user_id = ? ORDER BY created_at DESC LIMIT 40').bind(me.id).all()).results;
      return json({ items: rows });
    }
    if (p === 'push') { // برای سرویس اعلان گوشی: اعلان‌های تحویل‌نشده ۲۴ ساعت اخیر، هر کدام فقط یک‌بار
      const rows = (await db.prepare('SELECT id, kind, title, body, created_at FROM ac_notifs WHERE user_id = ? AND pushed_at IS NULL AND created_at > ? ORDER BY created_at LIMIT 10').bind(me.id, now - 864e5).all()).results;
      if (rows.length) await db.batch(rows.map(r => db.prepare('UPDATE ac_notifs SET pushed_at = ? WHERE id = ? AND pushed_at IS NULL').bind(now, r.id)));
      return json({ items: rows });
    }
    if (p === 'coach') return json(await acCoach(env, db, me, body, now));

    // ----- فقط مدیر -----
    if (!admin) return err('این بخش فقط برای مدیر است.', 403);
    if (p === 'admin/overview') return json(await acOverview(db, cfg, body, now));
    if (p === 'admin/state') {
      const [lessons, sources, groups, members, holidays, jobs, users] = await Promise.all([
        db.prepare('SELECT l.id, l.topic, l.title, l.status, l.origin, l.source_name, l.source_url, l.source_date, l.created_at, l.model, l.edited, (SELECT MAX(date) FROM ac_daily d WHERE d.lesson_id = l.id) AS last_pub, (SELECT COUNT(*) FROM ac_daily d WHERE d.lesson_id = l.id) AS pubs FROM ac_lessons l ORDER BY l.created_at DESC LIMIT 300').all(),
        db.prepare('SELECT * FROM ac_sources ORDER BY rowid').all(), acGroups(db),
        db.prepare('SELECT * FROM ac_members').all(), db.prepare('SELECT * FROM ac_holidays ORDER BY date DESC LIMIT 100').all(),
        db.prepare('SELECT * FROM ac_jobs ORDER BY updated_at DESC LIMIT 15').all(),
        db.prepare("SELECT id, name, role, active FROM users ORDER BY created_at").all(),
      ]);
      const lt = await db.prepare("SELECT v FROM meta WHERE k = 'ac_last_tick'").first();
      return json({ cfg, topics: AC_TOPICS, lessons: lessons.results.map(l => ({ ...l, topicName: AC_TOPICS[l.topic] })), sources: sources.results, groups, members: members.results, holidays: holidays.results, jobs: jobs.results, users: users.results, lastTick: lt ? Number(lt.v) : null, ai: !!(env.AI && env.AI.run), now });
    }
    if (p === 'admin/cfg') {
      const c = cleanCfg(body, cfg);
      await db.prepare("INSERT INTO meta (k,v) VALUES ('ac_cfg', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(c)).run();
      await acLog(db, 'info', 'admin', 'تنظیمات آکادمی تغییر کرد' + (c.paused !== cfg.paused ? (c.paused ? ' (موتور تولید متوقف شد)' : ' (موتور تولید فعال شد)') : ''), me.id, now);
      return json({ ok: true, cfg: c });
    }
    if (p === 'admin/log') return json({ items: (await db.prepare('SELECT * FROM ac_log ORDER BY id DESC LIMIT 150').all()).results });
    if (p === 'admin/lesson') {
      const id = str(body.id, 60);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.action === 'approve' || body.action === 'reject') {
        await db.prepare('UPDATE ac_lessons SET status = ?, reviewed_by = ?, reviewed_at = ?, note = ? WHERE id = ?').bind(body.action === 'approve' ? 'approved' : 'rejected', me.id, now, acClean(body.note, 300), id).run();
        await acLog(db, 'info', 'review', (body.action === 'approve' ? 'تأیید' : 'رد') + ' درس ' + id, me.id, now);
        return json({ ok: true });
      }
      if (body.action === 'delete') {
        if (await db.prepare('SELECT 1 FROM ac_daily WHERE lesson_id = ?').bind(id).first()) return err('این درس منتشر شده و سوابق کارکنان به آن وابسته است؛ به‌جای حذف، آن را «رد» کنید تا دوباره منتشر نشود.');
        await db.prepare('DELETE FROM ac_lessons WHERE id = ?').bind(id).run();
        await acLog(db, 'info', 'review', 'حذف درس ' + id, me.id, now);
        return json({ ok: true });
      }
      // ویرایش یا ساخت درس دستی
      const c = cleanLesson({ ...body, usable: true });
      if (c.err && !body.force) return err(c.err.replace('درس ناقص', 'درس کامل نیست') + '. (برای ذخیره درس کوتاه‌تر، «ذخیره با وجود هشدار» را بزنید.)');
      const L = c.lesson || { title: acClean(body.title, 90), summary: acClean(body.summary, 300), body: acClean(body.body, 9000), example: acClean(body.example, 2500), technique: acClean(body.technique, 2000), exercise: acClean(body.exercise, 1500), keypoints: (body.keypoints || []).map(k => acClean(k, 240)).filter(Boolean), quiz: body.quiz };
      const quiz = (Array.isArray(L.quiz) ? L.quiz : []).slice(0, 3);
      if (quiz.length !== 3 || quiz.some(q => !q || !q.q || !Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer <= 3))) return err('آزمون باید ۳ سؤال چهارگزینه‌ای با پاسخ درست داشته باشد.');
      const topic = AC_TOPICS[body.topic] ? body.topic : 'sales';
      const ex = await db.prepare('SELECT id FROM ac_lessons WHERE id = ?').bind(id).first();
      if (ex) await db.prepare('UPDATE ac_lessons SET topic=?, title=?, norm=?, summary=?, body=?, example=?, technique=?, exercise=?, keypoints=?, quiz=?, edited=1, reviewed_by=?, reviewed_at=? WHERE id=?')
        .bind(topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(quiz), me.id, now, id).run();
      else await db.prepare(`INSERT INTO ac_lessons (id,topic,title,norm,summary,body,example,technique,exercise,keypoints,quiz,source_name,source_url,source_title,source_date,origin,status,created_at,reviewed_by,reviewed_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'manual','approved',?,?,?)`)
        .bind(id, topic, L.title, normTitle(L.title), L.summary, L.body, L.example, L.technique, L.exercise, JSON.stringify(L.keypoints), JSON.stringify(quiz), acClean(body.source_name, 120), /^https?:\/\//.test(String(body.source_url || '')) ? str(body.source_url, 500) : '', acClean(body.source_title, 200), /^\d{4}-\d{2}-\d{2}$/.test(body.source_date) ? body.source_date : '', now, me.id, now).run();
      await acLog(db, 'info', 'review', (ex ? 'ویرایش' : 'ساخت دستی') + ' درس ' + id, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/publish') {
      const lid = str(body.lesson_id, 60), gid = str(body.group, 40) || 'all';
      if (!okId(lid) || !okId(gid)) return err('شناسه نامعتبر');
      const l = await db.prepare("SELECT * FROM ac_lessons WHERE id = ?").bind(lid).first();
      if (!l || l.status === 'rejected') return err('درس پیدا نشد یا رد شده است.');
      const g = await db.prepare('SELECT * FROM ac_groups WHERE id = ?').bind(gid).first();
      if (!g) return err('گروه پیدا نشد.');
      const { date, hm } = tparts(now);
      if (hm >= cfg.times.deadline) return err('مهلت امروز تمام شده؛ انتشار دستی برای امروز ممکن نیست.');
      const ex = await db.prepare('SELECT * FROM ac_daily WHERE date = ? AND group_id = ?').bind(date, gid).first();
      if (ex) {
        if (!body.replace) return err('امروز برای این گروه درسی منتشر شده است. برای جایگزینی، «جایگزین درس امروز» را بزنید.', 409);
        if ((await db.prepare("SELECT COUNT(*) AS c FROM ac_progress WHERE daily_id = ? AND status IN ('done','late')").bind(ex.id).first()).c) return err('بعضی از کارکنان درس امروز را کامل کرده‌اند؛ جایگزینی ممکن نیست.', 409);
        await db.batch([db.prepare('DELETE FROM ac_progress WHERE daily_id = ?').bind(ex.id), db.prepare('DELETE FROM ac_daily WHERE id = ?').bind(ex.id), db.prepare("DELETE FROM ac_notifs WHERE id LIKE ?").bind('pub:' + ex.id + ':%')]);
      }
      if (l.status === 'draft') await db.prepare("UPDATE ac_lessons SET status = 'approved', reviewed_by = ?, reviewed_at = ? WHERE id = ?").bind(me.id, now, lid).run();
      const id = await publishFor(db, cfg, g, date, now, lid, true);
      await acLog(db, 'info', 'publish', 'انتشار دستی ' + lid + ' برای «' + g.name + '»', me.id, now);
      return json({ ok: !!id, id });
    }
    if (p === 'admin/source') {
      const id = str(body.id, 40);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.delete) { await db.prepare('DELETE FROM ac_sources WHERE id = ?').bind(id).run(); return json({ ok: true }); }
      if (body.test) {
        const s = await db.prepare('SELECT * FROM ac_sources WHERE id = ?').bind(id).first(); if (!s) return err('منبع پیدا نشد');
        try { const t = await fetchText(s.url, 300000); const items = s.kind === 'html' ? parseListing(t, s.url, s.pattern) : parseFeed(t); return json({ ok: true, count: items.length, sample: items.slice(0, 5).map(i => ({ title: i.title, url: i.url, date: isoDate(i.date) })) }); }
        catch (e) { return json({ ok: false, error: String(e && e.message || e) }); }
      }
      let u; try { u = new URL(String(body.url || '')); } catch (e) { return err('آدرس منبع نامعتبر است.'); }
      if (u.protocol !== 'https:') return err('آدرس منبع باید با https شروع شود.');
      const kind = body.kind === 'html' ? 'html' : 'rss', pattern = str(body.pattern, 300);
      if (kind === 'html') { try { new RegExp(pattern); } catch (e) { return err('الگوی لینک مقاله نامعتبر است.'); } if (!pattern) return err('برای صفحه HTML، الگوی لینک مقاله لازم است.'); }
      await db.prepare('INSERT INTO ac_sources (id,name,url,kind,pattern,enabled) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, url=excluded.url, kind=excluded.kind, pattern=excluded.pattern, enabled=excluded.enabled')
        .bind(id, acClean(body.name, 100) || u.hostname, u.href, kind, pattern, body.enabled === false ? 0 : 1).run();
      await acLog(db, 'info', 'admin', 'منبع ذخیره شد: ' + u.hostname, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/group') {
      const id = str(body.id, 40);
      if (!okId(id)) return err('شناسه نامعتبر');
      if (body.delete) {
        if (id === 'all') return err('گروه «همه کارکنان» حذف نمی‌شود.');
        await db.batch([db.prepare('DELETE FROM ac_groups WHERE id = ?').bind(id), db.prepare('DELETE FROM ac_members WHERE group_id = ?').bind(id)]);
        return json({ ok: true });
      }
      const topics = (Array.isArray(body.topics) ? body.topics : []).filter(t => AC_TOPICS[t]).join(',');
      const wd = (Array.isArray(body.workdays) ? body.workdays : []).map(Number).filter(x => x >= 0 && x <= 6);
      if (!wd.length) return err('دست‌کم یک روز کاری انتخاب کنید.');
      await db.prepare('INSERT INTO ac_groups (id,name,topics,workdays,active) VALUES (?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, topics=excluded.topics, workdays=excluded.workdays, active=excluded.active')
        .bind(id, acClean(body.name, 60) || id, topics, [...new Set(wd)].join(','), body.active === false ? 0 : 1).run();
      if (Array.isArray(body.members)) {
        const ms = body.members.filter(x => okId(x)).slice(0, 200);
        const st = [db.prepare('DELETE FROM ac_members WHERE group_id = ?').bind(id)];
        if (id !== 'all') ms.forEach(m => st.push(db.prepare('INSERT INTO ac_members (user_id, group_id) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET group_id = excluded.group_id').bind(m, id)));
        else ms.forEach(m => st.push(db.prepare('DELETE FROM ac_members WHERE user_id = ?').bind(m)));
        await db.batch(st);
      }
      await acLog(db, 'info', 'admin', 'گروه ذخیره شد: ' + id, me.id, now);
      return json({ ok: true });
    }
    if (p === 'admin/holiday') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date)) return err('تاریخ نامعتبر');
      if (body.delete) await db.prepare('DELETE FROM ac_holidays WHERE date = ?').bind(body.date).run();
      else await db.prepare('INSERT INTO ac_holidays (date, note) VALUES (?,?) ON CONFLICT(date) DO UPDATE SET note = excluded.note').bind(body.date, acClean(body.note, 100)).run();
      return json({ ok: true });
    }
    if (p === 'admin/run') {
      // اجرای دستی: research (بررسی منابع)، generate (ساخت یک درس)، tick (اجرای زمان‌بندی همین الان)
      if (body.step === 'research') return json(await acResearch(env, db, now));
      if (body.step === 'generate') {
        try { const r = await acGenerate(env, db, cfg, now); if (r.id && r.status === 'draft') await notifyAdmins(db, 'draft:' + r.id, '📝 درس تازه منتظر تأیید شماست', '«' + r.title + '»', now); return json(r); }
        catch (e) { await acLog(db, 'error', 'generate', 'ساخت دستی ناموفق: ' + (e && e.message || e), me.id, now); return err('ساخت درس ناموفق بود: ' + (e && e.message || e), 502); }
      }
      if (body.step === 'tick') return json(await acTick(env, now, { skipGen: true }));
      return err('مرحله نامعتبر');
    }
    return err('مسیر نامعتبر', 404);
  } catch (e) {
    if (e && e.message && !/D1|SQL/i.test(e.message)) return err(e.message);
    throw e;
  }
}
