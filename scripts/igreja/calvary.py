import math

from carving import FINE_CELL, WITNESS_FACES, beloved_disciple, console, crucified, standing_on, veiled_woman
from measures import *
from shapes import *

RAYS = 72
RAY_INNER, RAY_OUTER = 0.36, 1.42
CROSS_TOP, CROSS_FOOT = 0.78, 1.42
CROSS_ARM = 0.84
WITNESS_X = 0.98
WITNESS_Y = 3.16


def gold(obj):
    obj["group"] = "gold"
    return obj


def spike(material, center, angle, inner, outer, width, z):
    along = (math.cos(angle), math.sin(angle))
    across = (-along[1], along[0])
    at = lambda reach, aside, lift: (center[0] + along[0] * reach + across[0] * aside, center[1] + along[1] * reach + across[1] * aside, z - lift)
    wide = inner + (outer - inner) * 0.3
    points = [at(inner, 0, 0.004), at(wide, width, 0), at(outer, 0, 0.004), at(wide, -width, 0), at(wide, 0, 0.022)]
    gold(from_faces("ray", points, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], material, False))


def sunburst(m):
    center, z = (0.0, CROSS["y"]), CROSS["z"] + 0.12
    for i in range(RAYS):
        angle = math.tau * (i + 0.5) / RAYS
        reach = RAY_OUTER - (0.0, 0.3, 0.12, 0.36)[i % 4]
        spike(m["gilt"], center, angle, RAY_INNER, reach, 0.021, z)
    ring = [(center[0] + 0.35 * math.cos(math.tau * i / 40), center[1] + 0.35 * math.sin(math.tau * i / 40), z - 0.01) for i in range(40)]
    gold(tube("ray-ring", m["gilt"], ring, 0.017, 1, True))


def great_cross(m):
    y, z = CROSS["y"], CROSS["z"]
    for name, x, low, high in (("cross-post", 0.105, y - CROSS_FOOT, y + CROSS_TOP), ("cross-arm", CROSS_ARM, y - 0.11, y + 0.11)):
        lift = 0.008 if name == "cross-arm" else 0
        box(name, m["wood_red"], -x, x, low, high, z - lift, z + 0.09 - lift, 0.016, 2)
    box("cross-foot", m["wood_dark"], -0.16, 0.16, y - CROSS_FOOT - 0.12, y - CROSS_FOOT + 0.05, z - 0.06, z + 0.12, 0.016)
    title = box("cross-title", m["parchment"], -0.13, 0.13, y + 0.46, y + 0.58, z - 0.024, z - 0.004, 0.006)
    title["group"] = "detail"
    for i, letter in enumerate(("I", "N", "R", "I")):
        strokes(m["wood_dark"], letter, 0.082 - i * 0.055, y + 0.485, z - 0.028, 0.07, 0.005)
    size = 1.5
    crucified(m, standing_on(0, y - 0.93 * size, z - 0.05, size))


LETTERS = {
    "I": (((0, 0), (0, 1)),),
    "N": (((-0.3, 0), (-0.3, 1), (0.3, 0), (0.3, 1)),),
    "R": (((-0.25, 0), (-0.25, 1), (0.2, 0.95), (0.27, 0.75), (0.2, 0.55), (-0.25, 0.5)), ((0, 0.5), (0.3, 0))),
    "A": (((-0.42, 0), (0, 1), (0.42, 0)), ((-0.24, 0.38), (0.24, 0.38))),
    "O": (((-0.45, 0), (-0.18, 0), (-0.34, 0.3), (-0.4, 0.6), (-0.26, 0.92), (0, 1), (0.26, 0.92), (0.4, 0.6), (0.34, 0.3), (0.18, 0), (0.45, 0)),),
    "P": (((0, -0.35), (0, 1), (0.26, 0.95), (0.36, 0.76), (0.26, 0.56), (0, 0.5)),),
    "X": (((-0.42, -0.1), (0.42, 0.72)), ((-0.42, 0.72), (0.42, -0.1))),
}


def strokes(material, letter, x, y, z, size, radius, metal=False):
    for line in LETTERS[letter]:
        piece = tube("letter", material, [(x - u * size, y + v * size, z) for u, v in line], radius, 0)
        piece["group"] = "gold" if metal else "detail"


def witnesses(m):
    z = CROSS["z"] - 0.02
    for side, figure in ((1, None), (-1, beloved_disciple)):
        x = side * WITNESS_X
        console(m, x, WITNESS_Y, z)
        to_world = standing_on(x, WITNESS_Y, z, 1.3)
        if figure:
            figure(m, to_world)
        else:
            veiled_woman(m, "carved", to_world, WITNESS_FACES, cell=FINE_CELL)
        center = (x, WITNESS_Y + 1.24)
        for i in range(24):
            spike(m["gilt"], center, math.tau * i / 24, 0.15, 0.3 if i % 2 else 0.24, 0.008, z + 0.13)


def small_sun(m, x, y, z, size):
    for i in range(20):
        spike(m["gilt"], (x, y), math.tau * i / 20, size * 0.2, size * (1.0 if i % 2 else 0.68), size * 0.05, z)
    gold(ball("small-sun", m["gilt"], x, y, z - 0.01, size * 0.24, 2, (1, 1, 0.5)))


def branch(m, points, z, flip):
    line = [(flip * x, y, z - 0.012) for x, y in points]
    gold(tube("branch", m["gilt"], line, 0.011, 0))
    for (x0, y0, _), (x1, y1, _) in zip(line, line[1:]):
        angle = math.atan2(y1 - y0, x1 - x0)
        for turn in (0.85, -0.85):
            leaf(m, (x0 + x1) / 2, (y0 + y1) / 2, z, angle + turn, 0.12)
    (x0, y0, _), (x1, y1, _) = line[-2:]
    leaf(m, x1, y1, z, math.atan2(y1 - y0, x1 - x0), 0.13)


def leaf(m, x, y, z, angle, size):
    along, across = (math.cos(angle), math.sin(angle)), (-math.sin(angle), math.cos(angle))
    at = lambda u, v, w: (x + (along[0] * u + across[0] * v) * size, y + (along[1] * u + across[1] * v) * size, z - w)
    points = [at(0, 0, 0.008), at(0.45, 0.24, 0.012), at(1, 0, 0.008), at(0.45, -0.24, 0.012), at(0.5, 0, 0.026)]
    gold(from_faces("leaf-gold", points, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], m["gilt"], False))


def garland(m):
    z = CHOIR_END - 0.03
    small_sun(m, 0, 2.92, z, 0.24)
    for flip in (-1, 1):
        small_sun(m, flip * 0.88, 2.3, z, 0.26)
        branch(m, [(0.16, 3.0), (0.32, 2.98), (0.44, 2.88), (0.5, 2.74), (0.6, 2.62)], z, flip)
        branch(m, [(0.42, 2.44), (0.52, 2.52), (0.62, 2.66), (0.78, 2.72), (0.92, 2.66)], z, flip)
        branch(m, [(1.04, 2.24), (1.16, 2.24), (1.28, 2.32), (1.38, 2.44)], z, flip)
        branch(m, [(0.74, 2.22), (0.62, 2.16), (0.5, 2.2), (0.42, 2.3)], z, flip)


def lamp(m):
    x, y, z = LAMP
    gold(lathe("lamp", m["gilt"], [(0.001, -0.2), (0.025, -0.17), (0.02, -0.14), (0.075, -0.06), (0.085, 0.0), (0.09, 0.02), (0.08, 0.03)], x, y, z, 14))
    ruby = lathe("lamp-glass", m["ruby"], [(0.05, 0.02), (0.062, 0.08), (0.056, 0.15)], x, y, z, 12)
    ruby["group"] = "detail"
    hook = (x, y + 0.62, z)
    for i in range(3):
        a = math.tau * i / 3
        gold(tube("lamp-chain", m["gilt"], [(x + 0.08 * math.cos(a), y + 0.02, z + 0.08 * math.sin(a)), (x, y + 0.5, z), hook], 0.006, 0))
    gold(tube("lamp-arm", m["gilt"], [hook, (x, y + 0.66, z + 0.2), (x, y + 0.56, CHOIR_END)], 0.014, 1))


def build_calvary(m):
    sunburst(m)
    great_cross(m)
    witnesses(m)
    garland(m)
    lamp(m)
