import math

from altar import bouquet, build_altar, chair, gold, lace
from calvary import build_calvary
from carving import father_with_child, standing_on, veiled_woman
from measures import *
from nave import HALF_WALL, coffered_ceiling
from shapes import *

STEP_TREAD = 0.42
FLOOR_FRONT = CHANCEL_Z + 0.2
ARCH_DEPTH = 0.45
SIDE_ALTAR_X = 3.42
ICON = {"x": 2.42, "z": 2.95, "width": 0.46, "height": 0.95}


def steps(m):
    for i in range(3):
        front = CHANCEL_Z - 0.55 + i * 0.35
        back = front + STEP_TREAD if i < 2 else FLOOR_FRONT + 0.012
        box("step", m["granite"], -CHOIR_HALF, CHOIR_HALF, i * 0.12 - (0.1 if i == 0 else 0), (i + 1) * 0.12 - 0.002, front, back, 0.012)
        low, start = i * 0.12, front - 0.012
        box("step-carpet", m["carpet"], -0.78, 0.78, low, low + 0.13, start, start + 0.36 if i < 2 else 2.62, 0.008)
    box("sanctuary-floor", m["granite"], -CHOIR_HALF, CHOIR_HALF, PLATFORM - 0.003, PLATFORM, FLOOR_FRONT, CHOIR_END, 0)
    box("altar-carpet", m["carpet"], -1.5, 1.5, PLATFORM, PLATFORM + 0.008, 2.6, 4.6, 0)


def round_arch(half, spring, segments=22):
    return [(-half * math.cos(math.pi * i / segments), spring + half * math.sin(math.pi * i / segments)) for i in range(segments + 1)]


def triumphal_arch(m):
    outline = [(-WALL_X - 0.3, 0), (-ARCH_HALF, 0), *round_arch(ARCH_HALF, ARCH_SPRING), (ARCH_HALF, 0), (WALL_X + 0.3, 0), (WALL_X + 0.3, NAVE_TOP), (-WALL_X - 0.3, NAVE_TOP)]
    slab("chancel-arch", m["whitewash"], outline, [], ARCH_DEPTH, facing_people(CHANCEL_Z + ARCH_DEPTH / 2))
    band = [(-ARCH_HALF - 0.16, 0), *round_arch(ARCH_HALF + 0.16, ARCH_SPRING), (ARCH_HALF + 0.16, 0), (ARCH_HALF, 0), *round_arch(ARCH_HALF, ARCH_SPRING)[::-1], (-ARCH_HALF, 0)]
    slab("arch-band", m["plaster_gray"], band, [], 0.03, facing_people(CHANCEL_Z - 0.014), 0.004)


def choir_walls(m):
    start = CHANCEL_Z + ARCH_DEPTH
    for side in (-1, 1):
        x = side * (CHOIR_HALF + HALF_WALL)
        slab("choir-wall", m["whitewash"], [(start, 0), (CHOIR_END, 0), (CHOIR_END, NAVE_TOP), (start, NAVE_TOP)], [], WALL_DEPTH, side_wall(x))
        face = side * (CHOIR_HALF - 0.05)
        box("choir-panel", m["wood_dark"], *sorted((side * CHOIR_HALF, face)), PLATFORM, CHOIR_WAINSCOT, CHANCEL_Z + 0.45, CHOIR_END, 0)
        box("choir-cornice", m["wood_dark"], *sorted((side * CHOIR_HALF, side * (CHOIR_HALF - 0.13))), CHOIR_WAINSCOT - 0.04, CHOIR_WAINSCOT + 0.05, CHANCEL_Z + 0.45, CHOIR_END, 0.015)
        for i in range(5):
            z0 = CHANCEL_Z + 0.62 + i * 0.86
            corners = [(face, PLATFORM + 0.2, z0), (face, PLATFORM + 0.2, z0 + 0.66), (face, CHOIR_WAINSCOT - 0.18, z0 + 0.66), (face, CHOIR_WAINSCOT - 0.18, z0)]
            tube("choir-line", m["gold_paint"], corners, 0.01, 0, True)


def east_wall(m):
    outline = [(-CHOIR_HALF, 0), (CHOIR_HALF, 0), (CHOIR_HALF, NAVE_TOP), (-CHOIR_HALF, NAVE_TOP)]
    slab("east-wall", m["whitewash"], outline, [], 0.2, facing_people(CHOIR_END + 0.1))
    top = CHOIR_WAINSCOT
    crest = [(-CHOIR_HALF, PLATFORM), (CHOIR_HALF, PLATFORM), (CHOIR_HALF, top), (1.55, top), (1.2, top + 0.26), (-1.2, top + 0.26), (-1.55, top), (-CHOIR_HALF, top)]
    z = CHOIR_END - 0.04
    slab("east-panel", m["wood_dark"], crest, [], 0.08, facing_people(z), 0.004)
    roll = [(u, v, z - 0.05) for u, v in crest[2:]]
    tube("east-cornice", m["wood_dark"], roll, 0.045, 1)
    for low, high, y1 in ((0.42, 1.12, top + 0.1), (1.62, 2.1, top - 0.16), (2.18, 2.6, top - 0.16)):
        for side in (-1, 1):
            corners = [(side * u, v, z - 0.044) for u, v in ((low, TABERNACLE_BASE + 0.1 if low < 1 else PLATFORM + 0.2), (high, TABERNACLE_BASE + 0.1 if low < 1 else PLATFORM + 0.2), (high, y1), (low, y1))]
            tube("east-line", m["gold_paint"], corners, 0.01, 0, True)


def side_altar(m, side, figure):
    x, back = side * SIDE_ALTAR_X, CHANCEL_Z
    box("side-altar", m["wood_red"], x - 0.6, x + 0.6, 0, 0.92, back - 0.5, back, 0.012)
    box("side-altar-top", m["wood_dark"], x - 0.66, x + 0.66, 0.92, 0.98, back - 0.56, back, 0.014)
    box("side-altar-cloth", m["linen"], x - 0.67, x + 0.67, 0.98, 0.988, back - 0.57, back - 0.1, 0)
    lace(m, "side-lace", x - 0.67, x + 0.67, 0.986, 0.22, facing_people(back - 0.574))
    for level, half, y0, y1 in (("low", 0.66, 0.98, 1.18), ("mid", 0.5, 1.18, 2.3)):
        niche = [] if level == "low" else [lancet(0.24, y0 + 0.08, y0 + 0.74, y0 + 0.98, x, 8)]
        slab(f"retable-{level}", m["wood_red"], [(x - half, y0), (x + half, y0), (x + half, y1), (x - half, y1)], niche, 0.24, facing_people(back - 0.12), 0.008)
    box("retable-shade", m["wood_dark"], x - 0.3, x + 0.3, 1.2, 2.26, back - 0.03, back - 0.01, 0)
    for u in (-0.42, 0.42):
        lathe("retable-column", m["wood_dark"], [(0.055, 0), (0.055, 0.06), (0.034, 0.1), (0.032, 0.92), (0.055, 0.97), (0.055, 1.04)], x + u, 1.18, back - 0.27, 10)
    box("retable-cornice", m["wood_dark"], x - 0.6, x + 0.6, 2.24, 2.34, back - 0.36, back, 0.018)
    gable = [(x - 0.56, 2.34), (x + 0.56, 2.34), (x + 0.3, 2.56), (x, 2.8), (x - 0.3, 2.56)]
    slab("retable-gable", m["wood_red"], gable, [], 0.14, facing_people(back - 0.12), 0.012)
    gold(ball("retable-boss", m["gilt"], x, 2.52, back - 0.2, 0.055, 2, (1, 1, 0.4)))
    gold(tube("retable-line", m["gilt"], [(u, v, back - 0.246) for u, v in lancet(0.27, 1.24, 1.92, 2.19, x, 8)], 0.012, 1))
    figure(m, standing_on(x, 1.26, back - 0.13, 0.82))
    bouquet(m, x + side * 0.44, 0.988, back - 0.34, 30 + side)


def icon(m, picture):
    x, z, width, height = ICON["x"], ICON["z"], ICON["width"], ICON["height"]
    base = PLATFORM + 0.62
    half, shoulder = width / 2, height - width / 2
    outline = [(-half, 0.0), (half, 0.0), *[(half * math.cos(math.pi * i / 14), shoulder + half * math.sin(math.pi * i / 14)) for i in range(15)]]
    mesh = bpy.data.meshes.new("icon")
    mesh.from_pydata([place(x + u, base + v, z) for u, v in outline[::-1]], [], [tuple(range(len(outline)))])
    layer = mesh.uv_layers.new(name="detail")
    uvs = [(0.5 - u / width, v / height) for u, v in outline][::-1]
    for loop in mesh.loops:
        layer.data[loop.index].uv = uvs[loop.vertex_index]
    link(mesh, "icon", picture("maria", "maria.jpg"), smooth=False)
    gold(tube("icon-frame", m["gilt"], [(x + u * 1.08, base - 0.02 + v * 1.03, z - 0.008) for u, v in outline], 0.03, 1, True))
    slab("icon-back", m["wood_dark"], [(x + u * 1.05, base + v * 1.02) for u, v in outline], [], 0.02, facing_people(z + 0.02))
    for foot in (-0.2, 0.2):
        tube("easel-leg", m["wood_dark"], [(x + foot, PLATFORM, z - 0.08), (x + foot * 0.5, base + 0.7, z + 0.05)], 0.016, 1)
    tube("easel-leg", m["wood_dark"], [(x, PLATFORM, z + 0.4), (x, base + 0.6, z + 0.05)], 0.016, 1)
    box("easel-shelf", m["wood_dark"], x - 0.27, x + 0.27, base - 0.07, base - 0.035, z - 0.06, z + 0.03, 0.006)


def build_sanctuary(m, picture):
    steps(m)
    triumphal_arch(m)
    choir_walls(m)
    east_wall(m)
    coffered_ceiling(m, CHOIR_HALF, CHANCEL_Z + 0.4, CHOIR_END, CHOIR_CEILING, (2.6, 4.6, 6.6))
    side_altar(m, 1, lambda palette, to_world: veiled_woman(palette, "carved", to_world))
    side_altar(m, -1, father_with_child)
    build_altar(m)
    chair(m, CHAIR["x"] - 0.02, CHAIR["z"] + 1.1, 0.86)
    build_calvary(m)
    icon(m, picture)
