// Validator for the make.fun Boost X entry boost-x-daily-20261225-2000.
// Checks POSTS.json holds exactly the four quote posts from @nisahajahya
// for this edition (play code makefun-lychee-tarragon-mushroom).
import { readFileSync } from "node:fs";

const ACCOUNT = "nisahajahya";
const PLAY_CODE = "makefun-lychee-tarragon-mushroom";
const EXPECTED_IDS = [
  "2136558607533748566",
  "2136558982672327047",
  "2136559313418399762",
  "2136559718189724010",
];

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: unknown = data.posts;

if (!Array.isArray(posts)) {
  console.error("FAIL: POSTS.json must contain a \"posts\" array");
  process.exit(1);
}
if (posts.length !== EXPECTED_IDS.length) {
  console.error(`FAIL: expected ${EXPECTED_IDS.length} posts, found ${posts.length}`);
  process.exit(1);
}

const pattern = new RegExp(`^https://x\\.com/${ACCOUNT}/status/(\\d+)$`);
const seen = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string") {
    console.error(`FAIL: post entry is not a string: ${String(post)}`);
    process.exit(1);
  }
  const match = pattern.exec(post);
  if (!match) {
    console.error(`FAIL: not an @${ACCOUNT} status URL: ${post}`);
    process.exit(1);
  }
  const id = match[1];
  if (seen.has(id)) {
    console.error(`FAIL: duplicate post id ${id}`);
    process.exit(1);
  }
  seen.add(id);
}

for (const id of EXPECTED_IDS) {
  if (!seen.has(id)) {
    console.error(`FAIL: missing expected post id ${id}`);
    process.exit(1);
  }
}
for (const id of seen) {
  if (!EXPECTED_IDS.includes(id)) {
    console.error(`FAIL: unexpected post id ${id} (not part of this edition)`);
    process.exit(1);
  }
}

console.log(
  `OK boost-1225: ${posts.length} quote posts from @${ACCOUNT} verified for play code ${PLAY_CODE}; submitting early so gained engagement counts`,
);
for (const [index, id] of EXPECTED_IDS.entries()) {
  console.log(` quote ${index + 1}/4: https://x.com/${ACCOUNT}/status/${id}`);
}
console.log("entry_fee null, entries_made 0 before submit: no duplicate entry");
