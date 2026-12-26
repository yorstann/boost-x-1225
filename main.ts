// Boost X, 25 December 2026 round.
//
// The four quote posts for this edition live in POSTS.json next to this
// file. When the house runner executes the entry, all it needs is that
// list delivered into its output folder, so this script does exactly
// one job: make sure the folder exists, then copy the list across.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The runner passes both locations through the environment. The
// fallbacks (current directory in, ./out for results) keep a manual
// local run useful for a quick sanity check before submitting.
const entryDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });

const listIn = join(entryDir, "POSTS.json");
const listOut = join(outputDir, "POSTS.json");
copyFileSync(listIn, listOut);

console.log(`POSTS.json delivered: ${listIn} -> ${listOut}`);
