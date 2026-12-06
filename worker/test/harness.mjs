import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

// Giả lập D1 bằng node:sqlite để chạy test cục bộ.
export function makeDB() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    _run: () => { const r = db.prepare(sql).run(...args); return { success: true, meta: { changes: r.changes } }; },
    run: async function () { return this._run(); },
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...args) }),
  });
  return {
    prepare: (sql) => stmt(sql),
    batch: async (list) => {
      db.exec("BEGIN");
      try { const out = list.map((s) => s._run()); db.exec("COMMIT"); return out; }
      catch (e) { db.exec("ROLLBACK"); throw e; }
    },
  };
}
export function makeR2(keys) {
  const set = new Set(keys);
  return {
    head: async (k) => (set.has(k) ? { key: k } : null),
    get: async (k) => (set.has(k) ? { body: "PDF:" + k } : null),
  };
}
