// Entry program for the make.fun X boost bounty.
//
// The real entry is the list of quote posts in POSTS.json; this program
// only has to hand that file to the grader. It copies POSTS.json from
// the bot directory into the output directory and exits zero. Nothing
// here touches the network or the clock, so repeated runs write the
// exact same bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Resolve a directory from an environment override, falling back to the
// grader's default when the variable is unset or left empty. Keeping this
// in one place means both directories follow exactly the same rule.
function directoryFromEnv(name: string, fallback: string): string {
  const value: string | undefined = process.env[name];
  return value !== undefined && value.length > 0 ? value : fallback;
}

const botDir: string = directoryFromEnv("MAKEFUN_BOT_DIR", ".");
const outputDir: string = directoryFromEnv("MAKEFUN_OUTPUT_DIR", "/output");

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
