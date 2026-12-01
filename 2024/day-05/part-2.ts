import { readInput } from "../utils/input";

const input = readInput(__dirname);

type Order = {
  [key: number]: {
    previous: number[];
    next: number[];
  };
};

const map: Order = {};
const updates: number[][] = [];

const [part1, part2] = input.split("\n\n");

part1.split("\n").forEach((line) => {
  const [previous, next] = line.split("|").map((value) => Number(value));

  if (!map[previous]) {
    map[previous] = {
      next: [next],
      previous: [],
    };
  } else {
    map[previous].next.push(next);
  }
  if (!map[next]) {
    map[next] = {
      next: [],
      previous: [next],
    };
  } else {
    map[next].previous.push(previous);
  }
});

part2.split("\n").forEach((line) => {
  const values = line.split(",");

  updates.push(values.map((value) => Number(value)));
});

const notInOrder = updates.filter((update) => {
  return !update.reduce((acc, cur, i) => {
    const prev = update
      .slice(0, i)
      .reduce((a, c) => a && !map[cur].next.includes(c), true);
    const next = update
      .slice(i + 1, update.length)
      .reduce((a, c) => a && !map[cur].previous.includes(c), true);

    return acc && prev && next;
  }, true);
});

const inOrder = notInOrder.map((update) => {
  return update.sort((a, b) => (map[a].next.includes(b) ? -1 : 1));
});

const result = inOrder.reduce((acc, cur) => {
  const middleIndex = (cur.length - 1) / 2;
  return acc + cur[middleIndex];
}, 0);

console.log(result);
