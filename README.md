# Advent of Code

My solutions to [Advent of Code](https://adventofcode.com/) puzzles, one folder per year.

| Year | Language | Days | Folder |
| --- | --- | --- | --- |
| 2024 | TypeScript | 1–6 | [2024](2024) |
| 2026 | Python | 1 | [2026](2026) |

## Running

Puzzle inputs are not committed, as the [Advent of Code FAQ](https://adventofcode.com/about#faq_copying) asks.
To run a solution, save your own input as `<year>/day-NN/input.txt`.
The `test.txt` files hold the examples from the puzzle descriptions.

**2024 (TypeScript)**

```bash
cd 2024
npm install
npm run day 01 1             # day 1, part 1
npm run day 01 1 -- --test   # with the example input
```

**2026 (Python 3)**

```bash
python3 2026/run.py 01          # both parts
python3 2026/run.py 01 2        # part 2 only
python3 2026/run.py 01 --test   # with the example input
```

Each year's README lists the days and explains how its solutions are organized.
