// ساخت فایل‌های نهایی: worker/worker.js (برای Cloudflare) و android/app/src/main/assets/index.html (برای APK)
// استفاده: node build.js [آدرس سرور برای قراردادن در APK]
const fs = require('fs'), path = require('path');
const root = __dirname;
const font = fs.readFileSync(path.join(root, '..', 'vazirmatn.woff2')).toString('base64');
const content = JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, 'web', 'content.json'), 'utf8'))).replace(/</g, '\\u003c');
const appSrc = fs.readFileSync(path.join(root, 'web', 'app.html'), 'utf8').replace('__CONTENT__', () => content);
const html = appSrc.replace('__FONT__', font);
const rawServer = (process.argv[2] || process.env.TEAM_SERVER_URL || '').trim();
let server = '';
if (rawServer) {
  const u = new URL(rawServer);
  // صفحه داخل APK روی https بارگذاری می‌شود و WebView درخواست http را مسدود می‌کند
  if (u.protocol !== 'https:' || u.username || u.password || u.pathname !== '/' || u.search || u.hash)
    throw new Error('Server URL must be an https origin with no path, query, fragment or credentials: ' + rawServer);
  server = u.origin;
}
// جاسازی JSON در خطوط ۱۲۰ حرفی، تا کپی در ویرایشگر Cloudflare ناقص نشود
const chunked = obj => { const j = JSON.stringify(obj), parts = []; for (let i = 0; i < j.length; i += 120) parts.push(JSON.stringify(j.slice(i, i + 120))); return 'JSON.parse([\n' + parts.join(',\n') + '\n].join(\'\'))'; };
const lessons = JSON.parse(fs.readFileSync(path.join(root, 'worker', 'lessons.json'), 'utf8'));
const src = fs.readFileSync(path.join(root, 'worker', 'src.js'), 'utf8').replace('__LESSONS__', () => {
  // در خطوط کوتاه، مثل صفحه وب، تا کپی در ویرایشگر Cloudflare ناقص نشود
  const j = JSON.stringify(lessons), parts = [];
  for (let i = 0; i < j.length; i += 120) parts.push(JSON.stringify(j.slice(i, i + 120)));
  return 'JSON.parse([\n' + parts.join(',\n') + '\n].join(\'\'))';
});
// نسخه سرور بدون فونت جاسازی‌شده (کوچک‌تر) و در خطوط کوتاه، تا کپی/پیست در ویرایشگر Cloudflare ناقص نشود
const webHtml = appSrc.replace(/@font-face\{[^}]*\}\n?/, '');
const chunks = [];
for (let i = 0; i < webHtml.length; i += 120) chunks.push(JSON.stringify(webHtml.slice(i, i + 120)));
const htmlExpr = '[\n' + chunks.join(',\n') + '\n].join(\'\')';
// آکادمی هوشمند: کد آن پیش از export default و بانک درس‌های پایه داخلش
const acSeed = JSON.parse(fs.readFileSync(path.join(root, 'worker', 'academy-seed.json'), 'utf8'));
const academy = fs.readFileSync(path.join(root, 'worker', 'academy.js'), 'utf8').replace('__AC_SEED__', () => chunked(acSeed));
if (!src.includes('// __ACADEMY__')) throw new Error('academy marker missing in src.js');
const out = '// فایل ساخته‌شده؛ کل این فایل را در Cloudflare کپی کنید. منبع: src.js و ../web/app.html\n' + src.replace('// __ACADEMY__', () => academy).replace('__APP_HTML__', () => htmlExpr) + '\n// پایان فایل — اگر این خط را در Cloudflare نمی‌بینید، کپی ناقص بوده است\n';
fs.writeFileSync(path.join(root, 'worker', 'worker.js'), out);
const assets = path.join(root, 'android', 'app', 'src', 'main', 'assets');
fs.mkdirSync(assets, { recursive: true });
fs.writeFileSync(path.join(assets, 'index.html'), server ? html.replace("'__SERVER__'", () => JSON.stringify(server)) : html);
console.log('ok', server ? 'server=' + server : '(no baked server)');
