import { readInput } from "../utils/input";

const input = readInput(__dirname);

const regex = /mul\((?<v1>\d{1,3}),(?<v2>\d{1,3})\)/g;

const matches = [...input.matchAll(regex)];

const result = matches.reduce((acc, cur) => {
  const { v1, v2 } = cur.groups as { v1: string; v2: string };
  return acc + Number(v1) * Number(v2);
}, 0);

console.log(result);
