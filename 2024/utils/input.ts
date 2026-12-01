import * as fs from "node:fs";
import * as path from "node:path";

/**
 * Reads the puzzle input from a solution's folder (pass `__dirname`).
 *
 * Reads `input.txt` by default. When the runner is called with `--test`
 * (AOC_TEST), reads `test-<part>.txt` if it exists, otherwise `test.txt`.
 */
export function readInput(dir: string): string {
  return fs.readFileSync(path.join(dir, inputFileName(dir)), "utf8");
}

function inputFileName(dir: string): string {
  if (!process.env.AOC_TEST) return "input.txt";

  const partFile = `test-${process.env.AOC_PART}.txt`;
  return fs.existsSync(path.join(dir, partFile)) ? partFile : "test.txt";
}
