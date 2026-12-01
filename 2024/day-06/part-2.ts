import { readInput } from "../utils/input";

const input = readInput(__dirname);

type Direction = "UP" | "LEFT" | "DOWN" | "RIGHT";

interface Guard {
  direction: Direction;
  x: number;
  y: number;
  visits: Record<string, string[]>;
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

const directionToCharacter: Record<Direction, string> = {
  UP: "^",
  LEFT: ">",
  DOWN: "v",
  RIGHT: "<",
};

function getNextPosition(guard: Guard) {
  const nextStep = nextPosition[guard.direction];
  const nextX = guard.x + nextStep[0];
  const nextY = guard.y + nextStep[1];

  return [nextX, nextY];
}

function hasLoop(guard: Guard) {
  const guardLoop = { ...guard };
  guardLoop.direction = nextDirection[guardLoop.direction];

  const [x, y] = getNextPosition(guardLoop);

  const key = `${x}-${y}`;

  return guard.visits[key] && guard.visits[key].includes(guardLoop.direction);
}

function printMap() {
  map.forEach((line) => {
    console.log(line);
  });
  console.log("\n");
}

const map = input.split("\n");
const maxX = map.length - 1;
const maxY = map[0].length - 1;

const guard: Guard = {
  direction: "UP",
  x: 0,
  y: 0,
  visits: {},
};

for (let i = 0; i <= maxX; i++) {
  for (let j = 0; j <= maxY; j++) {
    if (!["#", "."].includes(map[i][j])) {
      guard.x = i;
      guard.y = j;
      guard.direction = initCharacter[map[i][j]];
      guard.visits[`${i}-${j}`] = [guard.direction];
    }
  }
}

let result = 0;
do {
  if (hasLoop(guard)) printMap();
  // const oldDirection = guard.direction;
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
  if (guard.x >= 0 && guard.x <= maxX && guard.y >= 0 && guard.y <= maxY) {
    const character = directionToCharacter[guard.direction];
    const row = map[guard.x].split("");
    row[guard.y] = character;
    map[guard.x] = row.join("");
  }

  guard.x = newX;
  guard.y = newY;
  const key = `${newX}-${newY}`;
  if (guard.visits[key]) {
    guard.visits[key].push(guard.direction);
  } else {
    guard.visits[key] = [guard.direction];
  }
} while (guard.x >= 0 && guard.x <= maxX && guard.y >= 0 && guard.y <= maxY);

console.log(result);
