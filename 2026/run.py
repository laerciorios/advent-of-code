"""Run a day's solution.

Usage: python run.py <day> [part] [--test]

    python run.py 01          both parts with input.txt
    python run.py 1 2         part 2 only
    python run.py 1 --test    puzzle examples: the EXAMPLES list in
                              solution.py, or else test-<part>.txt / test.txt
"""

import importlib.util
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))  # lets solutions do `from utils.input import ...`

from utils.input import read_input  # noqa: E402


def load_solution(day_dir: Path):
    spec = importlib.util.spec_from_file_location("solution", day_dir / "solution.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run_examples(solution, parts: list[int]) -> int:
    """Run each (input, part 1 answer, part 2 answer) from the solution's EXAMPLES.

    An expected answer of None skips that part for that example.
    """
    failed = False

    for number, (raw, *expected) in enumerate(solution.EXAMPLES, start=1):
        raw = raw.removeprefix("\n")  # lets multi-line examples start on the line after """
        results = []

        for part in parts:
            want = expected[part - 1] if part <= len(expected) else None
            if want is None:
                results.append(f"Part {part}: -")
                continue

            # parse again for each part, so one part can't change the other's data
            got = getattr(solution, f"part{part}")(solution.parse(raw))
            if got == want:
                results.append(f"Part {part}: {got} ✓")
            else:
                results.append(f"Part {part}: {got} ✗ (expected {want})")
                failed = True

        print(f"Example {number}  " + "   ".join(results))

    return 1 if failed else 0


def main(argv: list[str]) -> int:
    test = "--test" in argv
    args = [arg for arg in argv if arg != "--test"]

    if len(args) not in (1, 2) or not args[0].isdigit() or args[1:] not in ([], ["1"], ["2"]):
        print(__doc__, file=sys.stderr)
        return 1

    day_dir = ROOT / f"day-{int(args[0]):02d}"
    if not (day_dir / "solution.py").exists():
        print(f"Not found: {day_dir / 'solution.py'}", file=sys.stderr)
        return 1

    solution = load_solution(day_dir)
    parts = [int(args[1])] if len(args) == 2 else [1, 2]

    if test and hasattr(solution, "EXAMPLES"):
        return run_examples(solution, parts)

    for part in parts:
        try:
            raw = read_input(day_dir, part, test)
        except FileNotFoundError as error:
            print(f"Input not found: {error.filename}", file=sys.stderr)
            return 1

        # parse again for each part, so one part can't change the other's data
        start = time.perf_counter()
        answer = getattr(solution, f"part{part}")(solution.parse(raw))
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"Part {part}: {answer}  ({elapsed_ms:.1f} ms)")

    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
