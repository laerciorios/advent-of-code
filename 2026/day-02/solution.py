EXAMPLES = [
	('obbvb', 16, None),
	('roygbv', 11, None),
	('vbgyor', 30, None),
	('vvvvvv', 35, None),
	('rrbbyy', None, 32),
	('vrvbvg', None, 33),
	('groovyyoyo', None, 55),
	('roygbvroygbvroygbv', None, 103),
]

W = {
	'r': 6,
	'o': 1,
	'y': 2,
	'g': 3,
	'b': 4,
	'v': 5
}

def parse(raw):
  return raw.strip()

def part1(L):
	cur = 'r'
	t = 0
	for i in L:
		if W[i] > W[cur]:
			t += W[i] - W[cur]
		else:
			t += (W[i] + 6) - W[cur]
		cur = i
	return t

def part2(L):
	L_r = sorted(L, key=lambda i: W[i], reverse=True)
	cur = 'r'
	t = 0
	for i in L_r:
		if W[i] > W[cur]:
			t += W[i] - W[cur]
		else:
			t += (W[i] + 6) - W[cur]
		cur = i
	return t
