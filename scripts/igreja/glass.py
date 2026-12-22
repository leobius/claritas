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


def dove(win, x, y, s):
    angle = np.arctan2(win.y - y, win.x - x)
    rays = np.floor((angle + np.pi) / (2 * np.pi) * 16).astype(int)
    win.fill(win.disc(x, y, 0.92 * s), (AMBER, GOLD), rays)
    win.fill(win.poly([(x - 0.8 * s, y + 0.42 * s), (x - 0.1 * s, y + 0.2 * s), (x, y - 0.14 * s), (x - 0.42 * s, y - 0.06 * s)]), PEARL)
    win.fill(win.poly([(x + 0.8 * s, y + 0.42 * s), (x + 0.1 * s, y + 0.2 * s), (x, y - 0.14 * s), (x + 0.42 * s, y - 0.06 * s)]), PEARL)
    win.fill(win.poly([(x - 0.2 * s, y + 0.72 * s), (x + 0.2 * s, y + 0.72 * s), (x + 0.07 * s, y + 0.2 * s), (x - 0.07 * s, y + 0.2 * s)]), PEARL)
    win.fill(win.oval(x, y, 0.14 * s, 0.34 * s), PEARL)
    win.fill(win.disc(x, y - 0.4 * s, 0.12 * s), PEARL)


def pale_window(half, height, spring, density, seed):
    win = Window(half, height, density, seed)
    win.diaper(0.13, (PEARL, (1.0, 0.94, 0.78), PEARL, (0.93, 0.96, 0.98)))
    border(win, spring, height, (AMBER, GOLD, (1.0, 0.9, 0.6), GOLD), 0.045)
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
