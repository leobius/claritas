import math
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))

from church import build_church
from shapes import place

VIEWS = {
    "nave": ((0.12, 2.15, -6.1), (0, 1.65, 3.5), 47),
    "altar": ((0.36, 2.1, 0.9), (0, 1.9, 4), 48),
    "teto": ((0.08, 1.75, -2.2), (0, 3.2, 3.8), 54),
    "calvario": ((0.3, 2.4, 2.6), (0, 3.6, 6.7), 50),
    "santos": ((0.2, 3.6, 3.9), (0.1, 4.2, 6.7), 40),
    "sacrario": ((0.2, 2.02, 4.15), (0, 2.0, 6.3), 40),
    "cadeira": ((-0.4, 1.74, 0.7), (-1.8, 1.42, 3.0), 38),
    "ambao": ((0.35, 1.74, 0.9), (1.78, 1.42, 3.0), 38),
    "parede": ((1.6, 1.75, -0.4), (-3.2, 2.7, -3.6), 52),
    "bancos": ((0.75, 1.72, -0.6), (-1.2, 0.72, -2.2), 50),
    "confissao": ((0.1, 1.72, -3.9), (1.5, 1.12, -0.9), 44),
    "entrada": ((1.1, 1.6, 1.2), (-0.3, 2.3, -8.5), 58),
}

args = sys.argv[sys.argv.index("--") + 1 :]
out, names, samples = args[0], args[1].split(","), int(args[2])
scene = build_church("confissao" in names)
scene.cycles.samples = samples
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.cycles.transparent_max_bounces = 12
scene.render.resolution_x, scene.render.resolution_y = 640, 480
scene.view_settings.view_transform = "Standard"
scene.view_settings.exposure = 0.0
camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
scene.collection.objects.link(camera)
scene.camera = camera
camera.data.sensor_fit = "VERTICAL"
camera.data.clip_start = 0.05
for name in names:
    position, target, fov = VIEWS[name]
    camera.location = place(*position)
    camera.rotation_euler = (place(*target) - place(*position)).to_track_quat("-Z", "Y").to_euler()
    camera.data.angle_y = math.radians(fov)
    scene.render.filepath = f"{out}/{name}.png"
    bpy.ops.render.render(write_still=True)
print("triangulos", sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.data.polygons), "objetos", len(bpy.data.objects))
