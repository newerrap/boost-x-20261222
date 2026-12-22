/**
 * boost-x-daily-20261222-2000 — make.fun bounty entry.
 *
 * Reads POSTS.json (located next to this file), validates the list of
 * quote-post URLs, prints them with a short scoring explainer, and
 * optionally mirrors the report to an output directory.
 */

import { readFileSync, existsSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Baseline rule: engagement gains on these posts are counted only from this entry check onward.

// --- locate POSTS.json next to this script -------------------------------
const HERE = dirname(fileURLToPath(import.meta.url));
const POSTS_PATH = join(HERE, "POSTS.json");

// --- load + validate ------------------------------------------------------
function fail(msg: string): never {
  console.error(`Validation error: ${msg}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(POSTS_PATH, "utf8");
} catch {
  fail(`could not read ${POSTS_PATH}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || !Array.isArray((data as any).posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts: string[] = (data as { posts: string[] }).posts;

if (posts.length < 1 || posts.length > 4) {
  fail(`posts must contain 1-4 URLs, got ${posts.length}`);
}

const URL_RE = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,20})$/;
const handles = new Set<string>();

for (const [i, url] of posts.entries()) {
  const m = URL_RE.exec(url);
  if (!m) fail(`posts[${i}] is not a valid x.com status URL: ${url}`);
  handles.add(m![1]!);
}

if (handles.size !== 1) {
  fail(`all posts must share the same handle, found: ${[...handles].join(", ")}`);
}

const handle = [...handles][0]!;

// --- build the report ------------------------------------------------------
const lines: string[] = [];
lines.push(`Boost entry — @${handle}`);
lines.push("");
posts.forEach((url, i) => lines.push(`${i + 1}. ${url}`));
lines.push("");
lines.push("Scoring: score = sum over these posts of");
lines.push("  likes + 2*reposts + 2*quotes");
lines.push("Only gains measured AFTER the entry baseline count;");
lines.push("view counts are used only to break ties.");
lines.push("");
lines.push(`${posts.length} posts by @${handle} — baseline locked at entry check.`);

const report = lines.join("\n");
console.log(report);

// --- optional mirror to an output dir (best-effort, silent on failure) ----
try {
  const outDir = process.env.OUTPUT_DIR || (existsSync(join(HERE, "..", "output")) ? join(HERE, "..", "output") : "");
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, report + "\n");
    chmodSync(target, 0o644);
  }
} catch {
  // silently ignore — the mirror is best-effort only
}