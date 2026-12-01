# Advent of Code 2024

My solutions for [Advent of Code 2024](https://adventofcode.com/2024), in TypeScript.

## Days

| Day | Puzzle | Solution |
| --- | --- | --- |
| 1 | [Historian Hysteria](https://adventofcode.com/2024/day/1) | [day-01](day-01) |
| 2 | [Red-Nosed Reports](https://adventofcode.com/2024/day/2) | [day-02](day-02) |
| 3 | [Mull It Over](https://adventofcode.com/2024/day/3) | [day-03](day-03) |
| 4 | [Ceres Search](https://adventofcode.com/2024/day/4) | [day-04](day-04) |
| 5 | [Print Queue](https://adventofcode.com/2024/day/5) | [day-05](day-05) |
| 6 | [Guard Gallivant](https://adventofcode.com/2024/day/6) | [day-06](day-06) |

## Running

```bash
npm install
npm run day 01 1             # day 1, part 1, with input.txt
npm run day 01 1 -- --test   # same, with the puzzle example
```

Save your own puzzle input as `day-NN/input.txt` (it is not committed).

## Structure

Each `day-NN/` folder has:

- `part-1.ts` and `part-2.ts`: one script per part, which prints the answer.
- `test.txt`: the example from the puzzle description. When part 2 has its own example, it goes in `test-2.txt`.

The scripts read their input with `readInput(__dirname)` from [`utils/input.ts`](utils/input.ts).
It reads `input.txt`, or the example file when the runner gets `--test`.
