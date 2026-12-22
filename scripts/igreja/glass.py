import numpy as np

LEAD = np.array((0.05, 0.045, 0.05))
RUBY = (0.72, 0.06, 0.08)
AZURE = (0.07, 0.22, 0.68)
DEEP = (0.04, 0.10, 0.42)
AMBER = (1.0, 0.66, 0.16)
GOLD = (1.0, 0.82, 0.36)
PEARL = (1.0, 0.95, 0.84)
GREEN = (0.12, 0.48, 0.26)
VIOLET = (0.42, 0.18, 0.60)
ROSE = (0.93, 0.50, 0.48)
SKIN = (0.98, 0.76, 0.58)
BROWN = (0.55, 0.30, 0.12)
SKY = (0.42, 0.66, 0.92)


def noise(shape, cell, seed):
    rng = np.random.default_rng(seed)
    h, w = shape
    grid = rng.random((h // cell + 3, w // cell + 3))
    y, x = np.mgrid[0:h, 0:w] / cell
    iy, ix = y.astype(int), x.astype(int)
    fy, fx = y - iy, x - ix
    fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    top = grid[iy, ix] * (1 - fx) + grid[iy, ix + 1] * fx
    low = grid[iy + 1, ix] * (1 - fx) + grid[iy + 1, ix + 1] * fx
    return top * (1 - fy) + low * fy


class Window:
    def __init__(self, half, height, density, seed):
        self.half, self.height, self.seed = half, height, seed
        w, h = int(round(2 * half * density)), int(round(height * density))
        self.density = density
        self.y, self.x = np.mgrid[0:h, 0:w]
        self.x = (self.x + 0.5) / density - half
        self.y = (self.y + 0.5) / density
        self.cell = np.zeros((h, w), dtype=np.int64)
        self.color = np.zeros((h, w, 3))
        self.next = 1

    def fill(self, mask, color, pieces=None):
        cells = np.zeros_like(self.cell) if pieces is None else pieces.astype(np.int64)
        self.cell[mask] = self.next + (cells[mask] - cells.min())
        self.color[mask] = color if np.ndim(color) == 1 else np.asarray(color)[cells[mask] % len(color)]
        self.next += int(cells.max() - cells.min()) + 1
        return self

    def disc(self, cx, cy, r):
        return (self.x - cx) ** 2 + (self.y - cy) ** 2 < r * r

    def oval(self, cx, cy, rx, ry):
        return ((self.x - cx) / rx) ** 2 + ((self.y - cy) / ry) ** 2 < 1

    def rect(self, x0, x1, y0, y1):
        return (self.x > x0) & (self.x < x1) & (self.y > y0) & (self.y < y1)

    def poly(self, points):
        inside = np.zeros(self.x.shape, dtype=bool)
        for (x0, y0), (x1, y1) in zip(points, [*points[1:], points[0]]):
            crosses = (y0 > self.y) != (y1 > self.y)
            with np.errstate(divide="ignore", invalid="ignore"):
                at = (x1 - x0) * (self.y - y0) / (y1 - y0) + x0
            inside ^= crosses & (self.x < at)
        return inside

    def ring(self, cx, cy, r0, r1, parts, colors):
        angle = np.arctan2(self.y - cy, self.x - cx) + np.pi
        pieces = np.floor(angle / (2 * np.pi) * parts).astype(int) % parts
        return self.fill(self.disc(cx, cy, r1) & ~self.disc(cx, cy, r0), colors, pieces)

    def diaper(self, size, colors, mask=None):
        a = np.floor((self.x + self.y) / size).astype(int)
        b = np.floor((self.x - self.y) / size).astype(int)
        pieces = (a + 40) * 101 + (b + 40)
        return self.fill(np.ones(self.x.shape, bool) if mask is None else mask, colors, pieces)

    def render(self, lead=0.0085):
        reach = max(1, int(round(lead * self.density / 2)))
        edge = np.zeros(self.cell.shape, dtype=bool)
        for dy in range(-reach, reach + 1):
            for dx in range(-reach, reach + 1):
                if dy * dy + dx * dx <= reach * reach + 1:
                    edge |= np.roll(self.cell, (dy, dx), (0, 1)) != self.cell
        rng = np.random.default_rng(self.seed)
        shade = 0.78 + 0.44 * rng.random(int(self.cell.max()) + 2)[self.cell]
        cloud = 0.8 + 0.4 * noise(self.cell.shape, max(6, int(0.05 * self.density)), self.seed + 5)
        out = np.clip(self.color * (shade * cloud)[..., None], 0, 1.25)
        out[edge] = LEAD
        return out


def border(win, spring, apex, colors, width=0.055):
    rise = apex - spring
    radius = (win.half**2 + rise**2) / (2 * win.half)
    offset = radius - win.half
    dist = np.where(win.y < spring, win.half - np.abs(win.x), radius - np.hypot(np.abs(win.x) + offset, win.y - spring))
    dist = np.minimum(dist, win.y)
    pieces = np.floor(win.y / 0.085).astype(int) + 500 * (win.x > 0)
    win.fill(dist < width, colors, pieces)
    win.fill((dist >= width) & (dist < width + 0.018), PEARL)
    return win


def cross(win, x, y, size, color=GOLD, arm=0.14):
    a = size * arm
    win.fill(win.rect(x - a, x + a, y - size, y + size * 0.8) | win.rect(x - size * 0.62, x + size * 0.62, y + size * 0.12, y + size * 0.12 + 2 * a), color)


def chalice(win, x, y, s):
    win.fill(win.oval(x, y + 0.62 * s, 0.34 * s, 0.34 * s), PEARL)
    cross(win, x, y + 0.6 * s, 0.17 * s, AMBER)
    win.fill(win.oval(x, y + 0.16 * s, 0.4 * s, 0.34 * s) & (win.y < y + 0.24 * s), GOLD)
    win.fill(win.rect(x - 0.07 * s, x + 0.07 * s, y - 0.5 * s, y - 0.1 * s), AMBER)
    win.fill(win.oval(x, y - 0.28 * s, 0.15 * s, 0.09 * s), RUBY)
    win.fill(win.oval(x, y - 0.6 * s, 0.34 * s, 0.17 * s) & (win.y > y - 0.62 * s), GOLD)


def dove(win, x, y, s):
    angle = np.arctan2(win.y - y, win.x - x)
    rays = np.floor((angle + np.pi) / (2 * np.pi) * 16).astype(int)
    win.fill(win.disc(x, y, 0.92 * s), (AMBER, GOLD), rays)
    win.fill(win.poly([(x - 0.8 * s, y + 0.42 * s), (x - 0.1 * s, y + 0.2 * s), (x, y - 0.14 * s), (x - 0.42 * s, y - 0.06 * s)]), PEARL)
    win.fill(win.poly([(x + 0.8 * s, y + 0.42 * s), (x + 0.1 * s, y + 0.2 * s), (x, y - 0.14 * s), (x + 0.42 * s, y - 0.06 * s)]), PEARL)
    win.fill(win.poly([(x - 0.2 * s, y + 0.72 * s), (x + 0.2 * s, y + 0.72 * s), (x + 0.07 * s, y + 0.2 * s), (x - 0.07 * s, y + 0.2 * s)]), PEARL)
    win.fill(win.oval(x, y, 0.14 * s, 0.34 * s), PEARL)
    win.fill(win.disc(x, y - 0.4 * s, 0.12 * s), PEARL)


def keys(win, x, y, s):
    for side, color in ((-1, GOLD), (1, PEARL)):
        u = (win.x - x) * 0.707 * side + (win.y - y) * 0.707
        v = -(win.x - x) * 0.707 * side + (win.y - y) * 0.707
        win.fill((np.abs(v) < 0.065 * s) & (np.abs(u) < 0.62 * s), color)
        win.fill((u > 0.3 * s) & (u < 0.62 * s) & (v > 0) & (v < 0.25 * s) & (np.abs(u - 0.46 * s) > 0.04 * s), color)
        ring = np.hypot(u + 0.68 * s, v)
        win.fill((ring < 0.22 * s) & (ring > 0.09 * s), color)


def lily(win, x, y, s):
    win.fill(win.rect(x - 0.035 * s, x + 0.035 * s, y - 0.85 * s, y + 0.1 * s), GREEN)
    win.fill(win.oval(x - 0.22 * s, y - 0.45 * s, 0.22 * s, 0.08 * s) | win.oval(x + 0.22 * s, y - 0.3 * s, 0.22 * s, 0.08 * s), GREEN)
    for dx, dy, tilt in ((-0.3, 0.2, 0.5), (0.3, 0.2, -0.5), (0.0, 0.42, 0.0)):
        u = (win.x - x - dx * s) + tilt * (win.y - y - dy * s)
        win.fill((u / (0.17 * s)) ** 2 + ((win.y - y - dy * s) / (0.4 * s)) ** 2 < 1, PEARL)
    win.fill(win.disc(x, y + 0.12 * s, 0.09 * s), GOLD)


def star(win, x, y, s):
    points = []
    for i in range(16):
        r = s * (0.95 if i % 2 == 0 else 0.4)
        a = np.pi / 2 + i * np.pi / 8
        points.append((x + r * np.cos(a), y + r * np.sin(a)))
    win.fill(win.poly(points), GOLD)
    win.fill(win.disc(x, y, 0.24 * s), PEARL)


def heart(win, x, y, s):
    win.fill(win.poly([(x - 0.16 * s, y + 0.3 * s), (x, y + 0.95 * s), (x + 0.16 * s, y + 0.3 * s)]), AMBER)
    lobes = win.disc(x - 0.24 * s, y + 0.12 * s, 0.3 * s) | win.disc(x + 0.24 * s, y + 0.12 * s, 0.3 * s)
    win.fill(lobes | win.poly([(x - 0.51 * s, y), (x + 0.51 * s, y), (x, y - 0.72 * s)]), RUBY)
    cross(win, x, y, 0.2 * s, GOLD)


def crown(win, x, y, s):
    win.fill(win.poly([(x - 0.6 * s, y - 0.35 * s), (x + 0.6 * s, y - 0.35 * s), (x + 0.72 * s, y + 0.45 * s), (x + 0.32 * s, y + 0.05 * s), (x, y + 0.62 * s), (x - 0.32 * s, y + 0.05 * s), (x - 0.72 * s, y + 0.45 * s)]), GOLD)
    for dx, color in ((-0.35, RUBY), (0, AZURE), (0.35, RUBY)):
        win.fill(win.disc(x + dx * s, y - 0.18 * s, 0.1 * s), color)


SYMBOLS = {"chalice": chalice, "dove": dove, "keys": keys, "lily": lily, "star": star, "heart": heart, "crown": crown}


def symbol_window(half, height, spring, density, symbols, seed, ground=(AZURE, DEEP), field=RUBY):
    win = Window(half, height, density, seed)
    win.diaper(0.1, ground)
    border(win, spring, height, (RUBY, GOLD, AZURE, GOLD))
    radius = half * 0.66
    centers = np.linspace(half * 1.0, spring - half * 0.1, len(symbols))
    for center, name in zip(centers, symbols):
        win.ring(0, center, radius * 0.88, radius, 20, (GOLD, AMBER))
        win.fill(win.disc(0, center, radius * 0.88), field)
        win.ring(0, center, radius * 0.72, radius * 0.88, 14, (field, VIOLET) if field is RUBY else (field, AZURE))
        SYMBOLS[name](win, 0, center, radius * 0.66)
    return win.render()


def saint_window(half, height, spring, density, robe, mantle, hair, sign, seed, veil=None):
    win = Window(half, height, density, seed)
    win.diaper(0.085, (DEEP, AZURE, DEEP, VIOLET))
    border(win, spring, height, (RUBY, GOLD, GREEN, GOLD))
    base, head = 0.42, spring - 0.12
    win.fill(win.rect(-half * 0.72, half * 0.72, 0.1, base - 0.04), (AMBER, GOLD), np.floor(win.x / 0.09).astype(int))
    win.ring(0, head, 0.0, 0.185, 12, (GOLD, AMBER))
    win.fill(win.poly([(-0.19, base), (0.19, base), (0.15, head - 0.2), (-0.15, head - 0.2)]), robe, np.floor((win.x + 0.03 * np.sin(win.y * 5)) / 0.065).astype(int))
    left = [(-0.27, base + 0.05), (-0.06, base + 0.12), (-0.03, head - 0.6), (0.17, head - 0.3), (0.16, head - 0.15), (-0.15, head - 0.13), (-0.23, head - 0.4)]
    win.fill(win.poly(left), mantle, np.floor((win.x * 0.8 + win.y * 0.35) / 0.12).astype(int))
    win.fill(win.poly([(0.27, base + 0.05), (0.15, base + 0.1), (0.13, head - 0.4), (0.16, head - 0.15), (0.24, head - 0.4)]), mantle, np.floor(win.y / 0.3).astype(int))
    if veil is not None:
        win.fill(win.oval(0, head - 0.02, 0.118, 0.155), veil)
    else:
        win.fill(win.oval(0, head + 0.012, 0.1, 0.122), hair)
    win.fill(win.oval(0, head - 0.012, 0.07, 0.092), SKIN)
    if sign != "lily" and veil is None:
        win.fill(win.oval(0, head - 0.092, 0.058, 0.05) & (win.y < head - 0.06), hair)
    saint_sign(win, sign, head)
    return win.render()


def saint_sign(win, sign, head):
    win.fill(win.oval(0.08, head - 0.42, 0.035, 0.05), SKIN)
    if sign == "bless":
        win.fill(win.oval(-0.17, head - 0.27, 0.034, 0.06), SKIN)
        heart(win, 0, head - 0.34, 0.09)
    if sign == "pray":
        win.fill(win.poly([(-0.035, head - 0.44), (0.035, head - 0.44), (0, head - 0.27)]), SKIN)
    if sign == "keys":
        keys(win, 0.1, head - 0.5, 0.13)
    if sign == "sword":
        win.fill(win.rect(0.083, 0.107, 0.5, head - 0.36), PEARL)
        win.fill(win.rect(0.035, 0.155, head - 0.4, head - 0.375), GOLD)
    if sign == "lily":
        lily(win, 0.12, head - 0.3, 0.17)
        win.fill(win.oval(0, head - 0.092, 0.05, 0.036) & (win.y < head - 0.07), BROWN)


def pale_window(half, height, spring, density, seed):
    win = Window(half, height, density, seed)
    win.diaper(0.13, (PEARL, (1.0, 0.92, 0.7), PEARL, (0.9, 0.94, 0.98)))
    border(win, spring, height, (GOLD, SKY, GOLD, ROSE), 0.05)
    for y in np.arange(0.3, spring, 0.42):
        win.ring(0, y, 0.05, 0.1, 6, (AMBER, RUBY))
        win.fill(win.disc(0, y, 0.05), AZURE)
    return win.render()


def rose_window(radius, density, seed):
    win = Window(radius, 2 * radius, density, seed)
    c = radius
    win.fill(np.ones(win.x.shape, bool), DEEP)
    win.ring(0, c, 0.88 * radius, radius, 48, (RUBY, GOLD, AZURE, GOLD))
    win.ring(0, c, 0.3 * radius, 0.88 * radius, 12, (AZURE, DEEP))
    for i in range(12):
        a = i * np.pi / 6
        x, y = 0.68 * radius * np.cos(a), c + 0.68 * radius * np.sin(a)
        win.ring(x, y, 0.1 * radius, 0.155 * radius, 8, (GOLD, AMBER))
        win.fill(win.disc(x, y, 0.1 * radius), (RUBY, GREEN, VIOLET)[i % 3])
        b = a + np.pi / 12
        win.fill(win.disc(0.42 * radius * np.cos(b), c + 0.42 * radius * np.sin(b), 0.085 * radius), (AMBER, ROSE)[i % 2])
    win.ring(0, c, 0.23 * radius, 0.3 * radius, 16, (GOLD, RUBY))
    win.fill(win.disc(0, c, 0.23 * radius), AZURE)
    dove(win, 0, c, 0.2 * radius)
    return win.render()
