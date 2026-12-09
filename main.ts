// Replacement entry for boost-x-daily 20261208: carry POSTS.json to /output.
//
// The first entry for this round ("Candid Galaxy 2QVQN") was
// disqualified for likes and reposts moving in step across its posts.
// This entry hands in four brand-new quote posts by @cancan2799, in
// fresh wording, answering the same four @makefunai pool posts. Each
// quote carries the round's play code and a link to make.fun (or a tag
// of @makefunai). The house reads the posts themselves off X to check
// the code, the tag and the words; this program never sees them. It
// only checks the list in POSTS.json is well formed, then hands its
// exact bytes to /output/POSTS.json so the grader sees the same file
// the repository holds.
//
// Play code, code 0 of 4 for boost-x-daily-20261208-2000:
//   makefun-mural-piano-winter
// Pool floor for this round (the earliest @makefunai post in the
// pool, the Subscribr post):
//   https://x.com/makefunai/status/2129903139817922825
//
// The four new quotes in POSTS.json, all from @cancan2799:
//   Wow Keywords     -> https://x.com/makefunai/status/2130201577667584226
//   Marketing Vault  -> https://x.com/makefunai/status/2130159120573501688
//   Creator Hunter   -> https://x.com/makefunai/status/2130102330930467037
//   Subscribr        -> https://x.com/makefunai/status/2129903139817922825
// Entries close Thu 2026-12-10 03:00 WIB (2026-12-09T20:00:00Z).
// The new quotes were posted 2026-12-10 01:30-01:32 WIB and verified
// at 0 likes and 0 reposts each before this entry was submitted.
//
// Runs on Node 22 with the standard library only. Try it outside the
// grader container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// X post ids are snowflakes: they grow with time, so the pool floor
// works as a lower bound. Any id below it was posted before the pool
// opened.
const POOL_FLOOR = 2129903139817922825n;

// An address is exactly https://x.com/<handle>/status/<digits>.
const ADDRESS = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;

function bad(why: string): never {
  console.error(`main.ts: POSTS.json rejected — ${why}`);
  process.exit(1);
}

const inputPath = join(botDir, 'POSTS.json');
const outputPath = join(outputDir, 'POSTS.json');

let text: string;
try {
  text = readFileSync(inputPath, 'utf8');
} catch (error) {
  bad(`could not read ${inputPath}: ${(error as Error).message}`);
}

// A starter placeholder left in the list means the entry was never
// filled in. Catch that directly instead of letting the address
// pattern below report a confusing shape error.
if (text.includes('<handle>') || text.includes('<id>')) {
  bad('still holds the starter placeholder — replace it with your own posts');
}

let data: unknown;
try {
  data = JSON.parse(text);
} catch (error) {
  bad(`not valid JSON: ${(error as Error).message}`);
}

if (typeof data !== 'object' || data === null || Array.isArray(data)) {
  bad('must be a JSON object with a "posts" list');
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  bad('"posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  bad(`must name 1 to 4 posts, but names ${posts.length}`);
}

const seen = new Set<string>();
let handle: string | null = null;

for (const address of posts) {
  if (typeof address !== 'string') {
    bad(`every post address must be text, got ${JSON.stringify(address)}`);
  }
  const parts = ADDRESS.exec(address);
  if (parts === null) {
    bad(`"${address}" is not an https://x.com/<handle>/status/<digits> address`);
  }
  if (seen.has(address)) {
    bad(`the same post is listed twice: ${address}`);
  }
  seen.add(address);

  const author = parts[1];
  const id = parts[2];

  // A real X post id is 18 or 19 digits. Anything shorter is a typo,
  // a count, or some other number that slipped into the list.
  if (id.length < 18) {
    bad(`"${address}" has a status id of only ${id.length} digits — not a real X post id`);
  }
  if (BigInt(id) < POOL_FLOOR) {
    bad(`"${address}" is older than this round's pool floor (${POOL_FLOOR})`);
  }
  if (author.toLowerCase() === 'makefunai') {
    bad(`a post by @makefunai is not one of my posts: ${address}`);
  }
  if (handle === null) {
    handle = author;
  } else if (author !== handle) {
    bad(`all posts must come from one account, but found @${handle} and @${author}`);
  }
}

// Hand the bytes over untouched. Re-encoding the JSON could shuffle
// whitespace or key order, and the house should see exactly what the
// repository holds.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, text, 'utf8');
console.log(`main.ts: wrote ${posts.length} post address(es) from @${handle} to ${outputPath}`);
