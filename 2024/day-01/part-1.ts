import { readInput } from "../utils/input";

const input = readInput(__dirname);

const list_1: number[] = [];
const list_2: number[] = [];

input.split("\n").forEach((line) => {
  const [id_1, id_2] = line.split("   ");
  list_1.push(Number(id_1));
  list_2.push(Number(id_2));
});

const list_1_sorted = list_1.sort((a, b) => a - b);
const list_2_sorted = list_2.sort((a, b) => a - b);

const distance = list_1_sorted.reduce((acc, cur, i) => {
  const [big, small] =
    cur > list_2_sorted[i] ? [cur, list_2_sorted[i]] : [list_2_sorted[i], cur];
  const dist = big - small;

  return acc + dist;
}, 0);

console.log(distance);
