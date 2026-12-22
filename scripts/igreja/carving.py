import random

import numpy as np

from clay import Clay
from measures import *
from shapes import *

STATUE_CELL = 0.0115
FINE_CELL = 0.0088
WITNESS_FACES = 3400
APOSTLES = ("chaves", "espada", "livro", "cajado", "calice", "aspa", "livro", "lanca", "cruz", "serra")
STATUE_FACES = 1500
CHRIST_FACES = 5200
STATION_FACES = 620


def standing_on(x, y, z, size):
    return lambda u, v, w: (x + u * size, y + v * size, z + w * size)


def on_wall(side, y, z, size):
    x = side * (WALL_X - 0.17 * size)
    return lambda u, v, w: (x + side * w * size, y + v * size, z + u * size)


def head(clay, x, y, z, tilt=0.0, beard=True, hair=0.068, locks=True):
    fx = x + tilt * 0.6
    clay.add(clay.limb((x, y - 0.12, z + 0.012), (x + tilt * 0.3, y - 0.03, z), 0.036, 0.031), 0.016)
    clay.add(clay.oval((fx, y + 0.02, z + 0.024), (hair, 0.082, hair)), 0.01)
    if locks:
        for side in (-1, 1):
            clay.add(clay.limb((fx + side * 0.05, y + 0.04, z + 0.004), (fx + side * 0.055, y - 0.1, z + 0.006), 0.024, 0.017), 0.012)
    clay.add(clay.oval((fx, y - 0.006, z - 0.022), (0.047, 0.07, 0.054)), 0.004)
    for side in (-1, 1):
        clay.cut(clay.oval((fx + side * 0.021, y + 0.006, z - 0.078), (0.016, 0.011, 0.015)), 0.005)
        clay.add(clay.limb((fx + side * 0.034, y + 0.023, z - 0.062), (fx + side * 0.009, y + 0.025, z - 0.075), 0.006, 0.006), 0.004)
    clay.add(clay.limb((fx, y + 0.014, z - 0.074), (fx, y - 0.016, z - 0.09), 0.006, 0.0105), 0.004)
    if beard:
        clay.add(clay.limb((fx, y - 0.05, z - 0.045), (fx, y - 0.112, z - 0.052), 0.036, 0.013), 0.008)
        clay.cut(clay.oval((fx, y - 0.04, z - 0.084), (0.017, 0.005, 0.01)), 0.004)
    else:
        clay.add(clay.oval((fx, y - 0.052, z - 0.044), (0.02, 0.017, 0.022)), 0.008)
        clay.cut(clay.oval((fx, y - 0.036, z - 0.078), (0.014, 0.004, 0.008)), 0.004)


def arm(clay, side, elbow, hand, sleeve=0.052):
    shoulder = (side * 0.125, 0.79, 0.01)
    clay.add(clay.limb(shoulder, elbow, 0.055, 0.05), 0.03)
    clay.add(clay.limb(elbow, tuple(e + (h - e) * 0.78 for e, h in zip(elbow, hand)), 0.046, sleeve), 0.02)
    clay.add(clay.oval(hand, (0.024, 0.03, 0.024)), 0.01)


def mantle(clay, side, seed):
    across = side * clay.x * 0.86 + (clay.y - 0.6) * 0.62
    band = clay.robe(0.2, 0.84, (0.178, 0.15), (0.142, 0.104), 5, seed + 2)
    ripple = 0.024 * np.abs(np.sin(21 * across + seed + 4 * clay.y)) - 0.012
    clay.add(np.maximum(band + ripple, across - 0.13), 0.006)
    clay.add(clay.limb((side * -0.12, 0.83, 0.0), (side * 0.15, 0.5, -0.1), 0.034, 0.05), 0.03)


def emblem(clay, kind, hand):
    x, y, z = hand
    if kind == "livro":
        clay.add(clay.block((x, y + 0.05, z - 0.01), (0.055, 0.075, 0.018)), 0.004)
    elif kind == "chaves":
        clay.add(clay.limb((x, y - 0.06, z - 0.02), (x, y + 0.13, z - 0.02), 0.011, 0.011), 0.004)
        clay.add(clay.block((x + 0.028, y + 0.11, z - 0.02), (0.026, 0.022, 0.009)), 0.004)
        clay.add(clay.oval((x, y - 0.08, z - 0.02), (0.03, 0.03, 0.012)), 0.004)
    elif kind == "calice":
        clay.add(clay.limb((x, y - 0.02, z - 0.02), (x, y + 0.05, z - 0.02), 0.012, 0.014), 0.006)
        clay.add(clay.oval((x, y + 0.085, z - 0.02), (0.04, 0.042, 0.04)), 0.006)
    elif kind == "aspa":
        for lean in (-1, 1):
            clay.add(clay.limb((x - lean * 0.17, 0.2, z - 0.01), (x + lean * 0.17, 0.86, z - 0.01), 0.019, 0.019), 0.006)
    elif kind == "espada":
        clay.add(clay.limb((x, 0.08, z - 0.03), (x, y + 0.02, z - 0.02), 0.011, 0.018), 0.006)
        clay.add(clay.block((x, y + 0.03, z - 0.02), (0.06, 0.012, 0.014)), 0.006)
    else:
        top = {"cajado": 0.98, "lanca": 1.05, "cruz": 1.0, "serra": 0.82}[kind]
        clay.add(clay.limb((x, 0.05, z - 0.015), (x, top, z - 0.015), 0.013, 0.012), 0.006)
        if kind == "cruz":
            clay.add(clay.block((x, top - 0.09, z - 0.015), (0.075, 0.013, 0.013)), 0.004)
        if kind == "cajado":
            clay.add(clay.oval((x, top, z - 0.015), (0.034, 0.034, 0.02)), 0.006)


def robed(seed, cell=STATUE_CELL):
    clay = Clay((-0.27, -0.01, -0.24), (0.27, 1.09, 0.2), cell)
    clay.add(clay.robe(0.02, 0.8, (0.165, 0.128), (0.125, 0.09), 9, seed), 0.01)
    clay.add(clay.oval((0, 0.79, 0.005), (0.158, 0.062, 0.088)), 0.05)
    for side in (-1, 1):
        clay.add(clay.oval((side * 0.055, 0.02, -0.1), (0.034, 0.028, 0.06)), 0.012)
    clay.add(clay.block((0, 0.004, 0), (0.2, 0.014, 0.17)), 0.004)
    return clay


def apostle(m, kind, seed, to_world):
    rng = random.Random(seed)
    side = 1 if seed % 2 else -1
    clay = robed(seed * 1.7)
    mantle(clay, side, seed * 0.9)
    held = (side * 0.13, 0.55 + 0.06 * rng.random(), -0.15)
    arm(clay, side, (side * 0.2, 0.6, 0.0), held)
    other = (-side * 0.05, 0.64, -0.14) if seed % 3 else (-side * 0.2, 0.84, -0.13)
    arm(clay, -side, (-side * 0.2, 0.6, 0.0), other)
    emblem(clay, kind, held)
    head(clay, 0, 0.935, -0.012, tilt=0.02 * (rng.random() - 0.5), beard=kind != "calice")
    return clay.carve("statue", m["carved"], to_world, STATUE_FACES)


def veiled_woman(m, material, to_world, faces=STATUE_FACES, joined=True, cell=STATUE_CELL):
    clay = robed(2.4, cell)
    mantle(clay, 1, 3.1)
    clay.add(clay.robe(0.36, 0.93, (0.19, 0.074), (0.13, 0.074), 7, 1.3, (0, 0.022)), 0.01)
    clay.cut(clay.oval((0, 0.66, -0.2), (0.085, 0.27, 0.13)), 0.012)
    for side in (-1, 1):
        hand = (side * 0.014, 0.71, -0.15) if joined else (side * 0.16, 0.5, -0.13)
        arm(clay, side, (side * 0.17, 0.6, -0.03), hand, 0.046)
    clay.add(clay.oval((0, 0.96, 0.016), (0.08, 0.088, 0.076)), 0.01)
    clay.cut(clay.oval((0, 0.93, -0.07), (0.056, 0.078, 0.05)), 0.005)
    head(clay, 0, 0.935, -0.006, beard=False, hair=0.06, locks=False)
    return clay.carve("statue", m[material], to_world, faces)


def beloved_disciple(m, to_world):
    clay = robed(5.2, FINE_CELL)
    mantle(clay, -1, 1.1)
    arm(clay, 1, (0.2, 0.62, -0.01), (0.03, 0.76, -0.15))
    arm(clay, -1, (-0.19, 0.6, 0.0), (-0.06, 0.52, -0.16))
    head(clay, 0, 0.94, -0.012, tilt=0.02, beard=False)
    return clay.carve("statue", m["carved"], to_world, WITNESS_FACES)


def father_with_child(m, to_world):
    clay = robed(7.3)
    mantle(clay, 1, 2.2)
    arm(clay, 1, (0.19, 0.6, 0.0), (0.08, 0.58, -0.17))
    arm(clay, -1, (-0.19, 0.6, 0.0), (-0.15, 0.56, -0.13))
    clay.add(clay.limb((0.09, 0.62, -0.13), (0.1, 0.75, -0.11), 0.052, 0.04), 0.02)
    clay.add(clay.oval((0.1, 0.83, -0.115), (0.044, 0.05, 0.044)), 0.01)
    emblem(clay, "cajado", (-0.15, 0.56, -0.13))
    head(clay, 0, 0.94, -0.012, tilt=0.02)
    return clay.carve("statue", m["carved"], to_world, STATUE_FACES)


def crucified(m, to_world):
    clay = Clay((-0.56, -0.02, -0.17), (0.56, 1.1, 0.1), 0.0078)
    clay.add(clay.limb((0, 0.5, 0), (0, 0.6, -0.004), 0.066, 0.058), 0.02)
    clay.add(clay.oval((0, 0.73, -0.012), (0.094, 0.12, 0.066)), 0.05)
    clay.cut(clay.oval((0, 0.6, -0.085), (0.045, 0.05, 0.03)), 0.03)
    for side in (-1, 1):
        clay.add(clay.oval((side * 0.043, 0.765, -0.06), (0.043, 0.032, 0.022)), 0.02)
        shoulder, elbow, wrist = (side * 0.11, 0.815, 0), (side * 0.275, 0.865, 0.005), (side * 0.44, 0.935, 0.012)
        clay.add(clay.limb((side * 0.06, 0.79, 0), shoulder, 0.04, 0.043), 0.03)
        clay.add(clay.limb(shoulder, elbow, 0.039, 0.028), 0.012)
        clay.add(clay.limb(elbow, wrist, 0.03, 0.018), 0.01)
        clay.add(clay.oval((side * 0.475, 0.952, 0.008), (0.03, 0.017, 0.013)), 0.01)
        hip, knee, ankle = (side * 0.047, 0.49, 0), (side * 0.03 + 0.012, 0.27, -0.055), (side * 0.016, 0.07, 0.0)
        clay.add(clay.limb(hip, knee, 0.06, 0.041), 0.02)
        clay.add(clay.limb(knee, ankle, 0.041, 0.023), 0.012)
        clay.add(clay.limb(ankle, (side * 0.012, 0.0, -0.045 - 0.016 * side), 0.022, 0.017), 0.01)
    clay.cut(clay.limb((0.006, 0.44, -0.085), (0.004, 0.1, -0.075), 0.012, 0.008), 0.012)
    clay.cut(clay.limb((0, 0.77, -0.092), (0, 0.55, -0.076), 0.006, 0.006), 0.014)
    cloth = clay.robe(0.4, 0.54, (0.107, 0.088), (0.092, 0.072), 6, 0.8)
    clay.add(cloth, 0.006)
    for drop in (0.0, 0.034, 0.066):
        clay.add(clay.limb((-0.1, 0.5 - drop, -0.03), (0.075, 0.525 - drop * 1.5, -0.074), 0.011, 0.013), 0.005)
    clay.add(clay.limb((0.09, 0.51, -0.02), (0.135, 0.36, -0.01), 0.026, 0.034), 0.02)
    for side in (-1, 1):
        for rib in range(3):
            clay.cut(clay.limb((side * 0.022, 0.685 - rib * 0.027, -0.078), (side * 0.085, 0.665 - rib * 0.03, -0.044), 0.005, 0.005), 0.008)
    head(clay, 0.035, 0.925, -0.045, tilt=0.03)
    clay.add(ring_of_thorns(clay, 0.053, 0.964, -0.03), 0.006)
    return clay.carve("crucified", m["carved"], to_world, CHRIST_FACES)


def ring_of_thorns(clay, x, y, z):
    px, py, pz = clay.x - x, clay.y - y + 0.3 * (clay.z - z), clay.z - z
    around = np.sqrt(px**2 + pz**2) - 0.071
    angle = np.arctan2(px, pz)
    return np.sqrt(around**2 + py**2) - 0.011 - 0.004 * np.sin(18 * angle)


def station(m, index, side, z):
    rng = random.Random(40 + index)
    clay = Clay((-0.34, 0.0, -0.1), (0.34, 0.74, 0.06), 0.0125)
    clay.add(clay.block((0, 0.37, 0.03), (0.33, 0.36, 0.022)), 0.004)
    lean = rng.choice((-0.5, -0.3, 0.35, 0.55))
    clay.add(clay.limb((-0.2 * lean - 0.05, 0.2, -0.005), (0.3 * lean + 0.05, 0.68, -0.005), 0.022, 0.022), 0.006)
    clay.add(clay.limb((0.3 * lean - 0.12, 0.6 - 0.12 * lean, -0.005), (0.3 * lean + 0.16, 0.56 + 0.12 * lean, -0.005), 0.022, 0.022), 0.006)
    spots = rng.sample((-0.23, -0.1, 0.05, 0.17, 0.26), 4)
    for i, x in enumerate(spots):
        relief_figure(clay, x, 0.36 + 0.24 * rng.random() if i else 0.4, rng)
    x = side * (WALL_X - 0.05)
    to_world = lambda u, v, w: (x + side * w, WAINSCOT + 0.12 + v, z + u)
    clay.carve("station", m["carved"], to_world, STATION_FACES)
    frame = [(-0.36, 0.0), (0.36, 0.0), (0.36, 0.75), (-0.36, 0.75)]
    tube("station-frame", m["wood_dark"], [(x - side * 0.02, WAINSCOT + 0.12 + v, z + u) for u, v in frame], 0.028, 1, True)


def relief_figure(clay, x, top, rng):
    sway = 0.05 * (rng.random() - 0.5)
    clay.add(clay.limb((x, 0.06, 0.0), (x + sway, top - 0.05, -0.01), 0.062, 0.045), 0.012)
    clay.add(clay.oval((x + sway * 1.3, top + 0.045, -0.024), (0.034, 0.042, 0.036)), 0.006)
    reach = rng.choice((-1, 1)) * (0.09 + 0.06 * rng.random())
    clay.add(clay.limb((x + sway, top - 0.07, -0.03), (x + reach, top - 0.13 + 0.12 * rng.random(), -0.05), 0.024, 0.018), 0.01)


def console(m, x, y, z, side=0):
    outline = [(0.17, 0.0), (0.17, -0.05), (0.14, -0.08), (0.15, -0.12), (0.08, -0.2), (0.05, -0.28), (0.001, -0.33)]
    obj = lathe("console", m["wood_dark"], outline[::-1], x, y, z, 8, False)
    obj["group"] = "detail"


def aisle_statues(m):
    for i, z in enumerate(BEAM_ZS):
        for j, side in enumerate((1, -1)):
            y = 2.98
            console(m, side * (WALL_X - 0.15), y, z)
            apostle(m, APOSTLES[i * 2 + j], 3 + i * 2 + j, on_wall(side, y, z, 1.22))


def stations(m):
    for i, z in enumerate(STATION_ZS):
        station(m, i, 1, z)
        station(m, i + 7, -1, z)


def angel(m, side, x, y, z):
    clay = Clay((-0.16, -0.01, -0.16), (0.16, 0.66, 0.12), 0.0105)
    clay.add(clay.robe(0.0, 0.42, (0.088, 0.05), (0.075, 0.045), 7, 1.0), 0.01)
    clay.add(clay.oval((0, 0.42, 0), (0.07, 0.045, 0.045)), 0.03)
    clay.add(clay.limb((0, 0.44, 0), (0, 0.5, 0), 0.02, 0.018), 0.01)
    clay.add(clay.oval((0, 0.535, -0.004), (0.036, 0.044, 0.038)), 0.006)
    for s in (-1, 1):
        clay.add(clay.limb((s * 0.06, 0.42, 0), (s * 0.03, 0.34, -0.09), 0.025, 0.02), 0.014)
    clay.carve("angel", m["robe_blue"], standing_on(x, y, z, 1.0), 700)
    for s in (-1, 1):
        feathers = [(0.02, 0.4), (0.1, 0.52), (0.17, 0.56), (0.2, 0.5), (0.18, 0.34), (0.12, 0.2), (0.06, 0.26)]
        wing = slab("angel-wing", m["gilt"], [(s * u, v) for u, v in feathers], [], 0.012, lambda u, v, w: (x + u, y + v, z + 0.05 + 0.35 * abs(u) + w), 0.003)
        wing["group"] = "gold"
