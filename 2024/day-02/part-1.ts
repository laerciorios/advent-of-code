import { readInput } from "../utils/input";

const input = readInput(__dirname);

const reports = input.split("\n").map((report) => {
  const levels = report.split(" ");
  return levels.map((level) => +level);
});

const safes = reports.reduce((total, report, index) => {
  const increasing = report.reduce((acc, cur, i) => {
    const diff = cur - report[i - 1];
    return i > 0 ? [1, 2, 3].includes(diff) && acc : true;
  }, true);
  const decreasing = report.reduce((acc, cur, i) => {
    const diff = report[i - 1] - cur;
    return i > 0 ? [1, 2, 3].includes(diff) && acc : true;
  }, true);

  return total + (increasing || decreasing ? 1 : 0);
}, 0);

console.log(safes);
