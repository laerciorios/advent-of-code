import { readInput } from "../utils/input";

const input = readInput(__dirname);

type Direction = "UP" | "LEFT" | "DOWN" | "RIGHT";

interface Guard {
  direction: Direction;
  x: number;
  y: number;
  visits: string[];
}

const nextDirection: Record<Direction, Direction> = {
  UP: "LEFT",
  LEFT: "DOWN",
  DOWN: "RIGHT",
  RIGHT: "UP",
};

const nextPosition: Record<Direction, [number, number]> = {
  UP: [-1, 0],
  LEFT: [0, 1],
  DOWN: [1, 0],
  RIGHT: [0, -1],
};

const initCharacter: Record<string, Direction> = {
  "^": "UP",
  ">": "LEFT",
  v: "DOWN",
  "<": "RIGHT",
};

function getNextPosition(guard: Guard) {
  const nextStep = nextPosition[guard.direction];
  const nextX = guard.x + nextStep[0];
  const nextY = guard.y + nextStep[1];

  return [nextX, nextY];
}

const map = input.split("\n");
const maxX = map.length - 1;
const maxY = map[0].length - 1;

const guard: Guard = {
  direction: "UP",
  x: 0,
  y: 0,
  visits: [],
};

for (let i = 0; i <= maxX; i++) {
  for (let j = 0; j <= maxY; j++) {
    if (!["#", "."].includes(map[i][j])) {
      guard.x = i;
      guard.y = j;
      guard.direction = initCharacter[map[i][j]];
      guard.visits.push(`${i}-${j}`);
    }
  }
}

do {
  let [newX, newY] = getNextPosition(guard);
  while (
    newX >= 0 &&
    newX <= maxX &&
    newY >= 0 &&
    newY <= maxY &&
    map[newX][newY] === "#"
  ) {
    guard.direction = nextDirection[guard.direction];
    [newX, newY] = getNextPosition(guard);
  }
  guard.x = newX;
  guard.y = newY;
  const position = `${newX}-${newY}`;

  if (
    !guard.visits.includes(position) &&
    guard.x >= 0 &&
    guard.x <= maxX &&
    guard.y >= 0 &&
    guard.y <= maxY
  )
    guard.visits.push(position);
} while (guard.x >= 0 && guard.x <= maxX && guard.y >= 0 && guard.y <= maxY);

const result = guard.visits.length;

console.log(result);
