import { readInput } from "../utils/input";

const input = readInput(__dirname);

const reports = input.split("\n").map((report) => {
  const levels = report.split(" ");
  return levels.map((level) => +level);
});

const safes = reports.reduce((total, report) => {
  const isSafe = report.reduce((acc, cur, index) => {
    const newReport = [...report].filter((item, i) => i !== index);
    const increasing = newReport.reduce((acc, cur, i) => {
      const diff = cur - newReport[i - 1];
      return i > 0 ? [1, 2, 3].includes(diff) && acc : true;
    }, true);
    const decreasing = newReport.reduce((acc, cur, i) => {
      const diff = newReport[i - 1] - cur;
      return i > 0 ? [1, 2, 3].includes(diff) && acc : true;
    }, true);

    return increasing || decreasing ? acc + 1 : acc;
  }, 0);
  return isSafe ? total + 1 : total;
}, 0);

console.log(safes);
