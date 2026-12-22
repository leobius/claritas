import math

import bpy
import numpy as np

from shapes import from_faces

PATINA = "patina"
CREASE = 0.016
CORNERS = np.array([(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)])
EDGES = [(a, b) for a in range(8) for b in range(a + 1, 8) if np.abs(CORNERS[a] - CORNERS[b]).sum() == 1]


def vector(value):
    return np.array(value, dtype=np.float64)


class Clay:
    def __init__(self, low, high, cell):
        self.low, self.cell = vector(low), cell
        axes = [np.arange(a, b + cell, cell) for a, b in zip(low, high)]
        self.x, self.y, self.z = np.meshgrid(*axes, indexing="ij")
        self.d = np.full(self.x.shape, 9.0)

    def add(self, shape, blend=0.02):
        h = np.clip(0.5 + 0.5 * (self.d - shape) / blend, 0, 1)
        self.d = self.d * (1 - h) + shape * h - blend * h * (1 - h)
        return self

    def cut(self, shape, blend=0.012):
        h = np.clip(0.5 - 0.5 * (self.d + shape) / blend, 0, 1)
        self.d = self.d * (1 - h) - shape * h + blend * h * (1 - h)
        return self

    def limb(self, a, b, ra, rb):
        a, b = vector(a), vector(b)
        ab = b - a
        px, py, pz = self.x - a[0], self.y - a[1], self.z - a[2]
        t = np.clip((px * ab[0] + py * ab[1] + pz * ab[2]) / max(1e-9, ab @ ab), 0, 1)
        return np.sqrt((px - ab[0] * t) ** 2 + (py - ab[1] * t) ** 2 + (pz - ab[2] * t) ** 2) - (ra + (rb - ra) * t)

    def oval(self, center, radii):
        px, py, pz = ((axis - c) for axis, c in zip((self.x, self.y, self.z), center))
        rx, ry, rz = radii
        near = np.sqrt((px / rx) ** 2 + (py / ry) ** 2 + (pz / rz) ** 2)
        slope = np.sqrt((px / rx**2) ** 2 + (py / ry**2) ** 2 + (pz / rz**2) ** 2)
        return near * (near - 1) / np.maximum(slope, 1e-6)

    def block(self, center, half, rounding=0.004):
        q = [np.abs(axis - c) - h + rounding for axis, c, h in zip((self.x, self.y, self.z), center, half)]
        outside = np.sqrt(sum(np.maximum(v, 0) ** 2 for v in q))
        return outside + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - rounding

    def robe(self, y0, y1, wide, deep, folds, seed=0.0, center=(0.0, 0.0)):
        t = np.clip((self.y - y0) / (y1 - y0), 0, 1)
        px, pz = self.x - center[0], self.z - center[1]
        angle = np.arctan2(px, pz)
        pleat = np.sin(folds * angle + seed + 1.4 * np.sin(3 * t + seed)) + 0.45 * np.sin((folds * 2 + 1) * angle - 2.2 * t + seed * 2)
        swell = 1 + 0.085 * (1.3 * np.abs(pleat) - 0.7) * (1 - t) ** 0.5
        a = (wide[0] + (wide[1] - wide[0]) * t) * swell
        b = (deep[0] + (deep[1] - deep[0]) * t) * swell
        ring = (np.sqrt((px / a) ** 2 + (pz / b) ** 2) - 1) * np.minimum(a, b)
        return np.maximum(ring, np.maximum(y0 - self.y, self.y - y1))

    def sampled(self, field, points):
        at = (points - self.low) / self.cell
        base = np.clip(np.floor(at).astype(int), 0, np.array(field.shape) - 2)
        part = at - base
        total = np.zeros(len(points))
        for corner in CORNERS:
            weight = np.prod(np.where(corner == 1, part, 1 - part), axis=1)
            total += weight * field[tuple((base + corner).T)]
        return total

    def patina(self, points):
        reach = max(1, round(CREASE / self.cell))
        around = sum(np.roll(self.d, step, axis) for axis in range(3) for step in (-reach, reach)) / 6
        bend = self.sampled((around - self.d) * 6 / (reach * self.cell) ** 2, points)
        return np.clip(-bend / 90, 0, 1) * 0.62 - np.clip((bend - 45) / 160, 0, 1) * 0.55

    def surface(self):
        inside = self.d < 0
        cells = np.array(self.d.shape) - 1
        views = [inside[i : cells[0] + i, j : cells[1] + j, k : cells[2] + k] for i, j, k in CORNERS]
        filled = np.sum(views, axis=0)
        active = (filled > 0) & (filled < 8)
        index = np.full(active.shape, -1)
        index[active] = np.arange(active.sum())
        base = np.argwhere(active)
        total, weight = np.zeros((len(base), 3)), np.zeros(len(base))
        for a, b in EDGES:
            da, db = self.d[tuple((base + CORNERS[a]).T)], self.d[tuple((base + CORNERS[b]).T)]
            crossed = (da < 0) != (db < 0)
            t = np.where(crossed, da / np.where(crossed, da - db, 1), 0)
            total += np.where(crossed[:, None], CORNERS[a] + (CORNERS[b] - CORNERS[a]) * t[:, None], 0)
            weight += crossed
        return self.low + (base + total / weight[:, None]) * self.cell, self.quads(inside, index)

    def quads(self, inside, index):
        faces = []
        for axis in range(3):
            step, u, v = np.eye(3, dtype=int)[[axis, (axis + 1) % 3, (axis + 2) % 3]]
            spots = np.argwhere(np.ones(np.array(inside.shape) - step, dtype=bool))
            spots = spots[(spots[:, (axis + 1) % 3] > 0) & (spots[:, (axis + 2) % 3] > 0)]
            room = np.array(index.shape)
            spots = spots[(spots < room).all(axis=1)]
            here, there = inside[tuple(spots.T)], inside[tuple((spots + step).T)]
            for flag, order in ((here & ~there, (0, 1, 2, 3)), (~here & there, (3, 2, 1, 0))):
                at = spots[flag]
                ring = [index[tuple((at - shift).T)] for shift in (0 * u, u, u + v, v)]
                faces.append(np.stack([ring[i] for i in order], axis=1))
        return np.concatenate(faces)

    def carve(self, name, material, to_world, triangles):
        points, faces = self.surface()
        obj = from_faces(name, [to_world(*p) for p in points], [tuple(int(i) for i in f) for f in faces], material, merge=0)
        obj.data.attributes.new(PATINA, "FLOAT", "POINT").data.foreach_set("value", self.patina(points).astype(np.float32))
        reducer = obj.modifiers.new("menos", "DECIMATE")
        reducer.ratio = min(1.0, triangles / (len(faces) * 2))
        bpy.context.view_layer.update()
        mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        obj.modifiers.clear()
        old, obj.data = obj.data, mesh
        bpy.data.meshes.remove(old)
        mesh.shade_smooth()
        mesh.set_sharp_from_angle(angle=math.radians(64))
        obj["group"] = "detail"
        return obj
