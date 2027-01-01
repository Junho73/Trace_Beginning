import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

test("a database from the first release keeps its rows and gains graded answers", async () => {
  process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "trace-"));
  const old = new DatabaseSync(path.join(process.env.DATA_DIR, "trace.db"));
  old.exec(`CREATE TABLE analyses (id TEXT PRIMARY KEY, exam_id TEXT NOT NULL, wrong TEXT NOT NULL, unsolved TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT;
    INSERT INTO analyses (id, exam_id, wrong, unsolved) VALUES ('old', 'x', '[1]', '[2]')`);
  old.close();

  const { createAnalysis, getAnalysis } = await import("./store.ts");
  assert.deepEqual(getAnalysis("old"), { examId: "x", wrong: [1], unsolved: [2], graded: null });
  const graded = { answers: [1, 0], key: { source: "official" as const, answers: "12" } };
  const id = createAnalysis("x", { wrong: [], unsolved: [2] }, graded);
  assert.deepEqual(getAnalysis(id)?.graded, graded);
});
