from pathlib import Path

import bpy
import numpy as np

from tiles import TILES

ART = Path(__file__).parent / "arte"
UV = "detail"

GLOW = {"wax": 0.62, "milk": 0.95, "ruby": 0.5}
SURFACES = {
    "whitewash": ("plaster", 1.9, "#f8f4ec", "box"),
    "plaster_gray": ("plaster", 1.6, "#e3ddd2", "box"),
    "granite": ("granite", 0.9, "#d5cabb", "box"),
    "granite_dark": ("granite", 0.6, "#4a4340", "box"),
    "carpet": ("plaster", 0.5, "#b23a3f", "box"),
    "coffer": ("coffer", 1.1, "#ffffff", "box"),
    "wood_x": ("wood", 0.8, "#7a4a30", "grain_x"),
    "wood_y": ("wood", 0.8, "#6b3f29", "grain_y"),
    "wood_red": ("wood", 0.8, "#743f2c", "grain_y"),
    "wood_dark": ("wood", 0.8, "#54301f", "grain_y"),
    "honey_x": ("wood", 0.8, "#c98a4c", "grain_x"),
    "cushion": ("plaster", 0.3, "#8e3433", "box"),
    "velvet": ("plaster", 0.4, "#a32c34", "box"),
    "curtain": ("plaster", 0.5, "#7a4a86", "box"),
    "linen": ("plaster", 0.5, "#fdfbf6", "box"),
    "lace": ("lace", 0.17, "#ffffff", "box"),
    "gold_paint": ("plaster", 0.6, "#d2a24a", "box"),
    "white": ("blank", 1.0, "#ffffff", "box"),
    "gilt": ("blank", 1.0, "#d9a441", "box"),
    "wax": ("blank", 1.0, "#fbf2dc", "box"),
    "carved": ("blank", 1.0, "#603a27", "box"),
    "robe_blue": ("blank", 1.0, "#b9d3ea", "box"),
    "parchment": ("blank", 1.0, "#f3e8cd", "box"),
    "iron": ("blank", 1.0, "#4b4038", "box"),
    "milk": ("blank", 1.0, "#fff7e2", "box"),
    "ruby": ("blank", 1.0, "#d8382f", "box"),
    "petal": ("blank", 1.0, "#fffaf0", "box"),
    "sunny": ("blank", 1.0, "#f3c23c", "box"),
    "crimson": ("blank", 1.0, "#a63a44", "box"),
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
    worn = n.add("ShaderNodeMath", {0: 1.0, 1: n.add("ShaderNodeAttribute", attribute_name="patina").outputs["Fac"]}, operation="SUBTRACT")
    tone = n.multiply(n.image(images[tile]), srgb(color))
    material = n.finish(n.add("ShaderNodeBsdfDiffuse", {"Color": n.multiply(tone, worn)}))
    material["glow"] = GLOW.get(name, 0.0)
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
