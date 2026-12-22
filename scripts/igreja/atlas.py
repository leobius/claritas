import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

from shapes import place

LIGHT = "light"
COMPASS = 48
OPEN_DISTANCE = 2.2
OPEN_RAYS = 8
REACHES = (0.8, 0.97)
WIDE_FACE = 0.006
EXTRA_SAMPLES = 30
DENSITY = {
    "wall": 0.7, "west": 0.6, "ceiling": 0.45, "brace": 0.6, "wainscot": 0.75, "door": 0.7, "rose": 0.6, "window": 0.7,
    "nave-floor": 1.4, "carpet": 1.5, "floor-line": 1.0, "step": 2.0, "step-carpet": 2.0, "sanctuary-floor": 1.6, "altar-carpet": 1.8,
    "chancel-arch": 0.9, "arch-band": 1.0, "choir": 0.9, "east-wall": 1.4, "east": 1.4, "cross": 2.0, "console": 1.4, "tabernacle": 2.2, "canopy": 2.0,
    "altar": 2.4, "ambo": 2.2, "chair": 2.0, "rail": 1.7, "side": 1.3, "retable": 1.3, "pulpit": 1.1, "icon": 1.8, "easel": 1.0, "pew": 1.0, "kneeler": 1.1,
}


def density_of(name):
    base = name.split(".")[0].rstrip("-1")
    parts = base.split("-")
    while parts:
        key = "-".join(parts)
        if key in DENSITY:
            return DENSITY[key]
        parts.pop()
    return 1.0


def viewpoints(nave=200, choir=200):
    rng = random.Random(5)
    inside = [(rng.uniform(-2.2, 2.2), rng.uniform(0.7, 2.9), rng.uniform(-7.5, 3.0)) for _ in range(nave)]
    altar = [(rng.uniform(-2.0, 2.0), rng.uniform(1.0, 2.8), rng.uniform(1.0, 5.2)) for _ in range(choir)]
    return [place(*p) for p in inside + altar]


def compass():
    golden = math.pi * (3 - math.sqrt(5))
    heights = [1 - 2 * (i + 0.5) / COMPASS for i in range(COMPASS)]
    return [Vector((math.cos(golden * i) * math.sqrt(1 - h * h), math.sin(golden * i) * math.sqrt(1 - h * h), h)) for i, h in enumerate(heights)]


def outdoors(views, tree):
    rays = compass()
    far = lambda hit: hit[0] is None or hit[3] > OPEN_DISTANCE
    return [view for view in views if sum(far(tree.ray_cast(view, ray)) for ray in rays) >= OPEN_RAYS]


def face_samples(mesh, face, rng):
    center = face.center
    corners = [mesh.vertices[i].co for i in face.vertices]
    middles = [a.lerp(b, 0.5) for a, b in zip(corners, corners[1:] + corners[:1])]
    points = [center, *[center.lerp(point, reach) for reach in REACHES for point in corners + middles]]
    if face.area < WIDE_FACE:
        return points
    weights = [[rng.random() ** 2 + 1e-6 for _ in corners] for _ in range(EXTRA_SAMPLES)]
    return points + [sum((c * (w / sum(row)) for c, w in zip(corners, row)), Vector()) for row in weights]


def visible_side(mesh, face, tree, views, rng):
    for point in face_samples(mesh, face, rng):
        for view in views:
            toward = view - point
            distance = toward.length
            side = 1 if toward.dot(face.normal) > 1e-4 else -1
            start = point + face.normal * (0.0015 * side)
            hit = tree.ray_cast(start, (view - start).normalized(), distance)
            if hit[0] is None:
                return side
    return 0


def scene_tree(objects):
    vertices, polygons = [], []
    for obj in objects:
        base = len(vertices)
        vertices.extend(v.co.copy() for v in obj.data.vertices)
        polygons.extend(tuple(base + i for i in p.vertices) for p in obj.data.polygons)
    return BVHTree.FromPolygons(vertices, polygons)


def orient(objects, tree):
    views, rng = outdoors(viewpoints(), tree), random.Random(11)
    for obj in objects:
        mesh = obj.data
        sides = []
        for face in mesh.polygons:
            side = visible_side(mesh, face, tree, views, rng)
            sides.append(side)
        flips = [i for i, side in enumerate(sides) if side < 0]
        if flips:
            bm = bmesh.new()
            bm.from_mesh(mesh)
            bm.faces.ensure_lookup_table()
            bmesh.ops.reverse_faces(bm, faces=[bm.faces[i] for i in flips])
            bm.to_mesh(mesh)
            bm.free()
        attribute = mesh.attributes.new("seen", "INT", "FACE")
        attribute.data.foreach_set("value", [abs(side) for side in sides])
        weight = mesh.attributes.new("density", "FLOAT", "FACE")
        weight.data.foreach_set("value", [density_of(obj.name)] * len(sides))


def join(objects, name):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    joined = bpy.context.view_layer.objects.active
    joined.name = name
    return joined


def face_values(mesh, name, kind):
    values = np.empty(len(mesh.polygons), dtype=kind)
    mesh.attributes[name].data.foreach_get("value", values)
    return values


def loop_faces(mesh):
    totals = np.empty(len(mesh.polygons), dtype=np.int32)
    mesh.polygons.foreach_get("loop_total", totals)
    return np.repeat(np.arange(len(totals)), totals)


def edit_seen(obj, seen, operations):
    mesh = obj.data
    mesh.polygons.foreach_set("select", seen.astype(bool))
    mesh.update()
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.context.scene.tool_settings.use_uv_select_sync = True
    operations()
    bpy.ops.object.mode_set(mode="OBJECT")


def unwrap_light(obj, size):
    mesh = obj.data
    mesh.uv_layers.active = mesh.uv_layers.new(name=LIGHT)
    seen = face_values(mesh, "seen", np.int32)
    faces = loop_faces(mesh)
    edit_seen(obj, seen, lambda: (bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.0), bpy.ops.uv.average_islands_scale()))
    layer = mesh.uv_layers[LIGHT]
    uv = np.empty(len(mesh.loops) * 2, dtype=np.float32)
    layer.uv.foreach_get("vector", uv)
    uv = uv.reshape(-1, 2) * face_values(mesh, "density", np.float32)[faces][:, None]
    layer.uv.foreach_set("vector", uv.ravel())
    edit_seen(obj, seen, lambda: bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=1.6 / size, shape_method="CONCAVE"))
    layer = mesh.uv_layers[LIGHT]
    layer.uv.foreach_get("vector", uv.ravel())
    out = np.empty(len(mesh.loops) * 2, dtype=np.float32)
    layer.uv.foreach_get("vector", out)
    out = out.reshape(-1, 2)
    out[seen[faces] == 0] = -3.0
    layer.uv.foreach_set("vector", out.ravel())
    return coverage(mesh, out, faces, seen)


def coverage(mesh, uv, faces, seen):
    mesh.calc_loop_triangles()
    loops = np.array([t.loops for t in mesh.loop_triangles if seen[t.polygon_index]])
    a, b, c = uv[loops[:, 0]], uv[loops[:, 1]], uv[loops[:, 2]]
    area = np.abs((b - a)[:, 0] * (c - a)[:, 1] - (b - a)[:, 1] * (c - a)[:, 0]) / 2
    return float(area.sum())
