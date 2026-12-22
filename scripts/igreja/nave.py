import math

import glass
from measures import *
from shapes import *

GLASS_DENSITY = 280
ROSE_DENSITY = 190
AISLE_WINDOW = {"half": 0.52, "bottom": 1.15, "spring": 3.0, "apex": 3.9}
CLERESTORY = {"half": 0.42, "bottom": 4.95, "spring": 6.05, "apex": 6.75}
NAVE_WINDOWS = (
    (("chalice", "dove"), (glass.AZURE, glass.DEEP), glass.RUBY),
    (("lily", "star"), (glass.RUBY, (0.55, 0.04, 0.06)), glass.AZURE),
    (("keys", "crown"), (glass.GREEN, (0.08, 0.35, 0.2)), glass.AZURE),
    (("heart", "chalice"), (glass.AZURE, glass.DEEP), glass.GREEN),
    (("star", "dove"), (glass.VIOLET, (0.3, 0.12, 0.5)), glass.AMBER),
)
HALF_WALL = WALL_DEPTH / 2


def window_glass(name, spec, material, to_world):
    height = spec["apex"] - spec["bottom"]
    outline = lancet(spec["half"], spec["bottom"], spec["spring"], spec["apex"], spec.get("center", 0.0))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([place(*to_world(u, v, 0)) for u, v in outline], [], [tuple(range(len(outline)))])
    layer = mesh.uv_layers.new(name="detail")
    for loop in mesh.loops:
        u, v = outline[loop.vertex_index]
        layer.data[loop.index].uv = ((u - spec.get("center", 0.0)) / (2 * spec["half"]) + 0.5, (v - spec["bottom"]) / height)
    obj = link(mesh, name, material, smooth=False)
    obj["group"] = "glass"
    return obj


def frame_tubes(name, material, spec, to_world, radius=0.035, grow=0.05):
    outline = lancet(spec["half"] + grow, spec["bottom"], spec["spring"], spec["apex"] + grow * 1.4, spec.get("center", 0.0), 10)
    tube(name, material, [to_world(u, v, 0) for u, v in outline], radius, 1)
    center = spec.get("center", 0.0)
    side = spec["half"] + grow + 0.04
    sill = [to_world(center - side, spec["bottom"] - 0.03, 0), to_world(center + side, spec["bottom"] - 0.03, 0)]
    tube(f"{name}-sill", material, sill, 0.05, 1)


def floor(m):
    box("nave-floor", m["nave_floor"], -WALL_X, WALL_X, -0.2, 0, BACK_Z, CHANCEL_Z, 0)
    box("carpet", m["carpet"], -0.56, 0.56, 0, 0.012, BACK_Z + 0.5, CHANCEL_Z - 0.6, 0)
    for side in (-1, 1):
        inner, outer = sorted((side * 0.56, side * 0.62))
        box("carpet-edge", m["carpet_edge"], inner, outer, 0, 0.013, BACK_Z + 0.5, CHANCEL_Z - 0.6, 0)


def column(m, x, z, inward):
    base = [(0.31, 0), (0.31, 0.1), (0.27, 0.13), (0.285, 0.17), (0.25, 0.21), (0.225, 0.26)]
    lathe("column-base", m["stone_warm"], [(0.36, 0), (0.36, 0.07), (0.31, 0.07)], x, 0, z, 8, False)
    lathe("column-base", m["stone_warm"], base, x, 0.07, z, 20)
    lathe("column", m["stone_light"], [(0.185, 0.3), (0.18, 1.4), (0.175, 2.4)], x, 0, z, 16)
    for dx, dz in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        lathe("column-shaft", m["stone_light"], [(0.062, 0.3), (0.06, 2.42)], x + dx * 0.185, 0, z + dz * 0.185, 8)
    capital = [(0.23, 2.38), (0.25, 2.41), (0.225, 2.44), (0.235, 2.52), (0.3, 2.62), (0.34, 2.65), (0.34, 2.7), (0.36, 2.72), (0.36, ARCH_SPRING)]
    lathe("capital", m["stone_warm"], capital, x, 0, z, 16)
    front = x - inward * (HALF_WALL + 0.03)
    lathe("respond", m["stone_light"], [(0.075, ARCH_SPRING), (0.07, VAULT_SPRING - 0.16)], front, 0, z, 10)
    lathe("respond-capital", m["stone_warm"], [(0.075, -0.2), (0.09, -0.17), (0.08, -0.14), (0.14, -0.03), (0.15, 0.02)], front, VAULT_SPRING, z, 10)


def arcade(m, side):
    x = side * COLUMN_X
    outline = [(BACK_Z, 0.0), (COLUMN_ZS[0] - 0.36, 0.0), (COLUMN_ZS[0] - 0.36, ARCH_SPRING)]
    for z in BAY_ZS:
        outline += pointed_arch(0.8, ARCH_SPRING, ARCH_APEX, 9, z)
    outline += [(CHANCEL_Z, ARCH_SPRING), (CHANCEL_Z, NAVE_TOP), (BACK_Z, NAVE_TOP)]
    holes = [lancet(CLERESTORY["half"], CLERESTORY["bottom"], CLERESTORY["spring"], CLERESTORY["apex"], z) for z in BAY_ZS]
    slab(f"arcade{side}", m["stone"], outline, holes, WALL_DEPTH, side_wall(x))
    for z in BAY_ZS:
        for face in (-1, 1):
            at = x + face * HALF_WALL
            arch = [(at, y, u) for u, y in pointed_arch(0.84, ARCH_SPRING + 0.02, ARCH_APEX + 0.07, 10, z)]
            tube("arch-roll", m["stone_warm"], arch, 0.045, 1)
        tube("arch-core", m["stone_light"], [(x, y, u) for u, y in pointed_arch(0.74, ARCH_SPRING, ARCH_APEX - 0.06, 10, z)], 0.06, 1)
        spec = {**CLERESTORY, "center": z}
        frame_tubes("clerestory-frame", m["stone_warm"], spec, side_wall(x - side * HALF_WALL), 0.028)
    tube("string-course", m["stone_warm"], [(x - side * HALF_WALL, 4.45, BACK_Z), (x - side * HALF_WALL, 4.45, CHANCEL_Z)], 0.05, 1)


def aisle_wall(m, side):
    x = side * (WALL_X + HALF_WALL)
    holes = [lancet(AISLE_WINDOW["half"], AISLE_WINDOW["bottom"], AISLE_WINDOW["spring"], AISLE_WINDOW["apex"], z) for z in BAY_ZS]
    slab(f"aisle{side}", m["stone"], [(BACK_Z, 0), (CHANCEL_Z, 0), (CHANCEL_Z, AISLE_TOP), (BACK_Z, AISLE_TOP)], holes, WALL_DEPTH, side_wall(x))
    inner = side * WALL_X
    for z in BAY_ZS:
        frame_tubes("aisle-frame", m["stone_warm"], {**AISLE_WINDOW, "center": z}, side_wall(inner))
    for z in COLUMN_ZS:
        lathe("aisle-shaft", m["stone_light"], [(0.13, 0), (0.13, 0.12), (0.085, 0.16), (0.08, 3.6), (0.13, 3.75), (0.14, 3.82)], inner - side * 0.03, 0, z, 10)
        rib = [(side * (COLUMN_X + HALF_WALL + 0.02 + (WALL_X - COLUMN_X - HALF_WALL) * t), 3.8 + 0.62 * math.sin(math.pi * t) ** 0.7, z) for t in (0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1)]
        tube("aisle-rib", m["stone_warm"], rib, 0.07, 1)
    box("plinth", m["stone_warm"], *sorted((inner, inner - side * 0.06)), 0, 0.28, BACK_Z, CHANCEL_Z, 0.01)
    box("aisle-ceiling", m["vault"], *sorted((side * COLUMN_X, side * (WALL_X + 0.3))), AISLE_TOP, AISLE_TOP + 0.1, BACK_Z, CHANCEL_Z, 0)


def vault_bay(m, center, half_length=1.0):
    half = COLUMN_X - HALF_WALL
    xs = [half * math.sin(math.pi / 2 * i / 14) for i in range(-14, 15)]
    zs = [half_length * math.sin(math.pi / 2 * i / 8) for i in range(-8, 9)]
    height = lambda x, z: VAULT_SPRING + max(arch_height(x, half, VAULT_RISE), arch_height(z, half_length, VAULT_RISE))
    grid("vault", [[(x, height(x, z), center + z) for x in xs] for z in zs], m["vault"], flip=True)
    for sx in (-1, 1):
        points = []
        for i in range(-12, 13):
            z = half_length * math.sin(math.pi / 2 * i / 12)
            y = arch_height(z, half_length, VAULT_RISE)
            points.append((sx * arch_distance(y, half, VAULT_RISE) * (1 if i >= 0 else -1), VAULT_SPRING + y - 0.03, center + z))
        tube("vault-rib", m["stone_warm"], points, 0.055, 1)
    ball("vault-boss", m["gold_paint"], 0, VAULT_SPRING + VAULT_RISE - 0.08, center, 0.12, 2, (1, 0.7, 1))


def transverse_ribs(m):
    half = COLUMN_X - HALF_WALL
    for z in (*COLUMN_ZS, CHANCEL_Z - 0.08):
        tube("transverse", m["stone_warm"], [(x, y, z) for x, y in pointed_arch(half, VAULT_SPRING, VAULT_SPRING + VAULT_RISE - 0.05, 14)], 0.085, 1)


def west_wall(m):
    wall = [(-WALL_X - 0.3, 0), (WALL_X + 0.3, 0), (WALL_X + 0.3, NAVE_TOP), (-WALL_X - 0.3, NAVE_TOP)]
    rose = [(1.3 * math.cos(math.tau * i / 40), 5.15 + 1.3 * math.sin(math.tau * i / 40)) for i in range(40)]
    slab("west", m["stone"], wall, [rose], 0.3, facing_people(BACK_Z - 0.15))
    tube("rose-frame", m["stone_warm"], [(1.36 * x / 1.3, 5.15 + (y - 5.15) * 1.36 / 1.3, BACK_Z) for x, y in rose], 0.06, 1, True)
    door = lancet(1.0, 0, 2.1, 3.1)
    slab("door", m["wood_y"], door, [], 0.08, facing_people(BACK_Z + 0.04))
    tube("door-frame", m["stone_warm"], [(x * 1.1, y * 1.03, BACK_Z + 0.05) for x, y in door], 0.09, 1)
    box("door-gap", m["wood_dark"], -0.012, 0.012, 0, 3.0, BACK_Z + 0.07, BACK_Z + 0.085, 0)


def pew(m, side, z):
    inner, outer = side * 0.74, side * 2.12
    x0, x1 = sorted((inner, outer))
    box("pew-seat", m["wood_x"], x0, x1, 0.41, 0.45, z - 0.2, z + 0.21, 0.012)
    lean = [(x, y, z - 0.22 - 0.06 * (y - 0.45) / 0.5) for y in (0.42, 0.93) for x in (x0, x1)]
    back = [*lean, *[(x, y, zz - 0.035) for x, y, zz in lean]]
    from_faces("pew-back", back, [(0, 2, 3, 1), (4, 5, 7, 6), (2, 6, 7, 3), (0, 1, 5, 4)], m["wood_x"], False)
    box("pew-rail", m["wood_dark"], x0, x1, 0.92, 0.965, z - 0.335, z - 0.255, 0.012)
    for x in (inner + side * 0.05, outer - side * 0.05):
        box("kneeler-arm", m["wood_dark"], x - 0.02, x + 0.02, 0.03, 0.075, z + 0.2, z + 0.5, 0.006)
    box("kneeler", m["wood_dark"], x0 + 0.02, x1 - 0.02, 0.05, 0.12, z + 0.43, z + 0.57, 0.01)
    box("kneeler-pad", m["cushion"], x0 + 0.04, x1 - 0.04, 0.12, 0.16, z + 0.435, z + 0.565, 0.015)
    profile = [(-0.36, 0), (0.24, 0), (0.24, 0.42), (0.2, 0.52), (0.08, 0.6), (-0.06, 0.66), (-0.14, 0.78), (-0.17, 0.96), (-0.2, 1.06), (-0.27, 1.1), (-0.34, 1.06), (-0.36, 0.94)]
    for x in (inner, outer):
        slab("pew-end", m["wood_y"], [(z + u, v) for u, v in profile], [], 0.055, side_wall(x), 0.008)
    if side:
        face = inner - side * 0.036
        niche = lancet(0.13, 0.12, 0.36, 0.5, z - 0.04, 5)
        tube("pew-carving", m["wood_dark"], [(face, v, u) for u, v in niche], 0.012, 0)


def build_nave(m, stained):
    floor(m)
    for side in (-1, 1):
        for z in COLUMN_ZS:
            column(m, side * COLUMN_X, z, side)
        arcade(m, side)
        aisle_wall(m, side)
        for z in PEW_ZS:
            pew(m, side, z)
    for z in BAY_ZS:
        vault_bay(m, z)
    vault_bay(m, -8.75, 0.75)
    transverse_ribs(m)
    west_wall(m)
    nave_glass(stained)


def nave_glass(stained):
    tall = AISLE_WINDOW["apex"] - AISLE_WINDOW["bottom"]
    spring = AISLE_WINDOW["spring"] - AISLE_WINDOW["bottom"]
    colored = [stained(f"glass-nave-{i}", glass.symbol_window(AISLE_WINDOW["half"], tall, spring, GLASS_DENSITY, names, 20 + i, ground, field)) for i, (names, ground, field) in enumerate(NAVE_WINDOWS)]
    pale = stained("glass-pale", glass.pale_window(CLERESTORY["half"], CLERESTORY["apex"] - CLERESTORY["bottom"], CLERESTORY["spring"] - CLERESTORY["bottom"], GLASS_DENSITY, 40))
    for side in (-1, 1):
        for i, z in enumerate(BAY_ZS):
            index = i if side > 0 else (i + 2) % len(colored)
            window_glass("aisle-glass", {**AISLE_WINDOW, "center": z}, colored[index], side_wall(side * (WALL_X + 0.26)))
            window_glass("clerestory-glass", {**CLERESTORY, "center": z}, pale, side_wall(side * (COLUMN_X + 0.08)))
    rose_glass(stained("glass-rose", glass.rose_window(1.3, ROSE_DENSITY, 50)))


def rose_glass(material):
    corners = [(-1.3, 3.85), (1.3, 3.85), (1.3, 6.45), (-1.3, 6.45)]
    mesh = bpy.data.meshes.new("rose-glass")
    mesh.from_pydata([place(x, y, BACK_Z - 0.2) for x, y in corners], [], [(0, 1, 2, 3)])
    layer = mesh.uv_layers.new(name="detail")
    for loop in mesh.loops:
        layer.data[loop.index].uv = ((0, 0), (1, 0), (1, 1), (0, 1))[loop.vertex_index]
    link(mesh, "rose-glass", material, smooth=False)["group"] = "glass"
