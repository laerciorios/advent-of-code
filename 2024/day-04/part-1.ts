import { readInput } from "../utils/input";

const input = readInput(__dirname);

let result = 0;
const lines = input.split("\n");

lines.forEach((line, i) => {
  const size = line.length;

  for (let j = 0; j < size; j++) {
    if (line[j] === "X") {
      if (j + 3 < size) {
        result += line.substring(j, j + 4) === "XMAS" ? 1 : 0;
      }
      if (j - 3 >= 0) {
        result += line.substring(j - 3, j + 1) === "SAMX" ? 1 : 0;
      }
      if (i + 3 < lines.length) {
        const subtext = [i, i + 1, i + 2, i + 3].reduce(
          (acc, i) => acc + lines[i][j],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
      if (i - 3 >= 0) {
        const subtext = [i, i - 1, i - 2, i - 3].reduce(
          (acc, i) => acc + lines[i][j],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
      if (j + 3 < size && i + 3 < lines.length) {
        const subtext = [0, 1, 2, 3].reduce(
          (acc, k) => acc + lines[i + k][j + k],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
      if (j - 3 >= 0 && i - 3 >= 0) {
        const subtext = [0, 1, 2, 3].reduce(
          (acc, k) => acc + lines[i - k][j - k],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
      if (j + 3 < size && i - 3 >= 0) {
        const subtext = [0, 1, 2, 3].reduce(
          (acc, k) => acc + lines[i - k][j + k],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
      if (j - 3 >= 0 && i + 3 < lines.length) {
        const subtext = [0, 1, 2, 3].reduce(
          (acc, k) => acc + lines[i + k][j - k],
          ""
        );
        result += subtext === "XMAS" ? 1 : 0;
      }
    }
  }
});

console.log(result);
