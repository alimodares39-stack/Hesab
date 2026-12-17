// شبیه‌ساز ساده Cloudflare D1 روی node:sqlite برای تست‌ها
import { DatabaseSync } from 'node:sqlite';
class Stmt {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args; }
  bind(...a) { return new Stmt(this.db, this.sql, a.map(v => v === undefined ? null : (typeof v === 'boolean' ? (v ? 1 : 0) : v))); }
  _p() { return this.db.prepare(this.sql); }
  async first(col) { const r = this._p().get(...this.args); if (!r) return null; const o = { ...r }; return col ? o[col] : o; }
  async all() { return { results: this._p().all(...this.args).map(r => ({ ...r })), success: true }; }
  async run() { const r = this._p().run(...this.args); return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; }
  _sync() { const p = this._p(); if (/\bRETURNING\b/i.test(this.sql) || /^\s*SELECT/i.test(this.sql)) return { results: p.all(...this.args).map(r => ({ ...r })), meta: { changes: 0 } }; const r = p.run(...this.args); return { results: [], meta: { changes: Number(r.changes) } }; }
}
export function makeD1() {
  const db = new DatabaseSync(':memory:');
  return {
    _db: db,
    prepare: sql => new Stmt(db, sql),
    async batch(stmts) { db.exec('BEGIN'); try { const out = stmts.map(s => s._sync()); db.exec('COMMIT'); return out; } catch (e) { db.exec('ROLLBACK'); throw e; } },
    async exec(sql) { db.exec(sql); },
  };
}
