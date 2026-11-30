// Boost make.fun's newest posts on X — entry validator (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 posts of your own on X, each one a
// quote of, or a direct reply to, a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account, each carrying make.fun or
// @makefunai and your play code in its own words. This program checks the list
// the repository hands in (POSTS.json), copies it to the output directory, and
// prints a short report. The house reads POSTS.json from the repository and
// each post's reposts, quotes and likes from X; nothing this program writes is
// scored. It takes no network, no clock and no secrets, so two runs of it
// write the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 4;

// One of your posts' addresses as X shows it. The house also reads the
// twitter.com form, www./mobile. prefixes and /i/web/status/<id>.
const POST_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|([A-Za-z0-9_]{1,15})\/status\/)(\d{1,20})(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw as string);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object of the form {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
}
const posts = (data as { posts: unknown[] }).posts;

if (posts.length < 1 || posts.length > MAX_POSTS) {
  fail(`POSTS.json must name 1 to ${MAX_POSTS} posts, found ${posts.length}`);
}

const seenIds = new Set<string>();
let handle: string | null = null;
const lines: string[] = [];
posts.forEach((entry, index) => {
  if (typeof entry !== 'string') {
    fail(`post ${index + 1} is not a string: ${JSON.stringify(entry)}`);
  }
  const match = POST_URL.exec(entry);
  if (match === null) {
    fail(`post ${index + 1} is not an X post address: ${entry}`);
  }
  const postHandle = (match[1] ?? '').toLowerCase();
  const postId = match[2];
  if (postHandle === '' || postId === undefined) {
    fail(`post ${index + 1} is not an X post address: ${entry}`);
  }
  if (postHandle === 'makefunai') {
    fail(`post ${index + 1} is by @makefunai: POSTS.json must name your own posts, never make.fun's`);
  }
  if (handle === null) {
    handle = postHandle;
  } else if (postHandle !== handle) {
    fail(`all posts must come from one X account: post ${index + 1} is @${postHandle}, the others are @${handle}`);
  }
  if (seenIds.has(postId)) {
    fail(`post ${index + 1} repeats post id ${postId}`);
  }
  seenIds.add(postId);
  lines.push(`  ${index + 1}. @${postHandle} — https://x.com/${postHandle}/status/${postId}`);
});

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log('Boost make.fun\'s newest posts on X — entry check');
console.log('Bounty: boost-x-daily-20261129-2300 — $121 USDC, top 50 share it');
console.log('Deadline: 2026-12-01T04:00:00Z — posts stay up and public until the results are out (2026-12-15)');
console.log(`Posts listed: ${posts.length} (max ${MAX_POSTS})`);
for (const line of lines) console.log(line);
console.log('Score rule: 2 x reposts + 2 x quotes + 1 x likes, summed over all posts (house reads the counts at the deadline).');
console.log('Status: VALID — POSTS.json copied to the output directory');
