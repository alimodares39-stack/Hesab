// تست بخش اصلی افزونه وردپرس: راه‌اندازی، ورود، گزارش، دسترسی‌ها، رمز، انتقال از سرور قبلی، سرآیند X-Auth-Token
// اجرا: PHP_SERVER=http://127.0.0.1:8099 node --test test/php/core.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { phpEnv } from './php-env.mjs';

const BASE = process.env.PHP_SERVER;
const OLD = 'https://old-team.example.workers.dev';
const at = (date, hm) => Date.parse(date + 'T' + hm + ':00Z') - 210 * 60000;

async function env(oldUsers = {}) {
  const e = { T: at('2026-12-22', '10:00'), AI: { async run() { return { response: '{"segments":[{"clip":0,"seconds":2,"text":"یخچال"}],"hook":"قلاب","cta":"دایرکت","caption":"کپشن","look":"vivid","keepAudio":false}' }; } } };
  const mock = async (url, args) => {
    if (url === OLD + '/api/login') {
      const b = JSON.parse(args.body);
      return oldUsers[b.username] === b.password ? new Response(JSON.stringify({ token: 'oldtok' }), { status: 200 }) : new Response('{"error":"x"}', { status: 401 });
    }
    return new Response('nf', { status: 404 });
  };
  return phpEnv(BASE, e, mock);
}

test('راه‌اندازی، ورود، گزارش و دسترسی‌ها', { skip: !BASE }, async () => {
  const E = await env();
  assert.equal((await E.call('status')).needsSetup, true);
  assert.equal((await E.call('setup', { name: 'علی', username: 'ab', password: 'x' }))._status, 400);
  const s = await E.call('setup', { name: 'علی', username: 'Ali', password: 'secret12' });
  assert.ok(s.token && s.user.role === 'admin' && s.user.username === 'ali');
  assert.equal((await E.call('setup', { name: 'x', username: 'xyz', password: 'secret12' }))._status, 400, 'راه‌اندازی دوباره ممکن نباشد');
  const A = s.token;
  const b = await E.call('bootstrap', undefined, A);
  assert.equal(b.areas.length, 3); assert.equal(b.tasks.length, 24); assert.ok(b.lessons.length >= 40);
  assert.equal(typeof b.tasks[0].active, 'number');
  // کارمند
  assert.equal((await E.call('user', { id: 'e1', name: 'کیوان', username: 'keyvan', password: 'pass1234', role: 'employee', areas: 'fridge', active: true }, A)).ok, true);
  assert.equal((await E.call('user', { id: 'e2', name: 'نگار', username: 'keyvan', password: 'pass1234', role: 'employee', areas: '', active: true }, A))._status, 400, 'نام کاربری تکراری');
  const l = await E.call('login', { username: 'KEYVAN', password: 'pass1234' });
  assert.ok(l.token);
  assert.equal((await E.call('login', { username: 'keyvan', password: 'bad' }))._status, 401);
  const T = l.token;
  // توکن در X-Auth-Token (هاست‌هایی که Authorization را حذف می‌کنند)
  const r = await fetch(BASE + '/api/bootstrap', { headers: { 'X-Auth-Token': T } });
  assert.equal((await r.json()).user.id, 'e1');
  // گزارش: ثبت، ویرایش، و منع ویرایش گزارش دیگران
  assert.equal((await E.call('report', { id: 'r1', task_id: 't2', task_title: 'تماس', area: 'fridge', date: '2026-12-22', status: 'done', value: '20', note: 'ok' }, T)).ok, true);
  assert.equal((await E.call('report', { id: 'r1', task_id: 't2', task_title: 'تماس', area: 'fridge', date: '2026-12-22', status: 'partial', value: '15', note: 'ok2' }, T)).ok, true);
  assert.equal(E.q("SELECT status, value FROM reports WHERE id='r1'")[0].status, 'partial');
  assert.equal((await E.call('report', { id: 'ra', task_id: 't2', area: 'fridge', status: 'done' }, A)).ok, true);
  assert.equal((await E.call('report', { id: 'ra', task_id: 't2', area: 'fridge', status: 'problem', note: 'hack' }, T))._status, 403);
  assert.equal(E.q("SELECT status FROM reports WHERE id='ra'")[0].status, 'done');
  assert.equal((await E.call('report', { id: 'bad id!', task_id: 't2' }, T))._status, 400);
  const be = await E.call('bootstrap', undefined, T);
  assert.deepEqual(be.reports.map(x => x.id), ['r1'], 'کارمند فقط گزارش خودش را می‌بیند');
  assert.equal(be.users.length, 1);
  assert.equal((await E.call('comment', { id: 'r1', comment: 'آفرین' }, T))._status, 403);
  assert.equal((await E.call('comment', { id: 'r1', comment: 'آفرین' }, A)).ok, true);
  // کار، درس، حوزه
  assert.equal((await E.call('task', { id: 'tx', area: 'cafe', kind: 'daily', title: 'کار تازه', target: 'هدف', assignee: 'e1', active: true }, A)).ok, true);
  assert.equal((await E.call('task', { id: 'tx', area: 'cafe', kind: 'weekly', title: 'کار ویرایش', target: 'هدف', assignee: '', active: false }, A)).ok, true);
  const tx = E.q("SELECT * FROM tasks WHERE id='tx'")[0]; assert.equal(tx.kind, 'weekly'); assert.equal(tx.active, 0); assert.equal(tx.sort, 24);
  assert.equal((await E.call('area', { id: 'new', name: 'حوزه' }, A)).ok, true);
  assert.equal((await E.call('lesson', { id: 'L-99', area: '', topic: 'sales', title: 'درس', body: 'متن', exercise: 'تمرین', active: true }, A)).ok, true);
  assert.equal((await E.call('lesson', { id: 'L-99', delete: true }, A)).ok, true);
  // نگه‌داشتن دست‌کم یک مدیر فعال
  const me = s.user.id;
  assert.equal((await E.call('user', { id: me, name: 'علی', username: 'ali', role: 'employee', areas: '', active: true }, A))._status, 400);
  assert.equal((await E.call('user', { id: 'e1', name: 'کیوان', username: 'keyvan', role: 'admin', areas: 'fridge', active: true }, A)).ok, true);
  assert.equal((await E.call('user', { id: 'e1', name: 'کیوان', username: 'keyvan', role: 'employee', areas: 'fridge', active: true }, A)).ok, true);
  // تغییر رمز: نشست‌های دیگر بسته می‌شوند
  const l2 = (await E.call('login', { username: 'keyvan', password: 'pass1234' })).token;
  assert.equal((await E.call('password', { old: 'wrong', new: 'newpass1' }, T))._status, 400);
  assert.equal((await E.call('password', { old: 'pass1234', new: 'newpass1' }, T)).ok, true);
  assert.equal((await E.call('bootstrap', undefined, l2))._status, 401);
  assert.equal((await E.call('bootstrap', undefined, T))._status, 200);
  assert.ok((await E.call('login', { username: 'keyvan', password: 'newpass1' })).token);
  // غیرفعال‌کردن کارمند: خروج فوری
  await E.call('user', { id: 'e1', name: 'کیوان', username: 'keyvan', role: 'employee', areas: '', active: false }, A);
  assert.equal((await E.call('bootstrap', undefined, T))._status, 401);
  assert.equal((await E.call('login', { username: 'keyvan', password: 'newpass1' }))._status, 403);
  // ادیتور ریلز با هوش مصنوعی
  const rp = await E.call('reel-plan', { prompt: 'ویدیو یخچال', clips: [{ dur: 5, label: 'یخچال' }, { dur: 3 }] }, A);
  assert.equal(rp.ai, true); assert.equal(rp.look, 'vivid'); assert.equal(rp.segments[0].clip, 0);
  assert.equal((await E.call('logout', {}, A)).ok, true);
  assert.equal((await E.call('bootstrap', undefined, A))._status, 401);
});

test('انتقال اطلاعات از سرور قبلی و ورود کارکنان با رمز قبلی', { skip: !BASE }, async () => {
  const E = await env({ sara: 'oldpass9', ali: 'adminold' });
  const s = await E.call('setup', { name: 'علی', username: 'ali', password: 'secret12' });
  const A = s.token;
  const data = {
    users: [{ id: 'oldadmin', name: 'علی', username: 'ali', role: 'admin', areas: 'fridge', active: 1 }, { id: 'u1', name: 'سارا', username: 'sara', role: 'employee', areas: 'espresso', active: 1 }, { id: 'u2', name: 'رضا', username: 'reza', role: 'employee', areas: '', active: 0 }],
    areas: [{ id: 'fridge', name: 'یخچال' }, { id: 'extra', name: 'حوزه قدیمی' }],
    tasks: [{ id: 't1', area: 'fridge', kind: 'goal', title: 'هدف قدیمی', target: 'x', assignee: 'u1', active: 1, sort: 0 }],
    reports: [{ id: 'old1', user_id: 'u1', task_id: 't1', task_title: 'هدف', area: 'fridge', date: '2026-12-10', status: 'done', value: '3', note: 'n', admin_comment: 'خوب', updated_at: 1 }, { id: 'old2', user_id: 'oldadmin', task_id: 't1', task_title: 'هدف', area: 'fridge', date: '2026-12-11', status: 'done', value: '', note: '', admin_comment: '', updated_at: 2 }],
    lessons: [{ id: 'L-01', area: '', topic: 'sales', title: 'درس ویرایش‌شده', body: 'b', exercise: 'e', metric: '', sort: 1, active: 1 }],
    lessonsDone: [{ user_id: 'u1', task_id: 'L-05', date: '2026-09-01' }],
  };
  assert.equal((await E.call('migrate', { data, server: OLD, tempPassword: '' }, (await E.call('login', { username: 'sara', password: 'x' })).token))._status, 401);
  const m = await E.call('migrate', { data, server: OLD, tempPassword: '' }, A);
  assert.equal(m.ok, true, JSON.stringify(m));
  assert.equal(m.stats.users, 2); assert.equal(m.stats.merged, 1);
  assert.equal(E.q("SELECT user_id FROM reports WHERE id='old2'")[0].user_id, s.user.id, 'گزارش مدیر قبلی به مدیر جدید وصل شود');
  assert.equal(E.q("SELECT title FROM tasks WHERE id='t1'")[0].title, 'هدف قدیمی');
  assert.equal(E.q("SELECT title FROM lessons WHERE id='L-01'")[0].title, 'درس ویرایش‌شده');
  assert.equal(E.q("SELECT COUNT(*) c FROM reports WHERE user_id='u1' AND task_id='L-05' AND status='done'")[0].c, 1);
  // ورود با رمز قبلی: با سرور قبلی بررسی و همین‌جا ذخیره می‌شود
  assert.equal((await E.call('login', { username: 'sara', password: 'wrong' }))._status, 401);
  const l = await E.call('login', { username: 'sara', password: 'oldpass9' });
  assert.ok(l.token, JSON.stringify(l));
  assert.equal(E.q("SELECT migrated FROM users WHERE id='u1'")[0].migrated, 0);
  assert.ok((await E.call('login', { username: 'sara', password: 'oldpass9' })).token, 'بار دوم بدون سرور قبلی');
  assert.equal((await E.call('login', { username: 'reza', password: 'any' }))._status, 401);
  // انتقال دوباره چیزی را تکرار نمی‌کند
  const m2 = await E.call('migrate', { data, server: OLD, tempPassword: 'temp1234' }, A);
  assert.equal(m2.stats.users, 0); assert.equal(m2.stats.reports, 0);
  const b = await E.call('bootstrap', undefined, l.token);
  assert.equal(b.reports.length, 1, 'فقط ۶۲ روز اخیر');
});
