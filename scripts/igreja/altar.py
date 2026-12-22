import math
import random

import bpy

from calvary import gold, strokes
from carving import angel
from measures import *
from shapes import *

PETALS = 6
DAISY_PETALS = 9


def detail(obj):
    obj["group"] = "detail"
    return obj


def lace(m, name, x0, x1, top, drop, to_world, scallop=0.085):
    count = max(2, round((x1 - x0) / scallop))
    width = (x1 - x0) / count
    outline = [(x0, top), (x0, top - drop)]
    for i in range(count):
        middle = x0 + (i + 0.5) * width
        outline += [(middle + width * 0.5 * math.cos(math.pi - math.pi * k / 6), top - drop - width * 0.42 * math.sin(math.pi * k / 6)) for k in range(1, 7)]
    slab(name, m["lace"], [*outline, (x1, top)], [], 0.004, to_world)


def altar(m):
    x, z0, z1, top = ALTAR["x"], ALTAR["z0"], ALTAR["z1"], ALTAR["top"]
    box("altar-foot", m["wood_dark"], -x + 0.02, x - 0.02, PLATFORM, PLATFORM + 0.12, z0 - 0.01, z1 + 0.01, 0.015)
    box("altar-body", m["wood_red"], -x + 0.1, x - 0.1, PLATFORM + 0.12, top - 0.09, z0 + 0.07, z1 - 0.07, 0.01)
    box("altar-top", m["wood_dark"], -x, x, top - 0.09, top - 0.012, z0 - 0.02, z1 + 0.02, 0.018, 2)
    box("altar-cloth", m["linen"], -x - 0.012, x + 0.012, top - 0.012, top, z0 - 0.032, z1 + 0.032, 0.005)
    lace(m, "altar-lace", -x - 0.012, x + 0.012, top - 0.004, 0.2, facing_people(z0 - 0.034))
    lace(m, "altar-lace", -x - 0.012, x + 0.012, top - 0.004, 0.2, facing_people(z1 + 0.034))
    for side in (-1, 1):
        lace(m, "altar-lace", z0 - 0.032, z1 + 0.032, top - 0.004, 0.46, side_wall(side * (x + 0.014)))
        lathe("altar-column", m["wood_dark"], [(0.055, 0.12), (0.055, 0.2), (0.032, 0.24), (0.036, 0.5), (0.032, 0.76), (0.055, 0.8), (0.055, 0.88)], side * (x - 0.11), PLATFORM, z0 + 0.05, 10)
        vines(m, side * 0.66, PLATFORM + 0.46, z0 + 0.064, 0.27, 0.2)
        for u, z in ((0.62, 3.06), (0.98, 3.06)):
            candle(m, side * u, top, z, 0.24)
    chi_rho(m, z0 + 0.05)


def vines(m, x, y, z, wide, tall):
    corners = [(x - wide, y - tall, z), (x + wide, y - tall, z), (x + wide, y + tall, z), (x - wide, y + tall, z)]
    tube("altar-panel", m["wood_dark"], corners, 0.014, 1, True)
    for flip in (-1, 1):
        for size in (0.5, 0.85):
            curl = [(x + flip * wide * (0.12 + size * 0.7 * (1 - math.cos(t)) / 2), y - tall * 0.6 + tall * size * 0.7 * (t / 2.4) + tall * 0.2 * math.sin(t), z) for t in (0, 0.5, 1.1, 1.7, 2.4, 3.1, 3.8, 4.4)]
            tube("altar-vine", m["wood_dark"], curl, 0.013, 0)


def chi_rho(m, z):
    y = PLATFORM + 0.36
    ring = [(0.2 * math.cos(math.tau * i / 28), y + 0.1 + 0.2 * math.sin(math.tau * i / 28), z) for i in range(28)]
    gold(tube("chi-ring", m["gilt"], ring, 0.012, 1, True))
    strokes(m["gilt"], "P", 0, y, z - 0.004, 0.26, 0.013, True)
    strokes(m["gilt"], "X", 0, y - 0.01, z - 0.002, 0.26, 0.012, True)


def candle(m, x, y, z, height):
    stick = [(0.05, 0), (0.052, 0.01), (0.03, 0.022), (0.014, 0.04), (0.012, 0.075), (0.024, 0.09), (0.012, 0.105), (0.036, 0.13), (0.045, 0.145), (0.045, 0.155), (0.02, 0.157)]
    gold(lathe("candlestick", m["gilt"], stick, x, y, z, 12))
    detail(lathe("candle", m["wax"], [(0.023, 0.155), (0.022, 0.155 + height), (0.012, 0.16 + height), (0.001, 0.152 + height)], x, y, z, 10))
    bpy.context.scene["flames"] = [*bpy.context.scene.get("flames", []), x, y + 0.16 + height, z]


def twisted(m, x, y0, y1, z, radius):
    turns = 3.2
    for phase in (0, math.pi):
        steps = [i / 26 for i in range(27)]
        spiral = [(x + radius * 0.55 * math.cos(math.tau * turns * t + phase), y0 + (y1 - y0) * t, z + radius * 0.55 * math.sin(math.tau * turns * t + phase)) for t in steps]
        detail(tube("twisted-column", m["wood_dark"], spiral, radius * 0.62, 1))


def tabernacle(m):
    y, z = TABERNACLE_BASE, TABERNACLE_Z
    back = CHOIR_END
    box("tabernacle-shelf", m["wood_dark"], -1.5, 1.5, y - 0.06, y, z - 0.12, back, 0.014)
    box("tabernacle-table", m["wood_red"], -1.42, 1.42, PLATFORM, y - 0.06, z - 0.02, back, 0.01)
    lace(m, "tabernacle-lace", -1.5, 1.5, y - 0.004, 0.12, facing_people(z - 0.124))
    box("tabernacle-cloth", m["linen"], -1.5, 1.5, y, y + 0.006, z - 0.12, z + 0.5, 0)
    box("tabernacle-foot", m["wood_dark"], -0.38, 0.38, y, y + 0.1, z - 0.02, back, 0.014)
    box("tabernacle", m["wood_red"], -0.31, 0.31, y + 0.1, y + 0.92, z + 0.05, back, 0.01)
    box("tabernacle-cornice", m["wood_dark"], -0.4, 0.4, y + 0.92, y + 1.02, z - 0.04, back, 0.016)
    for side in (-1, 1):
        twisted(m, side * 0.325, y + 0.14, y + 0.9, z + 0.02, 0.045)
        box("tabernacle-corner", m["wood_dark"], *sorted((side * 0.27, side * 0.38)), y + 0.1, y + 0.15, z - 0.03, z + 0.08, 0.01)
    door = lancet(0.2, y + 0.18, y + 0.6, y + 0.8, 0, 8)
    gold(tube("tabernacle-door", m["gilt"], [(u, v, z + 0.046) for u, v in door], 0.012, 1, True))
    strokes(m["gilt"], "A", 0.085, y + 0.38, z + 0.044, 0.15, 0.01, True)
    strokes(m["gilt"], "O", -0.085, y + 0.38, z + 0.044, 0.15, 0.01, True)
    gold(box("tabernacle-cross", m["gilt"], -0.009, 0.009, y + 0.58, y + 0.74, z + 0.036, z + 0.05, 0.002))
    gold(box("tabernacle-cross", m["gilt"], -0.045, 0.045, y + 0.67, y + 0.688, z + 0.035, z + 0.05, 0.002))
    canopy(m, y + 1.02, z)


def canopy(m, y, z):
    niche = lancet(0.2, y, y + 0.28, y + 0.48, 0, 8)
    outline = [(-0.34, y), (0.34, y), *[(0.34 * math.cos(math.pi * i / 14), y + 0.32 + 0.34 * math.sin(math.pi * i / 14)) for i in range(15)]]
    slab("canopy", m["wood_red"], outline, [niche], 0.34, facing_people(z + 0.22), 0.008)
    box("canopy-back", m["wood_dark"], -0.3, 0.3, y, y + 0.55, z + 0.3, CHOIR_END, 0)
    tube("canopy-roll", m["wood_dark"], [(0.35 * math.cos(math.pi * i / 14), y + 0.32 + 0.35 * math.sin(math.pi * i / 14), z + 0.04) for i in range(15)], 0.03, 1)
    for side in (-1, 1):
        twisted(m, side * 0.31, y, y + 0.34, z + 0.03, 0.036)
    gold(lathe("monstrance-foot", m["gilt"], [(0.075, 0.0), (0.07, 0.015), (0.02, 0.04), (0.016, 0.12), (0.028, 0.14), (0.014, 0.16)], 0, y, z + 0.2, 12))
    gold(ball("monstrance", m["gilt"], 0, y + 0.22, z + 0.2, 0.065, 2, (1, 1, 0.3)))
    ball("canopy-finial", m["wood_dark"], 0, y + 0.72, z + 0.1, 0.045, 2)


def angels(m):
    for side in (-1, 1):
        x, z = side * 0.72, TABERNACLE_Z + 0.16
        lathe("angel-base", m["wood_dark"], [(0.1, 0), (0.1, 0.04), (0.08, 0.06), (0.001, 0.06)], x, TABERNACLE_BASE, z, 10, False)
        angel(m, side, x, TABERNACLE_BASE + 0.06, z)
    for side in (-1, 1):
        for x in (1.08, 1.32):
            candle(m, side * x, TABERNACLE_BASE + 0.006, TABERNACLE_Z + 0.14, 0.34)


def communion_rail(m):
    z, top = RAIL["z"], RAIL["top"]
    for side in (-1, 1):
        inner, outer = side * RAIL["inner"], side * (ARCH_HALF - 0.02)
        x0, x1 = sorted((inner, outer))
        box("rail-top", m["wood_dark"], x0, x1, top - 0.07, top, z - 0.12, z + 0.12, 0.018, 2)
        box("rail-foot", m["wood_dark"], x0, x1, PLATFORM, PLATFORM + 0.09, z - 0.08, z + 0.08, 0.012)
        box("rail-frieze", m["wood_red"], x0, x1, top - 0.17, top - 0.07, z - 0.045, z + 0.045, 0.006)
        tube("rail-line", m["gold_paint"], [(x0, top - 0.17, z - 0.05), (x1, top - 0.17, z - 0.05)], 0.008, 0)
        for x in (inner, outer):
            box("rail-post", m["wood_dark"], x - 0.055, x + 0.055, PLATFORM, top + 0.03, z - 0.085, z + 0.085, 0.014)
        count = 9
        for i in range(count):
            x = x0 + 0.12 + (x1 - x0 - 0.24) * i / (count - 1)
            box("rail-slat", m["wood_red"], x - 0.022, x + 0.022, PLATFORM + 0.09, top - 0.17, z - 0.02, z + 0.02, 0.006)
        span = (x1 - x0 - 0.24) / (count - 1)
        for i in range(count - 1):
            middle = x0 + 0.12 + span * (i + 0.5)
            arch = [(middle + span * 0.5 * math.cos(math.pi * k / 6), top - 0.24 + span * 0.5 * math.sin(math.pi * k / 6), z - 0.03) for k in range(7)]
            tube("rail-arch", m["gold_paint"], arch, 0.009, 0)


def ambo(m):
    x, z = AMBO["x"], AMBO["z"]
    top = PLATFORM + 0.98
    box("ambo-foot", m["wood_dark"], x - 0.33, x + 0.33, PLATFORM, PLATFORM + 0.1, z - 0.26, z + 0.26, 0.014)
    box("ambo", m["wood_red"], x - 0.27, x + 0.27, PLATFORM + 0.1, top, z - 0.2, z + 0.2, 0.012)
    desk = [(sx, y + dy, zz) for dy in (0, 0.045) for sx, y, zz in ((x - 0.36, top + 0.12, z - 0.27), (x + 0.36, top + 0.12, z - 0.27), (x + 0.36, top - 0.06, z + 0.25), (x - 0.36, top - 0.06, z + 0.25))]
    from_faces("ambo-desk", desk, [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], m["linen"], False)
    from_faces("ambo-wedge", [(x - 0.27, top, z - 0.2), (x + 0.27, top, z - 0.2), (x + 0.27, top + 0.11, z - 0.2), (x - 0.27, top + 0.11, z - 0.2)], [(0, 3, 2, 1)], m["wood_red"], False)
    lace(m, "ambo-lace", x - 0.36, x + 0.36, top + 0.14, 0.14, facing_people(z - 0.274))
    cloth = box("ambo-cloth", m["white"], x - 0.21, x + 0.21, PLATFORM + 0.3, top + 0.02, z - 0.225, z - 0.213, 0.003)
    cloth["group"] = "tint"
    gold(box("ambo-cross", m["gilt"], x - 0.016, x + 0.016, PLATFORM + 0.42, PLATFORM + 0.78, z - 0.232, z - 0.225, 0))
    gold(box("ambo-cross", m["gilt"], x - 0.09, x + 0.09, PLATFORM + 0.63, PLATFORM + 0.66, z - 0.2335, z - 0.225, 0))


def chair(m, x, z, scale=1.0):
    y = lambda h: PLATFORM + h * scale
    half = 0.3 * scale
    box("chair-seat", m["velvet"], x - half * 0.9, x + half * 0.9, y(0.42), y(0.49), z - 0.22, z + 0.26, 0.03, 2)
    box("chair-frame", m["wood_dark"], x - half, x + half, y(0.34), y(0.42), z - 0.24, z + 0.28, 0.01)
    crest = [(-half, y(0.42)), (-half, y(1.2)), (-half * 0.62, y(1.32)), (0, y(1.5)), (half * 0.62, y(1.32)), (half, y(1.2)), (half, y(0.42))]
    slab("chair-back", m["wood_dark"], [(x + u, v) for u, v in crest], [], 0.06, facing_people(z + 0.3), 0.012)
    pad = [(-half * 0.74, y(0.54)), (-half * 0.74, y(1.14)), (0, y(1.32)), (half * 0.74, y(1.14)), (half * 0.74, y(0.54))]
    slab("chair-pad", m["velvet"], [(x + u, v) for u, v in pad], [], 0.03, facing_people(z + 0.262), 0.01)
    for side in (-1, 1):
        box("chair-arm", m["wood_dark"], *sorted((x + side * half * 0.92, x + side * half * 1.14)), y(0.68), y(0.72), z - 0.24, z + 0.3, 0.012)
        for dz in (-0.21, 0.26):
            box("chair-leg", m["wood_dark"], *sorted((x + side * half * 0.93, x + side * half * 1.12)), PLATFORM, y(0.68), z + dz - 0.03, z + dz + 0.03, 0.01)


def bloom(m, center, lean, turn, size, petals, color):
    axis = Vector((math.cos(turn) * lean, 0.55, math.sin(turn) * lean)).normalized()
    side = axis.cross(Vector((0.3, 0.2, 1.0))).normalized()
    front = axis.cross(side)
    at = lambda angle, reach, rise: tuple(Vector(center) + (side * math.cos(angle) + front * math.sin(angle)) * reach * size + axis * rise * size)
    points, faces = [at(0, 0, 0)], []
    for i in range(petals):
        a, n, half = math.tau * i / petals, len(points), math.pi / petals * 0.86
        points += [at(a - half, 0.7, 0.26), at(a, 1.0, 0.2), at(a + half, 0.7, 0.26)]
        faces += [(0, n + 1, n), (0, n + 2, n + 1)]
    detail(from_faces("flower", points, faces, m[color], False))
    heart = [at(math.tau * i / 5, 0.24, 0.16) for i in range(5)] + [at(0, 0, 0.34)]
    detail(from_faces("pollen", heart, [(i, (i + 1) % 5, 5) for i in range(5)], m["pollen" if color == "petal" else "wood_dark"], False))


def foliage(m, x, y, z, rng, spread, count):
    for _ in range(count):
        a, reach = rng.random() * math.tau, spread * (0.6 + 0.6 * rng.random())
        tip = (x + reach * math.cos(a), y + 0.03 + 0.16 * rng.random(), z + reach * 0.7 * math.sin(a))
        mid = ((x + tip[0]) / 2, (y + tip[1]) / 2 + 0.05, (z + tip[2]) / 2)
        side = (-math.sin(a) * 0.028, math.cos(a) * 0.028)
        detail(from_faces("leaf", [(x, y, z), (mid[0] + side[0], mid[1], mid[2] + side[1]), tip, (mid[0] - side[0], mid[1], mid[2] - side[1])], [(0, 1, 2, 3)], m["leaf"], False))


def flower_bed(m):
    rng = random.Random(9)
    z = ALTAR["z0"] - 0.2
    for i in range(15):
        x = -1.06 + i * 0.151
        foliage(m, x, PLATFORM + 0.05, z, rng, 0.15, 5)
        for _ in range(3):
            color, petals = rng.choice((("petal", DAISY_PETALS), ("sunny", DAISY_PETALS), ("sunny", DAISY_PETALS), ("crimson", PETALS)))
            spot = (x + rng.uniform(-0.09, 0.09), PLATFORM + 0.13 + 0.13 * rng.random(), z + rng.uniform(-0.09, 0.06))
            bloom(m, spot, 0.55, -math.pi / 2 + rng.uniform(-0.9, 0.9), 0.05 + 0.018 * rng.random(), petals, color)


def bouquet(m, x, y, z, seed, vase=True):
    rng = random.Random(seed)
    if vase:
        gold(lathe("vase", m["gilt"], [(0.07, 0), (0.075, 0.015), (0.035, 0.05), (0.075, 0.14), (0.085, 0.2), (0.06, 0.27), (0.085, 0.31)], x, y, z, 12))
    base = y + (0.3 if vase else 0)
    foliage(m, x, base, z, rng, 0.2, 9)
    for i in range(12):
        a = i * 2.39996 + rng.random() * 0.5
        r = 0.18 * math.sqrt((i + 0.4) / 12)
        spot = (x + r * math.cos(a), base + 0.24 - 0.9 * r + 0.05 * rng.random(), z + r * math.sin(a))
        bloom(m, spot, 0.2 + 3 * r, a, 0.06 + 0.02 * rng.random(), PETALS, "petal")


def build_altar(m):
    altar(m)
    tabernacle(m)
    angels(m)
    communion_rail(m)
    ambo(m)
    chair(m, CHAIR["x"], CHAIR["z"])
    flower_bed(m)
    for side in (-1, 1):
        bouquet(m, side * 2.14, PLATFORM + 0.74, RAIL["z"], 7 + side)
