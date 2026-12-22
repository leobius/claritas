import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))

from confessional import build_confessional
from light import build_light
from materials import palette, picture, stained
from nave import build_nave
from sanctuary import build_sanctuary
from shapes import box_projection, unwrap


def meshes(scene):
    return [obj for obj in scene.objects if obj.type == "MESH"]


def build_church(with_confessional=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    materials = palette()
    build_nave(materials, stained)
    nave = {obj.name for obj in scene.objects}
    build_sanctuary(materials, stained, picture)
    build_light()
    for obj in meshes(scene):
        obj["set"] = "nave" if obj.name in nave else "santuario"
    if with_confessional:
        before = {obj.name for obj in scene.objects}
        build_confessional(materials)
        for obj in meshes(scene):
            if obj.name not in before:
                obj["set"] = "confessionario"
    for obj in [o for o in meshes(scene) if "detail" not in o.data.uv_layers]:
        unwrap(obj, box_projection(obj.data.materials[0].get("projection", "box")))
    return scene
