import math

import bmesh
import bpy
from mathutils import Vector

SMOOTH_ANGLE = math.radians(38)


def place(x, y, z):
    return Vector((x, -z, y))


def pointed_arch(half, spring, apex, segments=10, center=0.0):
    rise = apex - spring
    radius = (half * half + rise * rise) / (2 * half)
    offset = radius - half
    left = []
    for i in range(segments + 1):
        d = half * (1 - i / segments)
        left.append((center - d, spring + math.sqrt(max(0.0, radius**2 - (d + offset) ** 2))))
    right = [(2 * center - x, y) for x, y in reversed(left[:-1])]
    return left + right


def arch_height(distance, half, rise):
    radius = (half * half + rise * rise) / (2 * half)
    offset = radius - half
    return math.sqrt(max(0.0, radius**2 - (min(abs(distance), half) + offset) ** 2))


def arch_distance(height, half, rise):
    radius = (half * half + rise * rise) / (2 * half)
    offset = radius - half
    return max(0.0, math.sqrt(max(0.0, radius**2 - height * height)) - offset)


def lancet(half, bottom, spring, apex, center=0.0, segments=8):
    return [(center - half, bottom), *pointed_arch(half, spring, apex, segments, center), (center + half, bottom)]


def link(mesh, name, material, smooth=True):
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    if material is not None:
        obj.data.materials.append(material)
    if smooth:
        mesh.shade_smooth()
        mesh.set_sharp_from_angle(angle=SMOOTH_ANGLE)
    return obj


def from_faces(name, points, faces, material, smooth=True, merge=1e-5):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([place(*p) for p in points], [], faces)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=merge)
    bm.to_mesh(mesh)
    bm.free()
    return link(mesh, name, material, smooth)


def grid(name, rows, material, smooth=True, flip=False):
    points = [p for row in rows for p in row]
    width = len(rows[0])
    faces = []
    for r in range(len(rows) - 1):
        for c in range(width - 1):
            a, b = r * width + c, r * width + c + 1
            quad = (a, b, b + width, a + width)
            faces.append(quad[::-1] if flip else quad)
    return from_faces(name, points, faces, material, smooth)


def box(name, material, x0, x1, y0, y1, z0, z1, bevel=0.012, segments=1):
    bm = bmesh.new()
    corners = [bm.verts.new(place(x, y, z)) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    for face in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        bm.faces.new([corners[i] for i in face])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=segments, affect="EDGES", profile=0.6)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    return link(mesh, name, material)


def subdivided(obj, cuts):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    long = [e for e in bm.edges if e.calc_length() > 0.2]
    bmesh.ops.subdivide_edges(bm, edges=long, cuts=cuts, use_grid_fill=True)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def unwrap(obj, project):
    mesh = obj.data
    layer = mesh.uv_layers.new(name="detail")
    size = mesh.materials[0].get("size", 1.0)
    for face in mesh.polygons:
        center, normal = three(face.center), three(face.normal)
        for index in face.loop_indices:
            u, v = project(three(mesh.vertices[mesh.loops[index].vertex_index].co), center, normal)
            layer.data[index].uv = (u / size, v / size)
    return obj


def three(v):
    return Vector((v.x, v.z, -v.y))


def around(x, z, radius):
    def project(p, center, _):
        middle = math.atan2(center.z - z, center.x - x)
        angle = math.atan2(p.z - z, p.x - x)
        turn = (angle - middle + math.pi) % math.tau - math.pi
        return (middle + turn) * radius, p.y

    return project


def box_projection(kind):
    def project(p, _, n):
        a = (abs(n.x), abs(n.y), abs(n.z))
        if kind == "turned" and a[1] > 0.7:
            return (p.x + p.z) * 0.70710678, (p.z - p.x) * 0.70710678
        if kind == "grain_x" and a[0] < 0.7:
            return (p.z if a[1] > 0.7 else p.y), p.x
        if a[1] > 0.7:
            return p.x, p.z
        flat = math.hypot(n.x, n.z) or 1.0
        return (p.x * n.z - p.z * n.x) / flat, p.y

    return project


def lathe(name, material, profile, x, y, z, segments=16, smooth=True):
    rows = []
    for radius, height in profile:
        ring = [math.tau * i / segments for i in range(segments + 1)]
        rows.append([(x + radius * math.cos(a), y + height, z + radius * math.sin(a)) for a in ring])
    return unwrap(grid(name, rows, material, smooth), around(x, z, max(r for r, _ in profile)))


def slab(name, material, outline, holes, thickness, to_world, bevel=0.0):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "2D"
    curve.fill_mode = "BOTH"
    curve.extrude = thickness / 2
    curve.bevel_depth = bevel
    curve.bevel_resolution = 0
    for ring in (outline, *holes):
        spline = curve.splines.new("POLY")
        spline.points.add(len(ring) - 1)
        for point, (u, v) in zip(spline.points, ring):
            point.co = (u, v, 0, 1)
        spline.use_cyclic_u = True
    holder = bpy.data.objects.new(name, curve)
    mesh = bpy.data.meshes.new_from_object(holder)
    bpy.data.objects.remove(holder)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    for vert in bm.verts:
        vert.co = place(*to_world(*vert.co))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.clear()
    return link(mesh, name, material)


def tube(name, material, points, radius, resolution=2, cyclic=False):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = resolution
    curve.use_fill_caps = True
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for point, p in zip(spline.points, points):
        point.co = (*place(*p), 1)
    spline.use_cyclic_u = cyclic
    holder = bpy.data.objects.new(name, curve)
    mesh = bpy.data.meshes.new_from_object(holder)
    bpy.data.objects.remove(holder)
    mesh.materials.clear()
    return link(mesh, name, material)


def ball(name, material, x, y, z, radius, subdivisions=2, stretch=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdivisions, radius=radius)
    for vert in bm.verts:
        vert.co = Vector((vert.co.x * stretch[0], vert.co.y * stretch[2], vert.co.z * stretch[1])) + place(x, y, z)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    return link(mesh, name, material)


def facing_people(z):
    return lambda u, v, w: (u, v, z + w)


def side_wall(x):
    return lambda u, v, w: (x + w, v, u)
