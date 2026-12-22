import math

from light import area
from shapes import *

SCREEN_X = 1.4
CENTER_Z = -0.9
HALF_DEPTH = 0.42
TOP = 2.12


def screen(m):
    z0, z1 = CENTER_Z - HALF_DEPTH, CENTER_Z + HALF_DEPTH
    window = lancet(0.27, 0.98, 1.36, 1.68, CENTER_Z, 8)
    slab("confession-screen", m["wood_y"], [(z0, 0), (z1, 0), (z1, TOP - 0.06), (z0, TOP - 0.06)], [window], 0.05, side_wall(SCREEN_X), 0.006)
    for face in (-0.03, 0.03):
        tube("confession-frame", m["wood_dark"], [(SCREEN_X + face, v, u) for u, v in lancet(0.29, 0.96, 1.37, 1.71, CENTER_Z, 8)], 0.018, 1)
        for i in (-1, 1):
            panel = lancet(0.14, 0.16, 0.62, 0.8, CENTER_Z + i * 0.19, 6)
            tube("confession-panel", m["wood_dark"], [(SCREEN_X + face, v, u) for u, v in panel], 0.012, 0)
    for i in range(-6, 14):
        for lean in (-1, 1):
            start, end = CENTER_Z - 0.27, CENTER_Z + 0.27
            y = 0.98 + i * 0.075
            points = [(z, y + lean * (z - CENTER_Z)) for z in (start, end)]
            inside = [(z, v) for z, v in sample(points) if v > 0.99 and v < window_top(z)]
            if len(inside) > 1:
                tube("confession-lattice", m["gold_paint"], [(SCREEN_X, v, z) for z, v in (inside[0], inside[-1])], 0.006, 0)
    for z in (z0, z1):
        lathe("confession-post", m["wood_dark"], [(0.05, 0), (0.05, 0.1), (0.034, 0.14), (0.034, TOP - 0.16), (0.05, TOP - 0.1), (0.05, TOP - 0.02)], SCREEN_X, 0, z, 10)
        ball("confession-finial", m["wood_dark"], SCREEN_X, TOP + 0.2, z, 0.045, 2)


def sample(points, count=60):
    (z0, y0), (z1, y1) = points
    return [(z0 + (z1 - z0) * i / count, y0 + (y1 - y0) * i / count) for i in range(count + 1)]


def window_top(z):
    distance = abs(z - CENTER_Z)
    return 1.36 + arch_height(distance, 0.27, 0.32) - 0.005


def booth(m):
    z0, z1 = CENTER_Z - HALF_DEPTH, CENTER_Z + HALF_DEPTH
    back = 2.42
    box("booth-back", m["wood_y"], back, back + 0.05, 0, TOP + 0.05, z0, z1, 0.008)
    box("booth-side", m["wood_y"], SCREEN_X + 0.02, back, 0, TOP - 0.06, z1 - 0.02, z1 + 0.03, 0.006)
    for i in range(2):
        panel = lancet(0.2, 0.3, 1.45, 1.75, SCREEN_X + 0.27 + i * 0.48, 7)
        tube("booth-tracery", m["wood_dark"], [(u, v, z1 - 0.03) for u, v in panel], 0.016, 1)
    box("booth-roof", m["wood_x"], SCREEN_X - 0.12, back + 0.1, TOP - 0.06, TOP, z0 - 0.08, z1 + 0.08, 0.012)
    box("booth-cornice", m["wood_dark"], SCREEN_X - 0.16, back + 0.14, TOP, TOP + 0.05, z0 - 0.12, z1 + 0.12, 0.014)
    middle = (SCREEN_X + back) / 2
    gable = [(middle - 0.5, TOP + 0.05), (middle + 0.5, TOP + 0.05), (middle, TOP + 0.5)]
    slab("booth-gable", m["wood_y"], gable, [], 0.06, facing_people(z0 - 0.06), 0.008)
    tube("booth-gable-roll", m["wood_dark"], [(gable[0][0], gable[0][1], z0 - 0.1), (middle, TOP + 0.5, z0 - 0.1), (gable[1][0], gable[1][1], z0 - 0.1)], 0.02, 1)
    box("booth-cross", m["gold_paint"], middle - 0.014, middle + 0.014, TOP + 0.13, TOP + 0.36, z0 - 0.11, z0 - 0.092, 0.003)
    box("booth-cross", m["gold_paint"], middle - 0.07, middle + 0.07, TOP + 0.26, TOP + 0.288, z0 - 0.112, z0 - 0.092, 0.003)
    box("booth-seat", m["wood_x"], 1.86, back, 0.36, 0.42, z0 + 0.1, z1 - 0.06, 0.01)
    box("booth-cushion", m["cushion"], 1.87, back - 0.02, 0.42, 0.45, z0 + 0.11, z1 - 0.07, 0.014, 2)
    box("booth-front", m["wood_y"], 1.88, 1.92, 0, 0.36, z0 + 0.12, z1 - 0.08, 0.006)
    box("booth-floor", m["wood_x"], SCREEN_X, back, 0, 0.03, z0, z1, 0.004)


def curtain(m):
    x0, x1, z = 2.02, 2.44, CENTER_Z - HALF_DEPTH + 0.02
    rows = []
    for i in range(9):
        t = i / 8
        y = TOP - 0.1 - t * (TOP - 0.16)
        gather = 0.62 + 0.38 * abs(math.cos(math.pi * 0.62 * t)) ** 0.8
        rows.append([(x1 - (x1 - x0) * gather * u, y, z + 0.03 * math.sin(u * 26 + 0.6 * t)) for u in [k / 28 for k in range(29)]])
    grid("booth-curtain", rows, m["curtain"])
    tube("booth-rod", m["gold_paint"], [(SCREEN_X, TOP - 0.09, z), (2.44, TOP - 0.09, z)], 0.012, 1)


def prie_dieu(m):
    z0, z1 = CENTER_Z - 0.3, CENTER_Z + 0.3
    box("prie-base", m["wood_dark"], 0.8, SCREEN_X - 0.03, 0, 0.1, z0, z1, 0.01)
    box("prie-pad", m["cushion"], 0.82, 1.08, 0.1, 0.16, z0 + 0.03, z1 - 0.03, 0.016, 2)
    box("prie-shelf", m["wood_x"], SCREEN_X - 0.17, SCREEN_X - 0.02, 0.9, 0.935, z0, z1, 0.01)
    for z in (z0 + 0.03, z1 - 0.03):
        slab("prie-bracket", m["wood_dark"], [(SCREEN_X - 0.03, 0.66), (SCREEN_X - 0.14, 0.9), (SCREEN_X - 0.03, 0.9)], [], 0.03, facing_people(z), 0.004)


def build_confessional(m):
    screen(m)
    booth(m)
    curtain(m)
    prie_dieu(m)
    area("booth-fill", 1.95, TOP - 0.12, CENTER_Z, 0.6, 0.5, 7, (1.0, 0.86, 0.66))
