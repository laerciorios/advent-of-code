import { readInput } from "../utils/input";

const input = readInput(__dirname);

const regex = /(mul\((?<v1>\d{1,3}),(?<v2>\d{1,3})\))|(do(n't)?\(\))/g;

const matches = [...input.matchAll(regex)];

let is_enabled = true;
const result = matches.reduce((acc, cur) => {
  if (cur[0].includes("mul") && is_enabled) {
    const { v1, v2 } = cur.groups as { v1: string; v2: string };
    return acc + Number(v1) * Number(v2);
  }
  if (cur[0].includes("don't")) {
    is_enabled = false;
  } else if (cur[0].includes("do")) {
    is_enabled = true;
  }
  return acc;
}, 0);

console.log(result);
