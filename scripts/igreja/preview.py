import math
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))

from church import build_church
from shapes import place

VIEWS = {
    "genuflexao": ((-1.6, 1.75, -4.2), (0.15, 1.75, 3.2), 52),
    "altar": ((0.4, 2.2, 0.6), (0, 1.7, 4.4), 44),
    "cadeira": ((0.1, 1.75, 0.6), (1.75, 1.35, 3.0), 42),
    "ambao": ((-0.2, 1.7, 0.6), (-1.78, 1.35, 3.0), 42),
    "bancos": ((0.75, 1.72, -0.6), (-1.2, 0.72, -2.2), 50),
    "confissao": ((0.55, 1.55, -2.85), (1.45, 1.0, -0.9), 50),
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
