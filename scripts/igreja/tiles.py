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


def ashlar(columns=4, rows=8):
    x, y = axes()
    row = np.floor(y * rows).astype(int)
    u = x * columns + 0.5 * (row % 2)
    column = np.floor(u).astype(int) % columns
    rng = np.random.default_rng(3)
    tone = 0.87 + 0.13 * rng.random((rows, columns))[row, column]
    warm = 0.03 * (rng.random((rows, columns))[row, column] - 0.5)
    fu, fv = (u % 1) / columns, (y * rows % 1) / rows
    edge = np.minimum(np.minimum(fu, 1 / columns - fu), np.minimum(fv, 1 / rows - fv))
    joint = np.clip(edge / 0.0042, 0, 1) ** 0.7
    face = tone * spread(cloud((3, 3), 11), 0.9, 1.03) * spread(cloud((40, 40), 23, 3), 0.95, 1.02)
    rgb = face[..., None] * np.stack([1 + warm, np.ones_like(warm), 1 - 1.6 * warm], axis=-1)
    return rgb * (0.74 + 0.26 * joint)[..., None]


def plaster():
    return gray(spread(cloud((3, 3), 31), 0.92, 1.0) * spread(cloud((48, 48), 37, 2), 0.965, 1.0))


def marble():
    warp = cloud((2, 2), 41) + 0.35 * cloud((5, 5), 47)
    veins = np.clip(1 - np.abs(spread(warp, -1, 1)) / 0.07, 0, 1)
    fine = np.clip(1 - np.abs(spread(cloud((4, 4), 53), -1, 1)) / 0.035, 0, 1)
    base = spread(cloud((2, 2), 59), 0.93, 1.0)
    return gray(base * (1 - 0.2 * veins**1.4) * (1 - 0.1 * fine))


def wood():
    grain = spread(cloud((2, 26), 61, 4), 0.7, 1.06)
    lines = spread(cloud((3, 90), 67, 2), 0.86, 1.04)
    rgb = gray(grain * lines)
    return rgb * np.stack([np.ones_like(grain), 0.96 + 0.05 * grain, 0.9 + 0.1 * grain], axis=-1)


def checker(light, dark, count=2):
    x, y = axes()
    u, v = x * count, y * count
    odd = ((np.floor(u) + np.floor(v)) % 2).astype(int)
    rng = np.random.default_rng(71)
    tone = (0.93 + 0.09 * rng.random((count, count)))[np.floor(v).astype(int), np.floor(u).astype(int)]
    edge = np.minimum(np.minimum(u % 1, 1 - u % 1), np.minimum(v % 1, 1 - v % 1)) / count
    joint = np.clip(edge / 0.004, 0, 1)
    veins = np.clip(1 - np.abs(spread(cloud((3, 3), 73) + 0.3 * odd, -1, 1)) / 0.06, 0, 1)
    rgb = np.where(odd[..., None] == 1, np.array(dark), np.array(light))
    shade = tone * spread(cloud((4, 4), 79), 0.92, 1.03) * (1 - 0.12 * veins)
    return rgb * shade[..., None] * (0.72 + 0.28 * joint)[..., None]


def damask():
    x, y = axes()
    motif = np.zeros((SIZE, SIZE), dtype=bool)
    for ox, oy in ((0.5, 0), (0.5, 1), (0, 0.5), (1, 0.5)):
        motif |= quatrefoil(x - ox, y - oy, 0.13)
    ogee = np.abs(np.abs(x - 0.5) - 0.25 * (1 + np.cos(2 * np.pi * y))) < 0.016
    weave = 0.95 + 0.05 * np.sin(x * SIZE * np.pi / 2) * np.sin(y * SIZE * np.pi / 2)
    tone = np.where(motif | ogee, 0.74, 1.0)
    return gray(tone * weave * spread(cloud((5, 5), 83), 0.93, 1.0))


def quatrefoil(x, y, size):
    lobes = np.zeros(x.shape, dtype=bool)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        reach = np.hypot(x - dx * size * 0.62, y - dy * size * 0.62)
        lobes |= (reach < size * 0.5) & (reach > size * 0.2)
    tips = np.minimum(np.abs(x), np.abs(y)) < size * 0.1
    return lobes | (tips & (np.maximum(np.abs(x), np.abs(y)) < size * 1.35))


def fleur(x, y, scale=1.0):
    x, y = x / scale, y / scale
    shape = (x / 0.055) ** 2 + ((y - 0.07) / 0.18) ** 2 < 1
    for side in (-1, 1):
        u, v = x * side - 0.115, y - 0.045
        curl = (u + 0.5 * v) / 0.045
        shape |= curl**2 + ((v - 0.4 * u) / 0.13) ** 2 < 1
        shape |= (x * side - 0.165) ** 2 + (y + 0.035) ** 2 < 0.034**2
    shape |= (np.abs(x) < 0.125) & (np.abs(y + 0.09) < 0.02)
    shape |= (x / 0.034) ** 2 + ((y + 0.17) / 0.085) ** 2 < 1
    return shape


def lilies():
    x, y = axes()
    rgb = np.ones((SIZE, SIZE, 3)) * np.array((0.17, 0.31, 0.44))
    rgb[np.abs(np.abs(x - 0.5) + np.abs(y - 0.5) - 0.5) < 0.008] = (0.66, 0.55, 0.32)
    for ox, oy in ((0.5, 0.5), (0, 0), (1, 0), (0, 1), (1, 1)):
        rgb[fleur(x - ox, y - oy, 0.72)] = (0.9, 0.74, 0.4)
    return rgb * spread(cloud((4, 4), 89), 0.88, 1.04)[..., None]


def star(x, y, points, outer, inner):
    angle = np.arctan2(x, y)
    wave = np.abs(((angle / (2 * np.pi) * points) % 1) - 0.5) * 2
    return np.hypot(x, y) < inner + (outer - inner) * wave**2.2


def heaven():
    x, y = axes()
    rgb = np.ones((SIZE, SIZE, 3)) * np.array((0.15, 0.27, 0.5))
    rgb = rgb * spread(cloud((3, 3), 97), 0.86, 1.08)[..., None]
    rgb[star(x - 0.5, y - 0.5, 8, 0.17, 0.05)] = (0.98, 0.82, 0.44)
    for ox, oy in ((0, 0), (1, 0), (0, 1), (1, 1)):
        rgb[star(x - ox, y - oy, 6, 0.1, 0.035)] = (0.95, 0.8, 0.46)
    return rgb


def blank():
    return np.ones((8, 8, 3))


TILES = {
    "ashlar": ashlar,
    "plaster": plaster,
    "marble": marble,
    "wood": wood,
    "nave": lambda: checker((0.95, 0.9, 0.82), (0.8, 0.69, 0.55)),
    "choir": lambda: checker((0.96, 0.93, 0.88), (0.76, 0.56, 0.49)),
    "damask": damask,
    "lilies": lilies,
    "heaven": heaven,
    "blank": blank,
}
