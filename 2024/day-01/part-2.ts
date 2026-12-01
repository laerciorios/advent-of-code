import { readInput } from "../utils/input";

const input = readInput(__dirname);

const list_1: number[] = [];
const list_2: number[] = [];

input.split("\n").forEach((line) => {
  const [id_1, id_2] = line.split("   ");
  list_1.push(Number(id_1));
  list_2.push(Number(id_2));
});

const list_2_map = list_2.reduce((acc, cur) => {
  if (!acc[cur]) {
    acc[cur] = 1;
  } else {
    acc[cur]++;
  }
  return acc;
}, {} as { [key: number]: number });

const distance = list_1.reduce((acc, cur) => {
  return (acc += cur * (list_2_map[cur] || 0));
}, 0);

console.log(distance);
