import { readInput } from "../utils/input";

const input = readInput(__dirname);

let result = 0;
const lines = input.split("\n");
const qttLines = lines.length;

lines.forEach((line, i) => {
  const size = line.length;

  for (let j = 0; j < size; j++) {
    if (line[j] === "A") {
      let tlbr = false;
      let trbl = false;
      const tl = i - 1 >= 0 && j - 1 >= 0 ? lines[i - 1][j - 1] : "";
      const tr = i - 1 >= 0 && j + 1 < size ? lines[i - 1][j + 1] : "";
      const bl = i + 1 < qttLines && j - 1 >= 0 ? lines[i + 1][j - 1] : "";
      const br = i + 1 < qttLines && j + 1 < size ? lines[i + 1][j + 1] : "";
      if (tl === "M" && br === "S") tlbr = true;
      if (tr === "M" && bl === "S") trbl = true;
      if (tl === "S" && br === "M") tlbr = true;
      if (tr === "S" && bl === "M") trbl = true;

      if (tlbr && trbl) result++;
    }
  }
});

console.log(result);
