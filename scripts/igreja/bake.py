import sys
import time
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))

from atlas import join, orient, scene_tree, unwrap_light
from church import build_church, meshes
from export import Writer, export_glass, export_lit, export_vertex_lit, softened
from materials import ART, pixels_image
from measures import LAMP
from tiles import TILES

LIGHT_SCALE = 1.25
GAMMA = 2.2
SETS = {"nave": 2048, "santuario": 2048, "confessionario": 1024}
ART_SIZE = (1536, 1024)
GLASS_SIZE = (2048, 2048)
args = sys.argv[sys.argv.index("--") + 1 :]
OUT, SAMPLES, SHRINK = Path(args[0]), int(args[1]), float(args[2]) if len(args) > 2 else 1.0
started = time.time()


def log(text):
    print(f"[{time.time() - started:6.0f}s] {text}", flush=True)


def save_webp(name, rgb, quality):
    image = pixels_image(name, rgb)
    image.file_format = "WEBP"
    image.save(filepath=str(OUT / f"{name}.webp"), quality=quality)
    bpy.data.images.remove(image)
    log(f"{name}.webp {(OUT / f'{name}.webp').stat().st_size / 1024:.0f} KB")


def image_pixels(image):
    w, h = image.size
    data = np.empty(w * h * 4, np.float32)
    image.pixels.foreach_get(data)
    return data.reshape(h, w, 4)


def resized(rgb, width, height):
    image = pixels_image("resize", rgb)
    image.scale(width, height)
    out = image_pixels(image)[..., :3].copy()
    bpy.data.images.remove(image)
    return out


def shelf_atlas(name, pictures, size, quality):
    width, height = size
    canvas, regions = np.zeros((height, width, 3)), {}
    x = y = row = 0
    for key, rgb in sorted(pictures.items(), key=lambda item: -item[1].shape[0]):
        h, w, _ = rgb.shape
        if x + w > width:
            x, y, row = 0, y + row, 0
        if y + h > height:
            raise ValueError(f"{name}: não coube {key}")
        canvas[y : y + h, x : x + w] = rgb
        regions[key] = ((x + 0.5) / width, (y + 0.5) / height, (w - 1) / width, (h - 1) / height)
        x, row = x + w, max(row, h)
    save_webp(name, canvas, quality)
    return regions


def art_pictures():
    heights = {"maria": 560, "cristo": 1000, "joao": 560, "cruz": 900}
    pictures = {}
    for key, height in heights.items():
        source = image_pixels(bpy.data.images.load(str(ART / f"{key}.jpg")))[..., :3]
        width = round(source.shape[1] * height / source.shape[0])
        pictures[key] = resized(source, min(width, 660), height)
    return pictures


def glass_pictures():
    names = {o.data.materials[0]["picture"] for o in meshes(bpy.context.scene) if o.get("group") == "glass"}
    return {name: image_pixels(bpy.data.images[name])[..., :3] for name in names}


def bake_target(obj, image):
    for material in obj.data.materials:
        tree = material.node_tree
        node = tree.nodes.get("alvo") or tree.nodes.new("ShaderNodeTexImage")
        node.name, node.image = "alvo", image
        tree.nodes.active = node


def bake(obj, **options):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, use_clear=True, **options)


def denoised(image):
    scene = bpy.context.scene
    w, h = image.size
    scene.use_nodes = True
    tree = scene.node_tree
    tree.nodes.clear()
    source, clean, out = (tree.nodes.new(k) for k in ("CompositorNodeImage", "CompositorNodeDenoise", "CompositorNodeComposite"))
    source.image = image
    clean.use_hdr = True
    tree.links.new(source.outputs[0], clean.inputs[0])
    tree.links.new(clean.outputs[0], out.inputs[0])
    scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = w, h, 100
    scene.render.image_settings.file_format = "OPEN_EXR"
    scene.render.image_settings.color_depth = "32"
    scene.render.filepath = str(OUT / f"{image.name}.exr")
    bpy.ops.render.render(write_still=True)
    loaded = bpy.data.images.load(scene.render.filepath)
    loaded.colorspace_settings.name = "Non-Color"
    result = image_pixels(loaded)[..., :3].copy()
    bpy.data.images.remove(loaded)
    scene.use_nodes = False
    if result.shape[:2] != (h, w):
        raise ValueError(f"redução de ruído devolveu {result.shape}")
    return result


def bake_set(obj, name, size):
    image = bpy.data.images.new(f"luz-{name}", size, size, float_buffer=True, alpha=False)
    image.colorspace_settings.name = "Non-Color"
    bake_target(obj, image)
    obj.data.uv_layers.active = obj.data.uv_layers["light"]
    bake(obj, margin=6, margin_type="EXTEND", uv_layer="light")
    raw = image_pixels(image)[..., :3].copy()
    log(f"{name} assada: média {raw.mean():.3f}, máximo {raw.max():.1f}")
    np.save(OUT / f"luz-{name}.npy", raw.astype(np.float16))
    clean = denoised(image)
    save_webp(f"luz-{name}", np.clip(softened(np.maximum(clean, 0)) / LIGHT_SCALE, 0, 1) ** (1 / GAMMA), 88)


def bake_vertices(obj):
    obj.data.color_attributes.active_color = obj.data.color_attributes.new("baked", "FLOAT_COLOR", "CORNER")
    bake(obj, target="VERTEX_COLORS")


def prepare():
    scene = build_church(with_confessional=True)
    everything = meshes(scene)
    church = [o for o in everything if o["set"] != "confessionario"]
    log(f"{len(everything)} peças; conferindo o que se vê")
    orient(church, scene_tree(church))
    orient([o for o in everything if o["set"] == "confessionario"], scene_tree(everything))
    for i, obj in enumerate(everything):
        obj.data.attributes.new("piece", "INT", "FACE").data.foreach_set("value", [i] * len(obj.data.polygons))
    for material in bpy.data.materials:
        if material.name == "white":
            material["family"] = "tint"
    glass = [o for o in everything if o.get("group") == "glass"]
    pictures = glass_pictures()
    bins = {name: [] for name in ("gold", "detail", *SETS)}
    for obj in everything:
        group = obj.get("group")
        if group != "glass":
            bins[group if group in bins else obj["set"]].append(obj)
    return scene, glass, pictures, {name: join(objects, name) for name, objects in bins.items()}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    scene, glass, pictures, joined = prepare()
    scene.cycles.samples = SAMPLES
    scene.cycles.max_bounces = 7
    scene.cycles.transparent_max_bounces = 12
    scene.cycles.sample_clamp_indirect = 6
    scene.render.use_persistent_data = True
    for name, size in SETS.items():
        used = unwrap_light(joined[name], size)
        log(f"{name}: {len(joined[name].data.polygons)} faces, atlas {used:.0%}")
    joined["confessionario"].hide_render = True
    scene.objects["booth-fill"].hide_render = True
    for name in ("nave", "santuario"):
        bake_set(joined[name], name, int(SETS[name] * SHRINK))
    for name in ("gold", "detail"):
        bake_vertices(joined[name])
    joined["confessionario"].hide_render = False
    scene.objects["booth-fill"].hide_render = False
    bake_set(joined["confessionario"], "confessionario", int(SETS["confessionario"] * SHRINK))
    for name, make in TILES.items():
        if name != "blank":
            save_webp(f"piso-{name}" if name in ("nave", "choir") else f"tecido-{name}", make(), 84)
    art = shelf_atlas("arte", art_pictures(), ART_SIZE, 86)
    windows = shelf_atlas("vitrais", pictures, GLASS_SIZE, 86)
    writer = Writer()
    for name in SETS:
        export_lit(writer, joined[name], name, art)
    export_glass(writer, glass, windows)
    export_vertex_lit(writer, joined["gold"], "ouro", LIGHT_SCALE, True)
    export_vertex_lit(writer, joined["detail"], "detalhes", LIGHT_SCALE, False)
    flames = [round(v, 4) for v in scene["flames"]]
    writer.save(OUT / "igreja.bin", {"lightScale": LIGHT_SCALE, "flames": flames, "lamp": LAMP})
    log("pronto")


main()
