import json
import struct

import numpy as np

from materials import srgb

POSITION_REACH = 12.0
DETAIL_REACH = 64.0
STEPS = 32767
LIGHT_STEPS = 65535
SHOULDER = 0.6
HEADROOM = 0.55
GOLD_FLOOR = 0.22


def loops_of(mesh):
    mesh.calc_loop_triangles()
    count = len(mesh.loop_triangles)
    loops, faces = np.empty(count * 3, np.int32), np.empty(count, np.int32)
    mesh.loop_triangles.foreach_get("loops", loops)
    mesh.loop_triangles.foreach_get("polygon_index", faces)
    return loops.reshape(-1, 3), faces


def read(mesh, kind):
    if kind == "position":
        raw, corner = np.empty(len(mesh.vertices) * 3, np.float32), np.empty(len(mesh.loops), np.int32)
        mesh.vertices.foreach_get("co", raw)
        mesh.loops.foreach_get("vertex_index", corner)
        p = raw.reshape(-1, 3)[corner]
        return np.stack([p[:, 0], p[:, 2], -p[:, 1]], axis=1)
    if kind == "normal":
        raw = np.empty(len(mesh.loops) * 3, np.float32)
        mesh.corner_normals.foreach_get("vector", raw)
        n = raw.reshape(-1, 3)
        return np.stack([n[:, 0], n[:, 2], -n[:, 1]], axis=1)
    raw = np.empty(len(mesh.loops) * 2, np.float32)
    mesh.uv_layers[kind].uv.foreach_get("vector", raw)
    return raw.reshape(-1, 2)


def recentered(detail, triangles, islands):
    out = detail.copy()
    corners = detail[triangles]
    shift = np.round(corners.mean(axis=1))
    order = np.argsort(islands, kind="stable")
    starts = np.flatnonzero(np.r_[True, np.diff(islands[order]) != 0])
    for i, start in enumerate(starts):
        members = order[start : starts[i + 1] if i + 1 < len(starts) else len(order)]
        out[triangles[members]] = corners[members] - np.round(shift[members].mean(axis=0))
    return out


def quantized(values, reach, steps, dtype):
    if np.abs(values).max(initial=0) > reach:
        raise ValueError(f"valor fora do alcance: {np.abs(values).max()} > {reach}")
    return np.round(values / reach * steps).astype(dtype)


def pack(streams, triangles):
    rows = np.concatenate([s[triangles.ravel()].astype(np.int32) for s in streams], axis=1)
    unique, inverse = np.unique(rows, axis=0, return_inverse=True)
    index = inverse.reshape(-1, 3)
    keep = (index[:, 0] != index[:, 1]) & (index[:, 1] != index[:, 2]) & (index[:, 0] != index[:, 2])
    first = np.full(len(unique), len(unique) * 4)
    np.minimum.at(first, index[keep].ravel(), np.arange(keep.sum() * 3))
    order = np.argsort(first)
    order = order[: int((first < len(unique) * 4).sum())]
    rank = np.zeros(len(unique), dtype=np.int64)
    rank[order] = np.arange(len(order))
    parts, at = [], 0
    for s in streams:
        width = s.shape[1]
        parts.append(unique[order][:, at : at + width].astype(s.dtype))
        at += width
    return parts, rank[index[keep]]


def color_stream(mesh, triangles_faces, loops, count):
    colors = np.zeros((count, 4), np.uint8)
    slots = np.empty(len(mesh.polygons), np.int32)
    mesh.polygons.foreach_get("material_index", slots)
    tints = np.array([encode_tint(m.get("tint", "#ffffff")) for m in mesh.materials])
    colors[loops.ravel()] = np.repeat(tints[slots[triangles_faces]], 3, axis=0)
    return colors


def encode_tint(value):
    text = value.lstrip("#")
    return [int(text[i : i + 2], 16) for i in (0, 2, 4)] + [255]


class Writer:
    def __init__(self):
        self.groups, self.body = [], bytearray()

    def add(self, name, attributes, triangles, **extra):
        vertices = len(next(iter(attributes.values())))
        entry = {"name": name, "vertices": vertices, "indices": int(triangles.size), "attributes": {}, **extra}
        for key, data in attributes.items():
            entry["attributes"][key] = {"offset": self.append(data), "size": data.shape[1], "type": data.dtype.name}
        wide = vertices > 65535
        entry["index"] = {"offset": self.append(triangles.astype(np.uint32 if wide else np.uint16)), "type": "uint32" if wide else "uint16"}
        self.groups.append(entry)
        print(f"  {name:28s} {vertices:6d} vertices {triangles.shape[0]:6d} triangulos")

    def append(self, data):
        while len(self.body) % 4:
            self.body.append(0)
        offset = len(self.body)
        self.body.extend(np.ascontiguousarray(data).tobytes())
        return offset

    def save(self, path, extra):
        header = json.dumps({"reach": POSITION_REACH, "detailReach": DETAIL_REACH, "groups": self.groups, **extra}, separators=(",", ":")).encode()
        header += b" " * (-len(header) % 4)
        path.write_bytes(struct.pack("<I", len(header)) + header + bytes(self.body))
        print(f"{path.name}: {path.stat().st_size / 1024:.0f} KB")


def softened(light):
    peak = np.maximum(light.max(axis=-1, keepdims=True), 1e-6)
    over = np.maximum(peak - SHOULDER, 0)
    return light * (np.minimum(peak, SHOULDER) + over / (1 + over / HEADROOM)) / peak


def seen_triangles(mesh):
    loops, faces = loops_of(mesh)
    if "seen" not in mesh.attributes:
        return loops, faces
    seen = np.empty(len(mesh.polygons), np.int32)
    mesh.attributes["seen"].data.foreach_get("value", seen)
    keep = seen[faces] > 0
    return loops[keep], faces[keep]


def export_lit(writer, obj, atlas, regions):
    mesh = obj.data
    loops, faces = seen_triangles(mesh)
    slots = np.empty(len(mesh.polygons), np.int32)
    mesh.polygons.foreach_get("material_index", slots)
    pieces = np.empty(len(mesh.polygons), np.int32)
    mesh.attributes["piece"].data.foreach_get("value", pieces)
    position, detail, light = (read(mesh, k) for k in ("position", "detail", "light"))
    colors = color_stream(mesh, faces, loops, len(mesh.loops))
    families = [m.get("family") or m["tile"] for m in mesh.materials]
    for family in dict.fromkeys(families):
        members = np.isin(slots[faces], [i for i, f in enumerate(families) if f == family])
        if not members.any():
            continue
        triangles = loops[members]
        uv = recentered(detail, triangles, pieces[faces[members]]) if family != "art" else placed(mesh, detail, triangles, slots[faces[members]], regions)
        streams = [quantized(position, POSITION_REACH, STEPS, np.int16), quantized(uv, DETAIL_REACH, STEPS, np.int16) if family != "art" else unit(uv), unit(light), colors]
        (p, d, l, c), index = pack(streams, triangles)
        writer.add(f"{atlas}-{family}", {"position": p, "uv": d, "uv1": l, "color": c}, index, light=atlas, map=family)


def unit(uv):
    return np.round(np.clip(uv, 0, 1) * LIGHT_STEPS).astype(np.uint16)


def placed(mesh, uv, triangles, slots, regions):
    out = uv.copy()
    for slot in np.unique(slots):
        x, y, w, h = regions[mesh.materials[slot]["picture"]]
        loops = triangles[slots == slot].ravel()
        out[loops] = np.array((x, y)) + np.clip(uv[loops], 0, 1) * np.array((w, h))
    return out


def export_glass(writer, objects, regions):
    positions, uvs, triangles, base = [], [], [], 0
    for obj in objects:
        mesh = obj.data
        loops, faces = seen_triangles(mesh)
        x, y, w, h = regions[mesh.materials[0]["picture"]]
        positions.append(read(mesh, "position"))
        uvs.append(np.array((x, y)) + np.clip(read(mesh, "detail"), 0, 1) * np.array((w, h)))
        triangles.append(loops + base)
        base += len(mesh.loops)
    streams = [quantized(np.concatenate(positions), POSITION_REACH, STEPS, np.int16), unit(np.concatenate(uvs))]
    (p, d), index = pack(streams, np.concatenate(triangles))
    writer.add("vitrais", {"position": p, "uv": d}, index, map="glass")


def export_vertex_lit(writer, obj, name, scale, with_normals):
    mesh = obj.data
    loops, faces = seen_triangles(mesh)
    baked = np.empty(len(mesh.loops) * 4, np.float32)
    mesh.color_attributes["baked"].data.foreach_get("color", baked)
    light = smooth_corners(mesh, baked.reshape(-1, 4)[:, :3])
    slots = np.empty(len(mesh.polygons), np.int32)
    mesh.polygons.foreach_get("material_index", slots)
    floor = np.full((len(mesh.loops), 1), GOLD_FLOOR if with_normals else 0.0, np.float32)
    tint = np.ones((len(mesh.loops), 3), np.float32)
    if not with_normals:
        glow = np.array([m.get("glow", 0.0) for m in mesh.materials], np.float32)
        floor[loops.ravel(), 0] = np.repeat(glow[slots[faces]], 3)
        tints = np.array([srgb(m.get("tint", "#ffffff"))[:3] for m in mesh.materials])
        tint[loops.ravel()] = np.repeat(tints[slots[faces]], 3, axis=0)
    light = softened(np.maximum(light, floor))
    value = np.clip(light * tint * worn(mesh)[:, None] / scale, 0, 1) ** (1 / 2.2)
    colors = np.concatenate([np.round(value * 255), np.full((len(value), 1), 255)], axis=1).astype(np.uint8)
    streams = [quantized(read(mesh, "position"), POSITION_REACH, STEPS, np.int16), colors]
    names = ["position", "color"]
    if with_normals:
        normal = np.concatenate([np.round(read(mesh, "normal") * 127), np.zeros((len(mesh.loops), 1))], axis=1).astype(np.int8)
        streams.append(normal)
        names.append("normal")
    parts, index = pack(streams, loops)
    writer.add(name, dict(zip(names, parts)), index)


def worn(mesh):
    if "patina" not in mesh.attributes:
        return np.ones(len(mesh.loops), np.float32)
    values, corner = np.empty(len(mesh.vertices), np.float32), np.empty(len(mesh.loops), np.int32)
    mesh.attributes["patina"].data.foreach_get("value", values)
    mesh.loops.foreach_get("vertex_index", corner)
    return 1 - values[corner]


def smooth_corners(mesh, values):
    corner = np.empty(len(mesh.loops), np.int32)
    mesh.loops.foreach_get("vertex_index", corner)
    normal = np.round(read(mesh, "normal") * 6).astype(np.int32) + 8
    key = corner.astype(np.int64) * 4096 + normal[:, 0] * 256 + normal[:, 1] * 16 + normal[:, 2]
    _, inverse, counts = np.unique(key, return_inverse=True, return_counts=True)
    total = np.zeros((len(counts), 3))
    np.add.at(total, inverse, values)
    return (total / counts[:, None])[inverse]
