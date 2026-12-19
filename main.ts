// Boost X entry (make.fun, round boost-x-daily-20261218-2000).
// This repo holds the entry's evidence: POSTS.json lists the 4 quote posts
// published from X @Schuetza33489 on 2026-12-19. No app to run — run this
// script to verify the entry data is complete and well-formed:
//
//   node main.ts
//
// Checks: 4 posts, each with a quote URL, an original @makefunai URL,
// the play code, and a like on the original.

import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

const problems: string[] = [];
if (data.posts.length !== 4) problems.push(`expected 4 posts, got ${data.posts.length}`);
const originals = new Set<string>();
for (const p of data.posts) {
  if (!p.quote_url.startsWith("https://x.com/Schuetza33489/status/")) {
    problems.push(`post ${p.n}: bad quote URL ${p.quote_url}`);
  }
  if (!p.original_url.startsWith("https://x.com/makefunai/status/")) {
    problems.push(`post ${p.n}: bad original URL ${p.original_url}`);
  }
  if (originals.has(p.original_url)) problems.push(`post ${p.n}: duplicate original`);
  originals.add(p.original_url);
  if (!p.text.includes("make.fun") || !p.text.includes("@makefunai") || !p.text.includes(data.author.play_code)) {
    problems.push(`post ${p.n}: text missing make.fun / @makefunai / play code`);
  }
  if (p.liked_original !== true) problems.push(`post ${p.n}: original not liked`);
}

if (problems.length) {
  console.error("Entry check FAILED:");
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}
console.log(`Boost X entry OK: ${data.posts.length} quote posts, play code ${data.author.play_code}`);
for (const p of data.posts) console.log(` ${p.n}. ${p.topic}: ${p.quote_url}`);
