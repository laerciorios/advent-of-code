from utils.input import lines


def parse(raw):
	input = lines(raw)

	M = {}
	for i in input:
		i_f = i.strip()
		if i_f:
			num = int(i_f)
			if num in M:
				M[num] += 1
			else:
				M[num] = 1

	L = [k for k, _v in sorted(M.items(), key=lambda item: item[1])]
	return L


def part1(L):
	result = L[-1] * L[-2] * L[-3]
	return result


def part2(L):
	result = L[0] * L[1] * L[2]
	return result
