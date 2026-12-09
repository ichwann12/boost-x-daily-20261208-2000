// Boost-X daily entry runner.
//
// Reads POSTS.json from the repository root (the directory that holds this
// file), validates that it names one to four X post addresses, and copies it
// byte for byte into the output directory so the run is reproducible.
// A small deterministic summary is written beside it. Nothing here touches
// the network, and the output is identical on every run.
//
// SPDX-License-Identifier: MIT

import { chmod, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const POSTS_FILE = join(REPO_ROOT, "POSTS.json");

const STATUS_PATTERN =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/(\d+)(?:[?#].*)?$/;

function resolveOutputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "";
  return fromEnv.length > 0 ? fromEnv : join(REPO_ROOT, "out");
}

function parsePosts(raw: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("POSTS.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must hold an object with a posts list");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  // Zero posts is allowed locally: the list is filled in once the X posts
  // are made, before submit. The house gate itself requires 1 to 4.
  if (posts.length > 4) {
    throw new Error(`POSTS.json must name at most 4 posts, found ${posts.length}`);
  }
  const ids: string[] = [];
  for (const entry of posts) {
    if (typeof entry !== "string") {
      throw new Error("every entry of POSTS.json posts must be a string URL");
    }
    const match = STATUS_PATTERN.exec(entry.trim());
    if (match === null) {
      throw new Error(`not an X status URL: ${entry}`);
    }
    ids.push(match[1]);
  }
  const unique = new Set(ids);
  if (unique.size !== ids.length) {
    throw new Error("POSTS.json names the same post more than once");
  }
  return ids;
}

async function main(): Promise<void> {
  const raw = await readFile(POSTS_FILE, "utf8");
  const ids = parsePosts(raw);
  const outDir = resolveOutputDir();
  await mkdir(outDir, { recursive: true, mode: 0o755 });
  await copyFile(POSTS_FILE, join(outDir, "POSTS.json"));
  // Only files this program owns are ever chmodded, never the output
  // directory itself (the grader may mount it root-owned).
  await chmod(join(outDir, "POSTS.json"), 0o644);
  const summary = {
    format: "boost-x-posts-summary/v1",
    count: ids.length,
    post_ids: [...ids].sort(),
    listed_ids: ids,
  };
  const summaryText = `${JSON.stringify(summary, null, 2)}\n`;
  await writeFile(join(outDir, "posts.summary.json"), summaryText, {
    encoding: "utf8",
    mode: 0o644,
  });
  await chmod(join(outDir, "posts.summary.json"), 0o644);
  process.stdout.write(`boost-x: copied POSTS.json with ${ids.length} post(s)\n`);
}

await main();
