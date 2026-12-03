from utils.input import grid

EXAMPLES = [
	('''
#...#
.....
.....
.....
#...#
''', 1, 1),
	('''
#.###
.##.#
##.##
.#.#.
.##.#
''', 1, 5),
	('''
....#..
.......
#......
.......
......#
.......
..#....
''', None, 1),
	('''
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
''', 2, None),
	('''
.##..
.##.#
.....
#.##.
..##.
''', 2, None),
	('''
#.#.#
.....
#.#.#
.....
#.#.#
''', 5, None),
	('''
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
''', None, 6),
	('''
#####
#####
#####
#####
#####
''', 30, None),
	('''
#######
#######
#######
#######
#######
#######
#######
''', None, 196),
]

def parse(raw):
	return grid(raw)

def part1(L):
	c = 0
	for i in range(len(L)):
		for j in range(len(L[i])):
			if L[i][j] == '#':
				k = 1
				while i+k < len(L) and j+k  < len(L[i]):
					if L[i][j+k] == '#' and L[i+k][j] == '#' and L[i+k][j+k] == '#':
						c += 1
					k += 1

	return c

def part2(L):
	c = 0
	for i in range(len(L)):
		for j in range(len(L[i])):
			if L[i][j] == '#':
				for k in range(len(L)):
					for l in range(len(L[k])):
						if L[k][l] == '#' and (k, l) != (i, j):
							dr, dc = k - i, l - j
							m, n = k - dc, l + dr
							p, q = i - dc, j + dr
							if 0 <= m < len(L) and 0 <= n < len(L[m]) and L[m][n] == '#' and 0 <= p < len(L) and 0 <= q < len(L[p]) and L[p][q] == '#':
								c += 1
	return c // 4
