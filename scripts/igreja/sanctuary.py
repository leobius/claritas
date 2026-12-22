import math
import random

import glass
from measures import *
from nave import GLASS_DENSITY, HALF_WALL, frame_tubes, window_glass
from shapes import *

APSE_WINDOW = {"half": 0.44, "bottom": 2.75, "spring": 4.7, "apex": 5.5}
SIDE_WINDOW = {**APSE_WINDOW, "center": 3.7}
CROSS_PIXELS = ((207, 8), (482, 10), (483, 152), (426, 153), (424, 318), (693, 333), (690, 465), (499, 462), (494, 710), (412, 708), (412, 950), (268, 950), (272, 700), (188, 700), (186, 448), (2, 444), (4, 314), (275, 316), (275, 148), (206, 146))
CROSS_SIZE = (700, 961)
WAINSCOT = 2.1
PETALS = 6
BLOOMS = 13
STEP_TREAD = 0.42


def painted(name, material, outline, uvs, to_world):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([place(*to_world(u, v, 0)) for u, v in outline], [], [tuple(range(len(outline)))])
    layer = mesh.uv_layers.new(name="detail")
    for loop in mesh.loops:
        layer.data[loop.index].uv = uvs[loop.vertex_index]
    return link(mesh, name, material, smooth=False)


def gold(obj):
    obj["group"] = "gold"
    return obj


def detail(obj):
    obj["group"] = "detail"
    return obj


def steps(m):
    back = APSE_Z + APSE_HALF
    for i in range(3):
        front = CHANCEL_Z - 0.55 + i * 0.35
        box("step", m["marble"] if i % 2 == 0 else m["marble_dark"], -APSE_HALF, APSE_HALF, i * 0.12 - (0.1 if i == 0 else 0), (i + 1) * 0.12 - 0.002, front, front + STEP_TREAD, 0.012)
        low, start = i * 0.12, front - 0.012
        box("step-carpet", m["carpet"], -0.7, 0.7, low, low + 0.13, start, start + 0.36 if i < 2 else 2.75, 0.008)
    box("sanctuary-floor", m["sanctuary_floor"], -APSE_HALF, APSE_HALF, PLATFORM - 0.01, PLATFORM, CHANCEL_Z + 0.2, back, 0)


def chancel_arch(m):
    half, depth = CHANCEL_OPENING, 0.45
    opening = pointed_arch(half, 3.7, 6.35, 16)
    outline = [(-WALL_X - 0.3, 0), (-half, 0), *opening, (half, 0), (WALL_X + 0.3, 0), (WALL_X + 0.3, NAVE_TOP), (-WALL_X - 0.3, NAVE_TOP)]
    slab("chancel-arch", m["stone"], outline, [], depth, facing_people(CHANCEL_Z + depth / 2))
    for grow, radius, key in ((0.0, 0.075, "stone_light"), (0.16, 0.05, "stone_warm"), (0.3, 0.035, "stone_warm")):
        arch = [(-half - grow, 0.0), *pointed_arch(half + grow, 3.7, 6.35 + grow * 1.25, 18), (half + grow, 0.0)]
        tube("chancel-roll", m[key], [(x, y, CHANCEL_Z) for x, y in arch], radius, 1)
    for side in (-1, 1):
        lathe("chancel-capital", m["stone_warm"], [(0.09, -0.24), (0.11, -0.2), (0.1, -0.17), (0.17, -0.03), (0.18, 0.03)], side * half, 3.7, CHANCEL_Z, 10)


def apse_corners():
    return [(APSE_HALF * math.cos(math.pi * k / APSE_SIDES), APSE_Z + APSE_HALF * math.sin(math.pi * k / APSE_SIDES)) for k in range(APSE_SIDES + 1)]


def apse_face(k):
    (x0, z0), (x1, z1) = apse_corners()[k : k + 2]
    mid = ((x0 + x1) / 2, (z0 + z1) / 2)
    length = math.hypot(x1 - x0, z1 - z0)
    along = ((x1 - x0) / length, (z1 - z0) / length)
    outward = (along[1], -along[0])
    if outward[0] * mid[0] + outward[1] * (mid[1] - APSE_Z) < 0:
        outward = (-outward[0], -outward[1])
    to_world = lambda u, v, w: (mid[0] + along[0] * u + outward[0] * w, v, mid[1] + along[1] * u + outward[1] * w)
    return length, to_world


def shifted(to_world, depth):
    return lambda u, v, w: to_world(u, v, w + depth)


def apse_walls(m):
    window = lancet(APSE_WINDOW["half"], APSE_WINDOW["bottom"], APSE_WINDOW["spring"], APSE_WINDOW["apex"])
    for k in range(APSE_SIDES):
        length, to_world = apse_face(k)
        half = length / 2 + 0.06
        slab("apse-wall", m["stone_light"], [(-half, WAINSCOT), (half, WAINSCOT), (half, 8), (-half, 8)], [window], WALL_DEPTH, shifted(to_world, HALF_WALL))
        slab("apse-hanging", m["fleur"], [(-half, 0), (half, 0), (half, WAINSCOT), (-half, WAINSCOT)], [], WALL_DEPTH, shifted(to_world, HALF_WALL))
        tube("apse-rail", m["gold_paint"], [to_world(-half + 0.06, WAINSCOT, 0), to_world(half - 0.06, WAINSCOT, 0)], 0.04, 1)
        frame_tubes("apse-frame", m["stone_warm"], APSE_WINDOW, to_world)
    for x, z in apse_corners():
        pull = 1 - 0.05 / APSE_HALF
        lathe("apse-shaft", m["stone_light"], [(0.1, PLATFORM), (0.1, 0.5), (0.065, 0.55), (0.06, APSE_SPRING - 0.2), (0.1, APSE_SPRING - 0.05), (0.12, APSE_SPRING)], x * pull, 0, APSE_Z + (z - APSE_Z) * pull, 8)


def side_walls(m):
    for side in (-1, 1):
        x = side * (APSE_HALF + HALF_WALL)
        z0, z1 = CHANCEL_Z + 0.3, APSE_Z + 0.05
        slab("choir-wall", m["stone_light"], [(z0, WAINSCOT), (z1, WAINSCOT), (z1, 8), (z0, 8)], [lancet(SIDE_WINDOW["half"], SIDE_WINDOW["bottom"], SIDE_WINDOW["spring"], SIDE_WINDOW["apex"], SIDE_WINDOW["center"])], WALL_DEPTH, side_wall(x))
        frame_tubes("choir-frame", m["stone_warm"], SIDE_WINDOW, side_wall(side * APSE_HALF))
        face = side * (APSE_HALF - 0.05)
        box("choir-panel", m["wood_y"], *sorted((side * (APSE_HALF + 0.05), face)), PLATFORM, WAINSCOT, z0, z1, 0)
        box("choir-cornice", m["wood_dark"], *sorted((side * (APSE_HALF + 0.05), side * (APSE_HALF - 0.13))), WAINSCOT - 0.05, WAINSCOT + 0.06, z0, z1, 0.015)
        for i in range(5):
            niche = lancet(0.2, PLATFORM + 0.25, 1.5, 1.86, z0 + 0.38 + i * 0.5, 6)
            tube("choir-tracery", m["wood_dark"], [(face, v, u) for u, v in niche], 0.022, 1)


def interpolate(value, keys, results):
    for i in range(len(keys) - 1):
        if value <= keys[i + 1] or i == len(keys) - 2:
            t = (value - keys[i]) / (keys[i + 1] - keys[i])
            return results[i] + (results[i + 1] - results[i]) * t
    return results[-1]


def gore_offset(point, center):
    angle = math.atan2(center.z - APSE_Z, center.x)
    middle = (math.floor(angle / math.pi * APSE_SIDES) + 0.5) * math.pi / APSE_SIDES
    return -point.x * math.sin(middle) + (point.z - APSE_Z) * math.cos(middle)


def sanctuary_vault(m):
    xs = [APSE_HALF * math.sin(math.pi / 2 * i / 12) for i in range(-12, 13)]
    rows = [[(x, APSE_SPRING + arch_height(x, APSE_HALF, APSE_RISE), z) for x in xs] for z in (CHANCEL_Z + 0.3, 3.1, 4.0, APSE_Z)]
    arc = [0.0]
    for (ax, ay, _), (bx, by, _) in zip(rows[0], rows[0][1:]):
        arc.append(arc[-1] + math.hypot(bx - ax, by - ay))
    unwrap(grid("choir-vault", rows, m["stars"], flip=True), lambda p, c, n: (p.z, interpolate(p.x, xs, arc)))
    corners = apse_corners()
    rings = []
    for i in range(11):
        k = math.cos(math.pi / 2 * i / 10)
        y = APSE_SPRING + arch_height(APSE_HALF * k, APSE_HALF, APSE_RISE)
        rings.append([(x * k, y, APSE_Z + (z - APSE_Z) * k) for x, z in corners])
    heights = [row[0][1] for row in rings]
    climb = [0.0]
    for low, high in zip(rings, rings[1:]):
        climb.append(climb[-1] + math.dist(low[0], high[0]))
    unwrap(grid("apse-vault", rings, m["stars"], smooth=False, flip=True), lambda p, c, n: (gore_offset(p, c), interpolate(p.y, heights, climb)))
    for index in range(len(corners)):
        tube("apse-rib", m["gold_paint"], [(row[index][0] * 0.99, row[index][1] - 0.03, row[index][2]) for row in rings], 0.05, 1)
    for z in (CHANCEL_Z + 0.45, APSE_Z):
        tube("choir-rib", m["gold_paint"], [(x, y - 0.03, z) for x, y in pointed_arch(APSE_HALF, APSE_SPRING, APSE_SPRING + APSE_RISE, 14)], 0.05, 1)


def altar(m):
    x, z0, z1, top = ALTAR["x"], ALTAR["z0"], ALTAR["z1"], ALTAR["top"]
    box("altar-foot", m["rose_marble"], -x - 0.04, x + 0.04, PLATFORM, PLATFORM + 0.1, z0 - 0.04, z1 + 0.04, 0.015)
    box("altar-body", m["marble"], -x + 0.05, x - 0.05, PLATFORM + 0.1, top - 0.1, z0 + 0.04, z1 - 0.04, 0.01)
    box("altar-top", m["marble"], -x - 0.08, x + 0.08, top - 0.1, top - 0.012, z0 - 0.08, z1 + 0.08, 0.018, 2)
    box("altar-cloth", m["linen"], -x - 0.09, x + 0.09, top - 0.012, top, z0 - 0.09, z1 + 0.09, 0.006)
    for side in (-1, 1):
        box("altar-cloth-side", m["linen"], *sorted((side * (x + 0.082), side * (x + 0.094))), top - 0.5, top - 0.004, z0 - 0.09, z1 + 0.09, 0.004)
    for i in range(5):
        cx = -0.76 + i * 0.38
        niche = lancet(0.15, PLATFORM + 0.16, top - 0.42, top - 0.2, cx, 6)
        tube("altar-arcade", m["gold_paint"], [(u, v, z0 + 0.035) for u, v in niche], 0.014, 1)
    frontal = box("altar-frontal", m["white"], -0.56, 0.56, PLATFORM + 0.2, top - 0.006, z0 - 0.105, z0 - 0.095, 0.004)
    frontal["group"] = "tint"
    trim = [box("frontal-trim", m["gilt"], -0.56, 0.56, y, y + 0.03, z0 - 0.112, z0 - 0.105, 0) for y in (PLATFORM + 0.24, top - 0.16)]
    trim.append(box("frontal-cross", m["gilt"], -0.022, 0.022, PLATFORM + 0.36, top - 0.24, z0 - 0.112, z0 - 0.105, 0))
    trim.append(box("frontal-cross", m["gilt"], -0.12, 0.12, top - 0.42, top - 0.376, z0 - 0.1135, z0 - 0.105, 0))
    for piece in trim:
        gold(piece)
    for side in (-1, 1):
        candle(m, side * 0.84, top, 3.42, 0.34)


def candle(m, x, y, z, height):
    stick = [(0.075, 0), (0.078, 0.012), (0.05, 0.03), (0.022, 0.05), (0.018, 0.09), (0.036, 0.115), (0.018, 0.14), (0.016, 0.2), (0.05, 0.225), (0.054, 0.235), (0.02, 0.238)]
    gold(lathe("candlestick", m["gilt"], stick, x, y, z, 12))
    detail(lathe("candle", m["wax"], [(0.024, 0.235), (0.022, 0.235 + height), (0.012, 0.24 + height), (0.001, 0.232 + height)], x, y, z, 10))
    bpy.context.scene["flames"] = [*bpy.context.scene.get("flames", []), x, y + 0.24 + height, z]


def gradine(m):
    z = GRADINE_Z
    box("gradine", m["marble"], -1.55, 1.55, PLATFORM, GRADINE_TOP - 0.06, z, z + 0.75, 0.012)
    box("gradine-top", m["rose_marble"], -1.6, 1.6, GRADINE_TOP - 0.06, GRADINE_TOP, z - 0.05, z + 0.75, 0.012)
    for i in range(7):
        niche = lancet(0.16, PLATFORM + 0.14, GRADINE_TOP - 0.45, GRADINE_TOP - 0.2, -1.2 + i * 0.4, 6)
        tube("gradine-arcade", m["gold_paint"], [(u, v, z) for u, v in niche], 0.014, 1)
    for side in (-1, 1):
        for i, x in enumerate((0.55, 0.88, 1.21)):
            candle(m, side * x, GRADINE_TOP, z + 0.16, 0.34 + 0.09 * i)


def tabernacle(m):
    y, z = GRADINE_TOP, GRADINE_Z + 0.02
    gold(subdivided(box("tabernacle", m["gilt"], -0.25, 0.25, y, y + 0.56, z, z + 0.4, 0.014, 2), 7))
    gold(box("tabernacle-foot", m["gilt"], -0.29, 0.29, y, y + 0.05, z - 0.03, z + 0.42, 0.012))
    gold(box("tabernacle-cornice", m["gilt"], -0.29, 0.29, y + 0.54, y + 0.59, z - 0.03, z + 0.42, 0.012))
    gable = [(-0.29, y + 0.59), (0.29, y + 0.59), (0.0, y + 0.94)]
    gold(slab("tabernacle-gable", m["gilt"], gable, [], 0.42, facing_people(z + 0.19), 0.008))
    for side in (-1, 1):
        gold(lathe("tabernacle-column", m["gilt"], [(0.03, 0.05), (0.018, 0.08), (0.017, 0.48), (0.03, 0.53)], side * 0.235, y, z - 0.012, 8))
        gold(lathe("tabernacle-pinnacle", m["gilt"], [(0.03, 0.59), (0.03, 0.68), (0.001, 0.86)], side * 0.265, y, z, 6))
    door = lancet(0.15, y + 0.09, y + 0.34, y + 0.5, 0, 6)
    gold(tube("tabernacle-door", m["gilt"], [(u, v, z - 0.006) for u, v in door], 0.012, 1))
    gold(box("tabernacle-cross", m["gilt"], -0.012, 0.012, y + 0.16, y + 0.42, z - 0.016, z, 0.003))
    gold(box("tabernacle-cross", m["gilt"], -0.07, 0.07, y + 0.31, y + 0.334, z - 0.0175, z, 0.003))
    gold(box("tabernacle-finial", m["gilt"], -0.012, 0.012, y + 0.92, y + 1.14, z + 0.17, z + 0.194, 0.003))
    gold(box("tabernacle-finial", m["gilt"], -0.062, 0.062, y + 1.04, y + 1.064, z + 0.1685, z + 0.1955, 0.003))


def triptych(m, picture):
    y, z = GRADINE_TOP, GRADINE_Z + 0.62
    for name, x, width, height in (("maria", 0.98, 0.62, 1.28), ("cristo", 0.0, 0.76, 2.09), ("joao", -0.98, 0.62, 1.28)):
        half = width / 2
        shoulder = height - half
        dome = [(half * math.cos(math.pi * i / 16), shoulder + half * math.sin(math.pi * i / 16)) for i in range(17)]
        outline = [(-half, 0.0), (half, 0.0), *dome]
        uvs = [(0.5 - u / width, v / height) for u, v in outline]
        painted(f"panel-{name}", picture(name, f"{name}.jpg"), [(x + u, y + 0.08 + v) for u, v in outline[::-1]], uvs[::-1], facing_people(z))
        rim = [(x + u * 1.1, y + 0.05 + v * 1.03, z - 0.012) for u, v in outline]
        gold(tube("panel-frame", m["gilt"], rim, 0.04, 1, True))
        box("panel-back", m["wood_dark"], x - half * 1.1, x + half * 1.1, y, y + shoulder, z + 0.015, z + 0.06, 0)
        gold(ball("panel-finial", m["gilt"], x, y + height * 1.03 + 0.12, z, 0.05, 2))


def hanging_cross(picture):
    width = 1.36
    scale = width / CROSS_SIZE[0]
    outline = [((px - CROSS_SIZE[0] / 2) * scale, (CROSS_SIZE[1] - py) * scale) for px, py in CROSS_PIXELS]
    uvs = [(px / CROSS_SIZE[0], 1 - py / CROSS_SIZE[1]) for px, py in CROSS_PIXELS]
    base, z = 3.72, 2.75
    material = picture("cruz", "cruz.jpg")
    mirrored = [(-u, v) for u, v in outline]
    painted("crucifix", material, [(u, base + v) for u, v in mirrored], uvs, facing_people(z))
    return outline, base, z


def crucifix_body(m, outline, base, z):
    slab("crucifix-board", m["wood_dark"], [(-u, base + v) for u, v in outline], [], 0.05, facing_people(z + 0.03))
    top = base + 1.86
    for side in (-1, 1):
        gold(tube("crucifix-chain", m["gilt"], [(side * 0.25, top, z + 0.03), (side * 0.25, 7.5, z + 0.03)], 0.008, 0))


def lamp(m):
    x, y, z = LAMP
    gold(lathe("lamp", m["gilt"], [(0.001, -0.2), (0.025, -0.17), (0.02, -0.14), (0.085, -0.06), (0.095, 0.0), (0.1, 0.02), (0.09, 0.03)], x, y, z, 14))
    for i in range(3):
        a = math.tau * i / 3
        gold(tube("lamp-chain", m["gilt"], [(x + 0.09 * math.cos(a), y + 0.02, z + 0.09 * math.sin(a)), (x, y + 0.5, z), (x, 7.4, z)], 0.006, 0))


def ambo(m):
    x, z = AMBO["x"], AMBO["z"]
    box("ambo-foot", m["rose_marble"], x - 0.34, x + 0.34, PLATFORM, PLATFORM + 0.09, z - 0.27, z + 0.27, 0.012)
    box("ambo", m["marble"], x - 0.27, x + 0.27, PLATFORM + 0.09, PLATFORM + 0.98, z - 0.2, z + 0.2, 0.012)
    top = PLATFORM + 0.98
    desk = [(sx, y + dy, zz) for dy in (0, 0.045) for sx, y, zz in ((x - 0.36, top + 0.12, z - 0.27), (x + 0.36, top + 0.12, z - 0.27), (x + 0.36, top - 0.06, z + 0.25), (x - 0.36, top - 0.06, z + 0.25))]
    from_faces("ambo-desk", desk, [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], m["marble"], False)
    from_faces("ambo-wedge", [(x - 0.27, top, z - 0.2), (x + 0.27, top, z - 0.2), (x + 0.27, top + 0.11, z - 0.2), (x - 0.27, top + 0.11, z - 0.2)], [(0, 3, 2, 1)], m["marble"], False)
    cloth = box("ambo-cloth", m["white"], x - 0.2, x + 0.2, PLATFORM + 0.36, top + 0.13, z - 0.285, z - 0.275, 0.003)
    cloth["group"] = "tint"
    gold(box("ambo-cross", m["gilt"], x - 0.016, x + 0.016, PLATFORM + 0.56, PLATFORM + 0.92, z - 0.292, z - 0.285, 0))
    gold(box("ambo-cross", m["gilt"], x - 0.09, x + 0.09, PLATFORM + 0.77, PLATFORM + 0.8, z - 0.2935, z - 0.285, 0))


def chair(m):
    x, z = CHAIR["x"], CHAIR["z"]
    box("chair-step", m["rose_marble"], x - 0.5, x + 0.5, PLATFORM, PLATFORM + 0.03, z - 0.45, z + 0.5, 0.01)
    box("chair-seat", m["cushion"], x - 0.27, x + 0.27, PLATFORM + 0.42, PLATFORM + 0.49, z - 0.22, z + 0.26, 0.03, 2)
    box("chair-frame", m["wood_x"], x - 0.3, x + 0.3, PLATFORM + 0.34, PLATFORM + 0.42, z - 0.24, z + 0.28, 0.01)
    back = lancet(0.3, PLATFORM + 0.42, PLATFORM + 1.1, PLATFORM + 1.5, 0, 8)
    slab("chair-back", m["wood_y"], [(x + u, v) for u, v in back], [], 0.06, facing_people(z + 0.3), 0.01)
    pad = lancet(0.21, PLATFORM + 0.52, PLATFORM + 1.06, PLATFORM + 1.34, 0, 8)
    slab("chair-pad", m["cushion"], [(x + u, v) for u, v in pad], [], 0.03, facing_people(z + 0.262), 0.01)
    for side in (-1, 1):
        box("chair-arm", m["wood_x"], *sorted((x + side * 0.27, x + side * 0.34)), PLATFORM + 0.68, PLATFORM + 0.72, z - 0.24, z + 0.3, 0.012)
        for dz in (-0.21, 0.26):
            box("chair-leg", m["wood_y"], *sorted((x + side * 0.275, x + side * 0.335)), PLATFORM + 0.03, PLATFORM + 0.68, z + dz - 0.03, z + dz + 0.03, 0.01)


def lily(m, center, lean, turn, size):
    axis = Vector((math.cos(turn) * lean, 1.0, math.sin(turn) * lean)).normalized()
    side = axis.cross(Vector((0.3, 0.2, 1.0))).normalized()
    front = axis.cross(side)
    at = lambda angle, reach, rise: tuple(Vector(center) + (side * math.cos(angle) + front * math.sin(angle)) * reach * size + axis * rise * size)
    points, faces = [at(0, 0, 0)], []
    for i in range(PETALS):
        a, n = math.tau * i / PETALS, len(points)
        points += [at(a - 0.42, 0.55, 0.62), at(a, 0.5, 0.5), at(a + 0.42, 0.55, 0.62), at(a, 1.12, 0.6)]
        faces += [(0, n + 1, n), (0, n + 2, n + 1), (n, n + 1, n + 3), (n + 1, n + 2, n + 3)]
    detail(from_faces("flower", points, faces, m["petal"], False))
    heart = [at(math.tau * i / 3, 0.13, 0.42) for i in range(3)] + [at(0, 0, 0.8)]
    detail(from_faces("pollen", heart, [(0, 1, 3), (1, 2, 3), (2, 0, 3)], m["pollen"], False))


def flowers(m, x, y, z, seed):
    rng = random.Random(seed)
    gold(lathe("vase", m["gilt"], [(0.07, 0), (0.075, 0.015), (0.035, 0.05), (0.075, 0.14), (0.085, 0.2), (0.06, 0.27), (0.085, 0.31)], x, y, z, 12))
    for i in range(BLOOMS):
        a, t = i * 2.39996 + rng.random() * 0.5, rng.random()
        r = 0.2 * math.sqrt((i + 0.4) / BLOOMS)
        height = 0.4 + 0.3 * t * (1 - r)
        px, pz = x + r * math.cos(a), z + r * math.sin(a)
        lily(m, (px, y + height - 0.03, pz), 0.35 + 4.2 * r, a + 0.5 * (rng.random() - 0.5), 0.066 + 0.018 * rng.random())
    for i in range(14):
        a = rng.random() * math.tau
        r = 0.12 + 0.14 * rng.random()
        tip = (x + r * math.cos(a), y + 0.34 + 0.24 * rng.random(), z + r * math.sin(a))
        side = (-math.sin(a) * 0.035, math.cos(a) * 0.035)
        low = (x + 0.04 * math.cos(a), y + 0.28, z + 0.04 * math.sin(a))
        mid = ((tip[0] + low[0]) / 2, (tip[1] + low[1]) / 2 + 0.03, (tip[2] + low[2]) / 2)
        detail(from_faces("leaf", [low, (mid[0] + side[0], mid[1], mid[2] + side[1]), tip, (mid[0] - side[0], mid[1], mid[2] - side[1])], [(0, 1, 2, 3)], m["leaf"], False))


def sanctuary_glass(stained):
    height = APSE_WINDOW["apex"] - APSE_WINDOW["bottom"]
    spring = APSE_WINDOW["spring"] - APSE_WINDOW["bottom"]
    half, g = APSE_WINDOW["half"], glass
    saints = (
        ((g.AZURE, (0.15, 0.3, 0.7)), (g.AMBER, g.GOLD), (0.8, 0.8, 0.8), "keys", None),
        ((g.ROSE, g.PEARL), (g.AZURE, (0.1, 0.3, 0.8)), g.BROWN, "pray", g.PEARL),
        ((g.PEARL, (0.98, 0.9, 0.75)), (g.RUBY, (0.8, 0.1, 0.1)), g.BROWN, "bless", None),
        ((g.VIOLET, (0.5, 0.25, 0.65)), (g.AMBER, g.BROWN), g.BROWN, "lily", None),
        ((g.RUBY, (0.6, 0.05, 0.07)), (g.GREEN, (0.1, 0.4, 0.24)), g.BROWN, "sword", None),
    )
    for k, (robe, mantle, hair, sign, veil) in enumerate(saints):
        texture = glass.saint_window(half, height, spring, GLASS_DENSITY, robe, mantle, hair, sign, 60 + k, veil)
        window_glass("apse-glass", APSE_WINDOW, stained(f"glass-saint-{k}", texture), shifted(apse_face(k)[1], 0.27))
    pale = stained("glass-choir", glass.symbol_window(half, height, spring, GLASS_DENSITY, ("lily", "crown"), 70, (g.GOLD, g.PEARL), g.AZURE))
    for side in (-1, 1):
        window_glass("choir-glass", SIDE_WINDOW, pale, side_wall(side * (APSE_HALF + 0.27)))


def build_sanctuary(m, stained, picture):
    steps(m)
    chancel_arch(m)
    apse_walls(m)
    side_walls(m)
    sanctuary_vault(m)
    altar(m)
    gradine(m)
    tabernacle(m)
    triptych(m, picture)
    crucifix_body(m, *hanging_cross(picture))
    lamp(m)
    ambo(m)
    chair(m)
    for side in (-1, 1):
        flowers(m, side * 1.38, PLATFORM, 3.05 - 0.1 * side, 7 + side)
        flowers(m, side * 1.42, GRADINE_TOP, GRADINE_Z + 0.3, 17 + side)
    sanctuary_glass(stained)
