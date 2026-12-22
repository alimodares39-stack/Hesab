// اجرای تست‌های آکادمی روی افزونه وردپرس (PHP + MySQL) به‌جای Cloudflare Worker.
// هوش مصنوعی و منابع همان شبیه‌سازهای تست هستند: افزونه با mu-plugin تستی (mta-test.php) آن‌ها را از این سرور Node می‌گیرد.
import http from 'node:http';
import { execFileSync } from 'node:child_process';

const realFetch = globalThis.fetch;
const MOCK_PORT = Number(process.env.MTA_MOCK_PORT || 8098);
let current = null, server = null;

function startMock() {
  if (server) return Promise.resolve();
  server = http.createServer(async (req, res) => {
    let raw = '';
    for await (const c of req) raw += c;
    const send = o => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
    try {
      const b = JSON.parse(raw || '{}');
      if (req.url === '/ai-on') return send({ on: !!(current.env.AI && current.env.AI.run) });
      if (req.url === '/ai') return send(await current.env.AI.run(b.model, b.payload));
      if (req.url === '/fetch') { const r = await current.mockFetch(b.url, b.args); return send({ status: r.status, body: await r.text() }); }
      send({ __error: 'unknown mock' });
    } catch (e) { send({ __error: String(e && e.message || e) }); }
  });
  server.unref();
  return new Promise(r => server.listen(MOCK_PORT, '127.0.0.1', r));
}

export async function phpEnv(base, env, mockFetch) {
  await startMock();
  current = { env, mockFetch };
  await realFetch(base + '/__test/reset', { method: 'POST' });
  const q = (sql, ...args) => {
    const out = execFileSync('curl', ['-s', '-X', 'POST', '--data-binary', '@-', base + '/__test/sql'], { input: JSON.stringify({ sql, args }) }).toString();
    const j = JSON.parse(out);
    if (j.error) throw new Error(j.error);
    return j.rows;
  };
  env.DB = { _db: { exec: sql => q(sql) } };
  const headers = token => ({ 'Content-Type': 'application/json', 'X-Test-Now': String(env.T || ''), ...(token ? { Authorization: 'Bearer ' + token } : {}) });
  const call = async (p, body, token) => {
    const r = await realFetch(base + '/api/' + p, { method: body === undefined ? 'GET' : 'POST', headers: headers(token), body: body === undefined ? undefined : JSON.stringify(body) });
    const t = await r.text();
    let j; try { j = JSON.parse(t); } catch (e) { throw new Error('پاسخ JSON نبود (' + r.status + '): ' + t.slice(0, 500)); }
    if (j && typeof j === 'object' && !Array.isArray(j)) j._status = r.status; return j;
  };
  const tick = async (date, hm) => {
    env.T = Date.parse(date + 'T' + hm + ':00Z') - 210 * 60000;
    const r = await realFetch(base + '/__test/tick', { method: 'POST', headers: headers() });
    const t = await r.text();
    if (r.status !== 200) throw new Error('tick ' + r.status + ': ' + t.slice(0, 500));
  };
  return { W: null, env, call, tick, q, waits: [] };
}
