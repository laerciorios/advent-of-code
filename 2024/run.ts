import * as fs from "node:fs";
import * as path from "node:path";

// Usage: npm run day <day> <part> [-- --test]
const args = process.argv.slice(2);
const test = args.includes("--test");
const [day, part] = args.filter((arg) => arg !== "--test");

if (!day || (part !== "1" && part !== "2")) {
  console.error("Usage: npm run day <day> <part> [-- --test]");
  process.exit(1);
}

const dayDir = path.join(__dirname, `day-${day.padStart(2, "0")}`);
if (!fs.existsSync(dayDir)) {
  console.error(`Folder not found: ${dayDir}`);
  process.exit(1);
}

process.env.AOC_PART = part;
if (test) process.env.AOC_TEST = "1";

require(path.join(dayDir, `part-${part}`));
