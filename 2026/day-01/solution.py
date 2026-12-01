from collections import Counter
from math import prod

from utils.input import ints


def parse(raw: str) -> list[int]:
    return ints(raw)


def by_frequency(nums: list[int]) -> list[int]:
    """Distinct numbers, from least to most frequent."""
    counts = Counter(nums)
    return [n for n, _count in sorted(counts.items(), key=lambda item: item[1])]


def part1(nums: list[int]) -> int:
    return prod(by_frequency(nums)[-3:])


def part2(nums: list[int]) -> int:
    return prod(by_frequency(nums)[:3])
