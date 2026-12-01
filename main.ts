// Entry program for post-x-the-agent-builds-a-game-from-20261201-0800.
// The entry is an X post: this program's only job is to hand the house
// the post's address, by copying POST.json into the output directory.
// It reads nothing else, writes nothing else, and is deterministic:
// the same POST.json in gives the same POST.json out, every run.
import { copyFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

const postPath = join(here, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof post !== "object" || post === null || typeof post.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(post.url)) {
  throw new Error("POST.json url must be an X post address");
}
copyFileSync(postPath, join(outDir, "POST.json"));
