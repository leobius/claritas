import math

import bpy
from mathutils import Vector

from measures import *
from shapes import place

SUN_FROM = (5.2, 3.55, -1.6)


def area(name, x, y, z, width, depth, power, color, toward=(0, -1, 0)):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE"
    data.size, data.size_y, data.energy, data.color = width, depth, power, color
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = place(x, y, z)
    obj.rotation_euler = place(*toward).to_track_quat("-Z", "Y").to_euler()
    obj.visible_camera = False


def build_light():
    sun = bpy.data.lights.new("sun", "SUN")
    sun.energy, sun.angle, sun.color = 15.0, math.radians(0.4), (1.0, 0.92, 0.78)
    holder = bpy.data.objects.new("sun", sun)
    bpy.context.scene.collection.objects.link(holder)
    holder.rotation_euler = (-place(*SUN_FROM)).to_track_quat("-Z", "Y").to_euler()
    area("nave-fill", 0, 6.1, -4, 6.4, 10, 250, (1.0, 0.965, 0.91))
    area("choir-fill", 0, 5.85, 4.5, 4.4, 3.4, 108, (1.0, 0.95, 0.86))
    area("front-fill", 0, 3.4, 0.2, 3.0, 1.6, 34, (1.0, 0.96, 0.9), (0, -0.35, 1))
    for side in (-1, 1):
        area("calvary-spot", side * 1.1, 5.95, 5.0, 0.35, 0.35, 18, (1.0, 0.93, 0.82), (-side * 0.45, -1.5, 1.75))
    flames = bpy.context.scene.get("flames", [])
    for i in range(0, len(flames), 3):
        point = bpy.data.lights.new("flame", "POINT")
        point.energy, point.color, point.shadow_soft_size = 1.1, (1.0, 0.62, 0.28), 0.03
        lamp = bpy.data.objects.new("flame", point)
        bpy.context.scene.collection.objects.link(lamp)
        lamp.location = Vector(place(flames[i], flames[i + 1] + 0.05, flames[i + 2]))
