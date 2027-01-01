import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), "data");

function open() {
  mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(path.join(DATA_DIR, "trace.db"));
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS analyses (
      id TEXT PRIMARY KEY,
      exam_id TEXT NOT NULL,
      wrong TEXT NOT NULL,
      unsolved TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
    CREATE TABLE IF NOT EXISTS practices (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN ('university', 'subject')),
      target TEXT NOT NULL,
      questions TEXT NOT NULL,
      answers TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      submitted_at TEXT
    ) STRICT;
  `);
  // Added after the first release: `{ answers, key }` when the server graded the answers.
  const columns = db.prepare("PRAGMA table_info(analyses)").all();
  if (!columns.some((c) => c.name === "graded")) db.exec("ALTER TABLE analyses ADD COLUMN graded TEXT");
  return db;
}

// ponytail: one SQLite file for one server. Move to Postgres when a second instance is needed.
const store = globalThis as { traceDb?: DatabaseSync };
// Opened on first use, so `next build` never touches the disk.
export const db = () => (store.traceDb ??= open());
