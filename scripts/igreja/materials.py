from pathlib import Path

import bpy
import numpy as np

from tiles import TILES

ART = Path(__file__).parent / "arte"
UV = "detail"

SURFACES = {
    "stone": ("ashlar", 2.48, "#f0e4cf", "box"),
    "stone_light": ("plaster", 1.6, "#f4ebdc", "box"),
    "stone_warm": ("plaster", 1.6, "#e0cca8", "box"),
    "vault": ("plaster", 1.6, "#f6efe3", "box"),
    "marble": ("marble", 1.5, "#fbf7ef", "box"),
    "marble_dark": ("marble", 1.1, "#dcc7a8", "box"),
    "rose_marble": ("marble", 0.9, "#cf9785", "box"),
    "nave_floor": ("nave", 1.04, "#ffffff", "turned"),
    "sanctuary_floor": ("choir", 0.72, "#ffffff", "turned"),
    "carpet": ("damask", 0.56, "#ab3431", "box"),
    "carpet_edge": ("plaster", 0.8, "#d3a24c", "box"),
    "wood_x": ("wood", 0.8, "#a9764b", "grain_x"),
    "wood_y": ("wood", 0.8, "#9a6a42", "grain_y"),
    "wood_dark": ("wood", 0.8, "#784f31", "grain_y"),
    "cushion": ("damask", 0.3, "#8e3433", "box"),
    "curtain": ("plaster", 0.5, "#7a4a86", "box"),
    "linen": ("plaster", 0.5, "#fdfbf6", "box"),
    "gold_paint": ("plaster", 0.6, "#d2a24a", "box"),
    "stars": ("heaven", 0.5, "#ffffff", "box"),
    "fleur": ("lilies", 0.36, "#ffffff", "box"),
    "white": ("blank", 1.0, "#ffffff", "box"),
    "gilt": ("blank", 1.0, "#d9a441", "box"),
    "wax": ("blank", 1.0, "#fbf2dc", "box"),
    "petal": ("blank", 1.0, "#fffaf0", "box"),
    "pollen": ("blank", 1.0, "#e0a53a", "box"),
    "leaf": ("blank", 1.0, "#5f8b50", "box"),
}


def srgb(value):
    text = value.lstrip("#")
    channels = [int(text[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels) + (1.0,)


def pixels_image(name, rgb):
    h, w, _ = rgb.shape
    image = bpy.data.images.new(name, w, h, float_buffer=False, alpha=False)
    image.colorspace_settings.name = "sRGB"
    data = np.ones((h, w, 4), dtype=np.float32)
    data[..., :3] = np.clip(rgb, 0, 1)
    image.pixels.foreach_set(data.ravel())
    image.pack()
    return image


class Nodes:
    def __init__(self, name):
        self.material = bpy.data.materials.new(name)
        self.material.use_nodes = True
        self.tree = self.material.node_tree
        self.tree.nodes.clear()

    def add(self, kind, inputs=None, **props):
        node = self.tree.nodes.new(kind)
        for key, value in props.items():
            setattr(node, key, value)
        for key, value in (inputs or {}).items():
            self.set(node, key, value)
        return node

    def set(self, node, key, value):
        socket = node.inputs[key]
        if isinstance(value, bpy.types.NodeSocket):
            self.tree.links.new(value, socket)
        elif isinstance(value, bpy.types.Node):
            self.tree.links.new(value.outputs[0], socket)
        else:
            socket.default_value = value

    def multiply(self, a, b):
        node = self.add("ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY")
        for key, value in ((0, 1.0), (6, a), (7, b)):
            self.set(node, key, value)
        return node.outputs[2]

    def image(self, image):
        uv = self.add("ShaderNodeUVMap", uv_map=UV)
        return self.add("ShaderNodeTexImage", {"Vector": uv}, image=image).outputs[0]

    def finish(self, shader):
        self.add("ShaderNodeOutputMaterial", {"Surface": shader})
        return self.material


def surface(name, images):
    tile, size, color, projection = SURFACES[name]
    n = Nodes(name)
    material = n.finish(n.add("ShaderNodeBsdfDiffuse", {"Color": n.multiply(n.image(images[tile]), srgb(color))}))
    material["tile"], material["size"], material["projection"], material["tint"] = tile, size, projection, color
    return material


def picture(name, file):
    n = Nodes(name)
    image = bpy.data.images.load(str(ART / file))
    material = n.finish(n.add("ShaderNodeBsdfDiffuse", {"Color": n.image(image)}))
    material["tile"], material["tint"], material["picture"] = "art", "#ffffff", name
    return material


def stained(name, rgb, strength=1.0):
    n = Nodes(name)
    pixels = np.clip(rgb, 0, 1) ** (1 / 2.2)
    color = n.image(pixels_image(name, pixels))
    glow = n.add("ShaderNodeEmission", {"Color": color, "Strength": strength})
    through = n.add("ShaderNodeBsdfTransparent", {"Color": color})
    shadow = n.add("ShaderNodeLightPath").outputs["Is Shadow Ray"]
    material = n.finish(n.add("ShaderNodeMixShader", {0: shadow, 1: glow, 2: through}))
    material["tile"], material["tint"], material["picture"] = "glass", "#ffffff", name
    return material


def palette():
    images = {name: pixels_image(f"tile-{name}", make()) for name, make in TILES.items()}
    return {name: surface(name, images) for name in SURFACES}
