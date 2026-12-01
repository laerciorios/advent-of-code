"""Input reading and generic parsing helpers shared by every day.

These helpers only know about *formats* (lines, numbers, blocks, grids).
What the data means belongs in each day's solution.py.
Add a new helper only once the same format shows up in two or more days.
"""

import re
from pathlib import Path


def read_input(day_dir: Path, part: int, test: bool = False) -> str:
    """Raw text of the day's input.txt.

    With `test`, reads the puzzle example instead: test-<part>.txt if it
    exists, otherwise test.txt.
    """
    day_dir = Path(day_dir)
    if not test:
        return (day_dir / "input.txt").read_text(encoding="utf-8")

    part_file = day_dir / f"test-{part}.txt"
    file = part_file if part_file.exists() else day_dir / "test.txt"
    return file.read_text(encoding="utf-8")


def lines(raw: str) -> list[str]:
    """Lines without newlines, ignoring empty lines at the end of the file."""
    return raw.rstrip("\n").splitlines()


def ints(text: str) -> list[int]:
    """Every integer in the text, negatives included.

    Careful: in ranges like "1-3" the dash is read as a minus sign.
    """
    return [int(n) for n in re.findall(r"-?\d+", text)]


def blocks(raw: str) -> list[str]:
    """Groups of lines separated by a blank line."""
    return raw.strip("\n").split("\n\n")


def grid(raw: str) -> list[list[str]]:
    """Character grid, indexed as grid[row][col]."""
    return [list(line) for line in lines(raw)]
