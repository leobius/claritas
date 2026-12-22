import math

import glass
from carving import aisle_statues, stations
from measures import *
from shapes import *

GLASS_DENSITY = 280
ROSE_DENSITY = 190
WINDOW = {"half": 0.24, "bottom": 3.75, "spring": 5.45, "apex": 5.69}
HALF_WALL = WALL_DEPTH / 2
COFFER = 1.1
PANEL = 0.97
PULPIT = {"x": 3.62, "z": 0.62, "y": 1.35}
LANTERN_TOP = 2.62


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


def floor(m):
    box("nave-floor", m["granite"], -WALL_X, WALL_X, -0.2, 0, BACK_Z, CHANCEL_Z, 0)
    box("carpet", m["carpet"], -0.6, 0.6, 0, 0.012, BACK_Z + 0.5, CHANCEL_Z - 0.6, 0)
    for side in (-1, 1):
        box("floor-line", m["granite_dark"], *sorted((side * 0.63, side * 0.72)), 0, 0.004, BACK_Z, CHANCEL_Z - 0.6, 0)


def wall(m, side):
    x = side * (WALL_X + HALF_WALL)
    holes = [lancet(WINDOW["half"], WINDOW["bottom"], WINDOW["spring"], WINDOW["apex"], z) for z in WINDOW_ZS]
    slab(f"wall{side}", m["whitewash"], [(BACK_Z, 0), (CHANCEL_Z + 0.2, 0), (CHANCEL_Z + 0.2, NAVE_TOP), (BACK_Z, NAVE_TOP)], holes, WALL_DEPTH, side_wall(x))
    for z in WINDOW_ZS:
        sill = sorted((side * (WALL_X - 0.05), side * (WALL_X + 0.12)))
        box("window-sill", m["wood_dark"], *sill, WINDOW["bottom"] - 0.05, WINDOW["bottom"], z - 0.3, z + 0.3, 0.008)


def panel_line(name, material, corners, radius):
    tube(name, material, corners, radius, 0, True)


def wainscot(m, side):
    face = side * (WALL_X - 0.05)
    box("wainscot", m["wood_dark"], *sorted((side * WALL_X, face)), 0, WAINSCOT, BACK_Z, CHANCEL_Z, 0)
    box("wainscot-top", m["wood_dark"], *sorted((side * WALL_X, side * (WALL_X - 0.13))), WAINSCOT - 0.04, WAINSCOT + 0.05, BACK_Z, CHANCEL_Z, 0.015)
    box("wainscot-foot", m["wood_dark"], *sorted((side * WALL_X, side * (WALL_X - 0.09))), 0, 0.16, BACK_Z, CHANCEL_Z, 0.01)
    count = int((CHANCEL_Z - BACK_Z) / PANEL)
    for i in range(count):
        z0 = BACK_Z + 0.12 + i * (CHANCEL_Z - BACK_Z - 0.12) / count
        z1 = z0 + PANEL - 0.14
        for y0, y1 in ((0.26, 0.86), (0.96, WAINSCOT - 0.14)):
            corners = [(face, y0, z0), (face, y0, z1), (face, y1, z1), (face, y1, z0)]
            panel_line("wainscot-line", m["gold_paint"], corners, 0.009)


def coffered_ceiling(m, x_half, z0, z1, y, beams):
    unwrap(box("ceiling", m["coffer"], -x_half, x_half, y, y + 0.08, z0, z1, 0), lambda p, c, n: (p.x + COFFER * 40, p.z - beams[0] + COFFER * 40))
    lines = [x for x in (COFFER * i for i in range(-4, 5)) if abs(x) < x_half - 0.05]
    for x in lines:
        box("ceiling-joist", m["wood_dark"], x - 0.06, x + 0.06, y - 0.13, y + 0.02, z0, z1, 0.01)
    for z in beams:
        box("ceiling-beam", m["wood_dark"], -x_half, x_half, y - 0.3, y + 0.02, z - 0.12, z + 0.12, 0.016)
    middles = [a + (b - a) / 2 for a, b in zip(beams, beams[1:])]
    for z in middles:
        box("ceiling-rail", m["wood_dark"], -x_half, x_half, y - 0.09, y + 0.02, z - 0.05, z + 0.05, 0.008)


def braces(m):
    for side in (-1, 1):
        for z in BEAM_ZS:
            curve = [(0.0, CEILING - 1.05), (0.06, CEILING - 0.98), (0.2, CEILING - 0.62), (0.44, CEILING - 0.42), (0.86, CEILING - 0.3)]
            back = [(0.86, CEILING - 0.18), (0.4, CEILING - 0.28), (0.12, CEILING - 0.5), (0.0, CEILING - 0.72)]
            slab("brace", m["wood_dark"], [(side * (WALL_X - u), v) for u, v in curve + back], [], 0.15, facing_people(z), 0.01)
            box("brace-foot", m["wood_dark"], *sorted((side * WALL_X, side * (WALL_X - 0.12))), CEILING - 1.16, CEILING - 0.3, z - 0.09, z + 0.09, 0.012)


def west_wall(m):
    outline = [(-WALL_X - 0.3, 0), (WALL_X + 0.3, 0), (WALL_X + 0.3, NAVE_TOP), (-WALL_X - 0.3, NAVE_TOP)]
    rose = [(1.05 * math.cos(math.tau * i / 40), 4.75 + 1.05 * math.sin(math.tau * i / 40)) for i in range(40)]
    slab("west", m["whitewash"], outline, [rose], 0.3, facing_people(BACK_Z - 0.15))
    tube("rose-frame", m["wood_dark"], [(1.09 * x / 1.05, 4.75 + (y - 4.75) * 1.09 / 1.05, BACK_Z) for x, y in rose], 0.045, 1, True)
    door = lancet(0.95, 0, 2.0, 2.95)
    slab("door", m["wood_y"], door, [], 0.08, facing_people(BACK_Z + 0.04))
    tube("door-frame", m["wood_dark"], [(x * 1.08, y * 1.02, BACK_Z + 0.05) for x, y in door], 0.08, 1)
    box("door-gap", m["wood_dark"], -0.012, 0.012, 0, 2.9, BACK_Z + 0.07, BACK_Z + 0.085, 0)
    for side in (-1, 1):
        box("west-wainscot", m["wood_dark"], *sorted((side * 1.1, side * WALL_X)), 0, WAINSCOT, BACK_Z, BACK_Z + 0.05, 0)


def pew(m, side, z):
    x0, x1 = sorted((side * PEW_INNER, side * PEW_OUTER))
    box("pew-seat", m["honey_x"], x0, x1, 0.41, 0.45, z - 0.2, z + 0.21, 0.012)
    lean = [(x, y, z - 0.22 - 0.06 * (y - 0.45) / 0.5) for y in (0.56, 0.93) for x in (x0, x1)]
    back = [*lean, *[(x, y, zz - 0.035) for x, y, zz in lean]]
    from_faces("pew-back", back, [(0, 2, 3, 1), (4, 5, 7, 6), (2, 6, 7, 3), (0, 1, 5, 4)], m["honey_x"], False)
    box("pew-rail", m["honey_x"], x0, x1, 0.92, 0.965, z - 0.345, z - 0.235, 0.014)
    box("kneeler", m["honey_x"], x0 + 0.02, x1 - 0.02, 0.05, 0.12, z + 0.43, z + 0.57, 0.01)
    box("kneeler-pad", m["cushion"], x0 + 0.04, x1 - 0.04, 0.12, 0.16, z + 0.435, z + 0.565, 0.015)
    for x in (side * PEW_INNER, side * PEW_OUTER):
        pew_end(m, x, z)
    middle = side * (PEW_INNER + PEW_OUTER) / 2
    box("pew-leg", m["wood_red"], middle - 0.03, middle + 0.03, 0, 0.41, z - 0.18, z + 0.18, 0.006)


def pew_end(m, x, z):
    half = 0.04
    box("pew-end", m["wood_red"], x - half, x + half, 0, 0.56, z - 0.34, z + 0.24, 0.012)
    box("pew-end-post", m["wood_red"], x - half - 0.006, x + half + 0.006, 0, 1.02, z - 0.37, z - 0.21, 0.012)
    box("pew-end-cap", m["wood_dark"], x - half - 0.022, x + half + 0.022, 1.02, 1.07, z - 0.39, z - 0.19, 0.016)
    box("pew-end-arm", m["wood_dark"], x - half - 0.012, x + half + 0.012, 0.56, 0.6, z - 0.22, z + 0.27, 0.014)
    for face in (x - half - 0.002, x + half + 0.002):
        corners = [(face, 0.1, z - 0.18), (face, 0.1, z + 0.18), (face, 0.48, z + 0.18), (face, 0.48, z - 0.18)]
        tube("pew-end-line", m["wood_dark"], corners, 0.008, 0, True)


def pulpit(m):
    x, z, y = PULPIT["x"], PULPIT["z"], PULPIT["y"]
    foot = [(0.3, 0), (0.3, 0.08), (0.13, 0.16), (0.1, 0.5), (0.12, 0.8), (0.24, y - 0.16), (0.46, y - 0.04), (0.5, y)]
    lathe("pulpit-foot", m["wood_dark"], foot, x, 0, z, 8, False)
    lathe("pulpit", m["wood_red"], [(0.46, y), (0.46, y + 0.86)], x, 0, z, 8, False)
    lathe("pulpit-rail", m["wood_dark"], [(0.46, 0.8), (0.52, 0.84), (0.53, 0.9), (0.47, 0.92), (0.4, 0.92)], x, y, z, 8, False)
    for i in range(8):
        a, b = (math.tau * k / 8 for k in (i, i + 1))
        middle, reach = (a + b) / 2, 0.46 * math.cos(math.pi / 8) + 0.004
        across = (-math.sin(middle), math.cos(middle))
        arch = [(x + reach * math.cos(middle) + across[0] * u, v, z + reach * math.sin(middle) + across[1] * u) for u, v in lancet(0.11, y + 0.12, y + 0.56, y + 0.67)]
        tube("pulpit-arch", m["gold_paint"], arch, 0.01, 0)
    top = y + 2.0
    lathe("pulpit-canopy", m["wood_dark"], [(0.001, 0.0), (0.56, 0.0), (0.6, 0.05), (0.6, 0.14), (0.5, 0.2), (0.3, 0.42), (0.12, 0.58), (0.05, 0.66), (0.001, 0.86)], x, top, z, 8, False)
    box("pulpit-back", m["wood_dark"], x + 0.4, WALL_X, y, top + 0.05, z - 0.3, z + 0.3, 0.01)


def lantern(m, side):
    x, z = side * LANTERN["x"], LANTERN["z"]
    pole = lathe("lantern-pole", m["gilt"], [(0.036, 0.0), (0.036, LANTERN_TOP), (0.03, LANTERN_TOP + 0.02), (0.001, LANTERN_TOP + 0.03)], x, 0, z, 10)
    reach = [(x + side * d, LANTERN_TOP - 0.1 + h, z) for d, h in ((0, 0), (0.12, 0.05), (0.24, 0.04), (0.3, -0.03), (0.3, -0.09))]
    pole["group"] = "gold"
    dark = [tube("lantern-arm", m["iron"], reach, 0.013, 1)]
    cx, top = x + side * 0.3, LANTERN_TOP - 0.19
    dark.append(lathe("lantern-roof", m["iron"], [(0.13, -0.07), (0.12, -0.04), (0.05, 0.02), (0.02, 0.035)], cx, top, z, 6, False))
    dark.append(lathe("lantern-base", m["iron"], [(0.001, -0.34), (0.05, -0.33), (0.075, -0.31), (0.075, -0.29)], cx, top, z, 6, False))
    for i in range(6):
        a = math.tau * i / 6
        dark.append(tube("lantern-rib", m["iron"], [(cx + 0.075 * math.cos(a), top - 0.3, z + 0.075 * math.sin(a)), (cx + 0.115 * math.cos(a), top - 0.07, z + 0.115 * math.sin(a))], 0.006, 0))
    dark.append(lathe("lantern-light", m["milk"], [(0.068, -0.3), (0.106, -0.07)], cx, top, z, 6, False))
    for piece in dark:
        piece["group"] = "detail"


def nave_glass(stained):
    height, spring = WINDOW["apex"] - WINDOW["bottom"], WINDOW["spring"] - WINDOW["bottom"]
    pale = stained("glass-pale", glass.pale_window(WINDOW["half"], height, spring, GLASS_DENSITY, 40))
    for side in (-1, 1):
        for z in WINDOW_ZS:
            window_glass("nave-glass", {**WINDOW, "center": z}, pale, side_wall(side * (WALL_X + 0.27)))
    rose_glass(stained("glass-rose", glass.rose_window(1.05, ROSE_DENSITY, 50)))


def rose_glass(material):
    corners = [(-1.05, 3.7), (1.05, 3.7), (1.05, 5.8), (-1.05, 5.8)]
    mesh = bpy.data.meshes.new("rose-glass")
    mesh.from_pydata([place(x, y, BACK_Z - 0.2) for x, y in corners], [], [(0, 1, 2, 3)])
    layer = mesh.uv_layers.new(name="detail")
    for loop in mesh.loops:
        layer.data[loop.index].uv = ((0, 0), (1, 0), (1, 1), (0, 1))[loop.vertex_index]
    link(mesh, "rose-glass", material, smooth=False)["group"] = "glass"


def build_nave(m, stained):
    floor(m)
    for side in (-1, 1):
        wall(m, side)
        wainscot(m, side)
        lantern(m, side)
        for z in PEW_ZS:
            pew(m, side, z)
    coffered_ceiling(m, WALL_X, BACK_Z, CHANCEL_Z, CEILING, BEAM_ZS)
    braces(m)
    west_wall(m)
    pulpit(m)
    aisle_statues(m)
    stations(m)
    nave_glass(stained)
