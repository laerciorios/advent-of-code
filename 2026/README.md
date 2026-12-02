# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), in Python.

## Days

| Day | Puzzle | Solution |
| --- | --- | --- |
| 1 | [Day 1](https://adventofcode.com/2026/day/1) | [day-01](day-01) |

## Running

No dependencies beyond the Python 3 standard library.

```bash
python3 run.py 01          # both parts, with input.txt
python3 run.py 01 2        # part 2 only
python3 run.py 01 --test   # with the puzzle examples
```

Save your own puzzle input as `day-NN/input.txt` (it is not committed).

## Structure

Each `day-NN/` folder has a `solution.py` with three functions and no file reading:

```python
from utils.input import ints, lines, blocks, grid


def parse(raw: str):
    """Turn the raw input text into data for this puzzle."""


def part1(data):
    """Return the answer to part 1."""


def part2(data):
    """Return the answer to part 2."""
```

[`run.py`](run.py) reads the input, calls `parse` separately for each part (so one part can't change the other's data), and prints each answer with its run time.

### Examples

With `--test`, the runner uses the puzzle examples instead of `input.txt`.
If `solution.py` defines an `EXAMPLES` list, it runs every example and checks the answers:

```python
EXAMPLES = [
	# (input, part 1 answer, part 2 answer); None skips that part
	("roygbvroygbvroygbv", 23, 103),
	("""
first line
second line
""", 10, None),
]
```

```
$ python3 run.py 02 --test
Example 1  Part 1: 23 ✓   Part 2: 103 ✓
Example 2  Part 1: 9 ✗ (expected 10)   Part 2: -
```

Multi-line examples can start on the line after `"""`; that first line break is dropped.
Without `EXAMPLES`, the runner reads `test-<part>.txt` if it exists, otherwise `test.txt`.

[`utils/input.py`](utils/input.py) holds helpers for formats that repeat across puzzles:

| Helper | Returns |
| --- | --- |
| `lines(raw)` | lines, without empty lines at the end |
| `ints(text)` | every integer in the text, negatives included |
| `blocks(raw)` | groups of lines separated by a blank line |
| `grid(raw)` | character grid, as `grid[row][col]` |

The helpers only know about formats. What the data means stays in each day's `solution.py`.
