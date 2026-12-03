// boost-x-daily-20261203-0800 — entry program (Node 22, standard library only).
//
// What it does: it copies POSTS.json from the repository root into the
// output directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output).
// It never touches the network and it never edits POSTS.json — the posts
// themselves are the entry; the house reads POSTS.json from the repo and
// the reposts, quotes and likes straight from X.
//
// Deterministic by design: the copy is a byte-for-byte copy, so running
// this program twice always produces the same bytes in the output dir.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is the directory this file lives in.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");

// Output directory: the grader's /output, or MAKEFUN_OUTPUT_DIR for local runs.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const targetPath = join(outputDir, "POSTS.json");

// Read and validate POSTS.json first, so a malformed list fails loudly
// instead of silently copying garbage into the output directory.
const raw = readFileSync(sourcePath, "utf8");
const parsed = JSON.parse(raw);
if (parsed === null || typeof parsed !== "object" || !Array.isArray(parsed.posts)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}
// The house refuses a list of more than 4 posts, so fail loudly here
// instead of copying a list that can never be graded.
if (parsed.posts.length > 4) {
  throw new Error(`POSTS.json names ${parsed.posts.length} posts; at most 4 are allowed`);
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(url)) {
    throw new Error(`POSTS.json holds a bad post address: ${String(url)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`Copied POSTS.json (${parsed.posts.length} post(s)) to ${targetPath}`);
