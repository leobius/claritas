import numpy as np

SIZE = 512


def lattice(cells, seed, size=SIZE):
    cy, cx = cells
    grid = np.random.default_rng(seed).random((cy, cx))
    y, x = np.mgrid[0:size, 0:size] / size
    y, x = y * cy, x * cx
    iy, ix = y.astype(int), x.astype(int)
    fy, fx = y - iy, x - ix
    fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    at = lambda dy, dx: grid[(iy + dy) % cy, (ix + dx) % cx]
    return (at(0, 0) * (1 - fx) + at(0, 1) * fx) * (1 - fy) + (at(1, 0) * (1 - fx) + at(1, 1) * fx) * fy


def cloud(cells, seed, octaves=5):
    total, weight, out = 0.0, 1.0, 0.0
    for i in range(octaves):
        shape = (min(SIZE // 2, cells[0] * 2**i), min(SIZE // 2, cells[1] * 2**i))
        out = out + weight * lattice(shape, seed + i)
        total += weight
        weight *= 0.55
    return out / total


def spread(value, low, high):
    lo, hi = np.percentile(value, (1, 99))
    return low + (high - low) * np.clip((value - lo) / (hi - lo), 0, 1)


def gray(value):
    return np.repeat(value[..., None], 3, axis=2)


def axes():
    y, x = np.mgrid[0:SIZE, 0:SIZE] / SIZE
    return x, y


def plaster():
    return gray(spread(cloud((3, 3), 31), 0.965, 1.0) * spread(cloud((48, 48), 37, 2), 0.98, 1.0))


def wood():
    grain = spread(cloud((2, 26), 61, 4), 0.7, 1.06)
    lines = spread(cloud((3, 90), 67, 2), 0.86, 1.04)
    rgb = gray(grain * lines)
    return rgb * np.stack([np.ones_like(grain), 0.96 + 0.05 * grain, 0.9 + 0.1 * grain], axis=-1)


def granite():
    rng = np.random.default_rng(101)
    speck = spread(cloud((90, 90), 103, 2), 0, 1)
    fine = rng.random((SIZE, SIZE))
    base = spread(cloud((6, 6), 107), 0.86, 1.0)
    rgb = base[..., None] * np.array((1.0, 0.97, 0.92))
    rgb = np.where((speck > 0.74)[..., None], rgb * np.array((0.74, 0.7, 0.66)), rgb)
    rgb = np.where((speck < 0.2)[..., None], rgb * np.array((1.07, 1.05, 1.02)), rgb)
    x, y = axes()
    edge = np.minimum(np.minimum(x, 1 - x), np.minimum(y, 1 - y))
    return rgb * (0.95 + 0.07 * fine)[..., None] * (0.8 + 0.2 * np.clip(edge / 0.004, 0, 1))[..., None]


def oval(x, y, cx, cy, long, short, angle):
    u = (x - cx) * np.cos(angle) + (y - cy) * np.sin(angle)
    v = (y - cy) * np.cos(angle) - (x - cx) * np.sin(angle)
    return (u / long) ** 2 + (v / short) ** 2 < 1


def coffer():
    x, y = axes()
    rgb = np.ones((SIZE, SIZE, 3)) * np.array((0.6, 0.4, 0.2)) * spread(cloud((3, 14), 109), 0.78, 1.1)[..., None]
    frame = np.maximum(np.abs(x - 0.5), np.abs(y - 0.5))
    rgb[(frame > 0.36) & (frame < 0.38)] = (0.72, 0.55, 0.26)
    leaves = np.zeros((SIZE, SIZE), dtype=bool)
    for turn in range(4):
        lean = np.pi / 4 + turn * np.pi / 2
        for step, (reach, side) in enumerate(((0.17, 0.5), (0.17, -0.5), (0.25, 0.42), (0.25, -0.42), (0.33, 0.0))):
            aim = lean + side * 0.42
            leaves |= oval(x, y, 0.5 + reach * np.cos(aim), 0.5 + reach * np.sin(aim), 0.062, 0.02, lean + side * 1.5)
    rgb[leaves] = (0.44, 0.4, 0.2)
    angle, reach = np.arctan2(x - 0.5, y - 0.5), np.hypot(x - 0.5, y - 0.5)
    beams = np.abs(((angle / (2 * np.pi) * 16) % 1) - 0.5) * 2
    rgb[reach < 0.05 + 0.075 * beams**1.6] = (0.86, 0.66, 0.28)
    rgb[reach < 0.042] = (0.95, 0.8, 0.44)
    return rgb * spread(cloud((40, 40), 113, 2), 0.93, 1.03)[..., None]


def lace():
    x, y = axes()
    rgb = np.ones((SIZE, SIZE, 3)) * 0.99
    holes = np.zeros((SIZE, SIZE), dtype=bool)
    for cx in (0.25, 0.75):
        for cy in (0.25, 0.75):
            angle, reach = np.arctan2(x - cx, y - cy), np.hypot(x - cx, y - cy)
            holes |= (reach < 0.2) & (reach > 0.07) & (np.abs(np.sin(4 * angle)) > 0.36)
    holes |= ((x * 16 % 1 - 0.5) ** 2 + (y * 16 % 1 - 0.5) ** 2 < 0.07) & (np.minimum(np.abs(x % 0.5 - 0.25), np.abs(y % 0.5 - 0.25)) > 0.17)
    rgb[holes] = (0.87, 0.84, 0.8)
    return rgb


def blank():
    return np.ones((8, 8, 3))


TILES = {
    "plaster": plaster,
    "wood": wood,
    "granite": granite,
    "coffer": coffer,
    "lace": lace,
    "blank": blank,
}
