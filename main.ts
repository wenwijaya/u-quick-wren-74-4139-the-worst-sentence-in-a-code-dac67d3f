// The Worst Sentence in a Code Review — make.fun entry (program/v1).
// Writes one line, the single worst sentence in a code review, to
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// The gate allows 1–280 UTF-8 characters; the line below is 107.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I left one comment on this PR, on the only line I actually read, and it was the typo in your variable name.";

function writeEntry(targetDir: string): boolean {
  try {
    fs.mkdirSync(targetDir, { recursive: true });
    try {
      fs.chmodSync(targetDir, 0o755);
    } catch {
      // Best effort: the grader reads the folder while the program runs.
    }
    const file = path.join(targetDir, "entry.txt");
    fs.writeFileSync(file, LINE, "utf8");
    fs.chmodSync(file, 0o644);
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  let wrote = false;
  if (outDir) {
    wrote = writeEntry(outDir) || wrote;
  }
  // The grader reads /output/entry.txt; write there too when it is a
  // different directory, so the entry lands even if the env var is unset.
  if (path.resolve(outDir || "output") !== path.resolve("/output")) {
    wrote = writeEntry("/output") || wrote;
  }
  if (!wrote) {
    // Last resort: a local output folder next to the program.
    writeEntry(path.join(process.cwd(), "output"));
  }
}

main();
