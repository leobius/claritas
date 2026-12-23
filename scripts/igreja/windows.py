import numpy as np

from glass import AMBER, AZURE, DEEP, GOLD, GREEN, PEARL, ROSE, RUBY, VIOLET, Window, dove

SKIN = (0.96, 0.66, 0.46)
UMBER = (0.34, 0.16, 0.07)
SILVER = (0.86, 0.86, 0.88)
TEAL = (0.05, 0.42, 0.50)
SKY = (0.24, 0.52, 0.86)
LEAF = (0.42, 0.62, 0.16)
BARS = 7
BAR_HALF = 0.008
BORDER = 0.05
SCENE_LOW, SCENE_HIGH = 0.25, 0.775


def shades(color, low=0.72, high=1.22):
    return [tuple(min(1.0, c * k) for c in color) for k in (low, 1.0, high, 0.86)]


def around(win, spring, radius):
    dist = np.where(win.y < spring, win.half - np.abs(win.x), radius - np.hypot(win.x, win.y - spring))
    return np.minimum(dist, win.y)


def frame(win, spring, colors):
    dist = around(win, spring, win.half)
    along = np.where(win.y < spring, win.y, spring + win.half * np.arctan2(win.y - spring, np.abs(win.x)))
    win.fill(dist < BORDER, colors, np.floor(along / 0.1).astype(int) + 500 * (win.x > 0))
    win.fill((dist >= BORDER) & (dist < BORDER + 0.014), PEARL)


def taper(win, x, y, h, low, high, folds, color):
    rise = np.clip((win.y - y) / h, 0, 1)
    half = low + (high - low) * rise**0.8
    across = (win.x - x) / half
    return win.fill((np.abs(across) < 1) & (win.y > y) & (win.y < y + h), shades(color), np.floor((across + 1) / 2 * folds).astype(int))


def limb(win, a, b, width, color):
    (x0, y0), (x1, y1) = a, b
    length = np.hypot(x1 - x0, y1 - y0)
    nx, ny = -(y1 - y0) / length * width, (x1 - x0) / length * width
    win.fill(win.poly([(x0 + nx, y0 + ny), (x1 + nx * 0.7, y1 + ny * 0.7), (x1 - nx * 0.7, y1 - ny * 0.7), (x0 - nx, y0 - ny)]), color)
    win.fill(win.disc(x1, y1, width * 0.95), SKIN)


def halo(win, x, y, r, color=GOLD):
    win.ring(x, y, r * 0.72, r, 10, (color, AMBER))
    win.fill(win.disc(x, y, r * 0.72), tuple(min(1.0, c * 1.1) for c in color))


def head(win, x, y, s, hair=UMBER, beard=None, veil=None):
    halo(win, x, y, 2.05 * s)
    if veil:
        win.fill(win.oval(x, y - 0.25 * s, 1.28 * s, 1.6 * s), veil)
    else:
        win.fill(win.oval(x, y + 0.12 * s, 1.04 * s, 1.2 * s), hair)
    if beard:
        win.fill(win.oval(x, y - 0.75 * s, 0.68 * s, 0.95 * s), beard)
    win.fill(win.oval(x, y - 0.05 * s, 0.68 * s, 0.88 * s), SKIN)


def person(win, x, y, h, robe, mantle, side=1, **face):
    s = 0.066 * h
    taper(win, x, y, 0.82 * h, 0.2 * h, 0.1 * h, 5, robe)
    drape = win.poly([(x - side * 0.12 * h, y + 0.8 * h), (x + side * 0.12 * h, y + 0.8 * h), (x + side * 0.23 * h, y + 0.05 * h), (x + side * 0.03 * h, y + 0.02 * h), (x + side * 0.01 * h, y + 0.42 * h), (x - side * 0.15 * h, y + 0.56 * h)])
    win.fill(drape, shades(mantle), np.floor((side * (win.x - x) * 1.3 + (win.y - y) * 0.5) / (0.085 * h)).astype(int) + 60)
    head(win, x, y + 0.9 * h, s, **face)


def baby(win, x, y, s, cloth=PEARL):
    win.fill(win.oval(x, y, 1.9 * s, 0.85 * s), shades(cloth), np.floor((win.x - x) / (0.8 * s)).astype(int) + 9)
    halo(win, x - 1.7 * s, y + 0.75 * s, 1.25 * s)
    win.fill(win.disc(x - 1.7 * s, y + 0.75 * s, 0.66 * s), SKIN)


def angel(win, x, y, s, wings, side):
    for reach, color in ((1.0, wings[0]), (0.72, wings[1])):
        win.fill(win.poly([(x, y + 0.1 * s), (x + side * 2.3 * reach * s, y + 1.6 * reach * s), (x + side * 2.5 * reach * s, y + 0.2 * s), (x + side * 1.2 * reach * s, y - 0.9 * reach * s)]), color)
    win.fill(win.oval(x, y - 0.5 * s, 0.85 * s, 1.0 * s), shades(ROSE), np.floor((win.y - y) / (0.5 * s)).astype(int) + 9)
    win.fill(win.disc(x, y + 0.75 * s, 0.62 * s), UMBER)
    win.fill(win.disc(x, y + 0.66 * s, 0.5 * s), SKIN)


def rays(win, x, y, colors, parts, mask):
    angle = np.arctan2(win.y - y, win.x - x) + np.pi
    win.fill(mask, colors, np.floor(angle / (2 * np.pi) * parts).astype(int))


def crown(win, spring, tint):
    low = SCENE_HIGH * win.height
    rays(win, 0, spring + 0.1, (AMBER, GOLD, PEARL, GOLD), 26, win.y > low)
    for side in (-1, 1):
        angel(win, side * 0.115, low + 0.13, 0.062, tint, side)
    angel(win, 0, spring + 0.13, 0.055, (tint[1], tint[0]), 1)
    angel(win, 0, spring + 0.13, 0.055, (tint[1], tint[0]), -1)
    win.fill(win.rect(-1, 1, low - 0.03, low), shades(GOLD), np.floor(win.x / 0.09).astype(int) + 20)


def curtain(win, cloth, plant):
    high = SCENE_LOW * win.height
    win.fill(win.y < high, shades(PEARL, 0.85, 1.05), np.floor(win.y / 0.16).astype(int) * 7 + np.floor(win.x / 0.2).astype(int) + 9)
    for i in range(6):
        a = 0.5 + 0.28 * i
        win.fill(win.oval(-0.16 + 0.15 * np.cos(a), 0.36 + 0.17 * np.sin(a), 0.05, 0.022), plant)
    for side in (-1, 1):
        sway = 0.13 + 0.1 * (win.y / high) ** 2 + 0.02 * np.sin(win.y * 26)
        inside = (side * win.x > win.half - sway) & (win.y < high)
        win.fill(inside, shades(cloth), np.floor((side * win.x + 0.35 * win.y) / 0.05).astype(int) + 9)
    win.fill(win.rect(-1, 1, high - 0.035, high), shades(LEAF), np.floor(win.x / 0.1).astype(int) + 20)


def backdrop(win, colors, size=0.16):
    low, high = SCENE_LOW * win.height, SCENE_HIGH * win.height
    win.diaper(size, colors, (win.y >= low) & (win.y <= high))
    return low, high - low


def presentation(win):
    y, h = backdrop(win, ((0.72, 0.62, 0.50), (0.86, 0.78, 0.64), (0.62, 0.52, 0.42)))
    for side in (-1, 1):
        win.fill(win.rect(*sorted((side * 0.2, side * 0.27)), y, y + h), shades(PEARL), np.floor(win.y / 0.2).astype(int))
    person(win, -0.17, y + 0.06, 0.74 * h, RUBY, TEAL, -1, veil=TEAL)
    person(win, 0.19, y + 0.06, 0.78 * h, VIOLET, VIOLET, 1, beard=UMBER)
    person(win, 0.0, y + 0.01, 0.84 * h, PEARL, AMBER, 1, hair=SILVER, beard=SILVER)
    baby(win, 0.03, y + 0.5 * h, 0.052)


def annunciation(win):
    y, h = backdrop(win, (DEEP, AZURE, SKY))
    rays(win, 0.02, y + 0.95 * h, (GOLD, PEARL, AMBER), 40, win.poly([(0, y + 0.98 * h), (0.07, y + 0.98 * h), (0.26, y + 0.55 * h), (0.08, y + 0.5 * h)]))
    for reach, color in ((1.0, RUBY), (0.72, GREEN)):
        win.fill(win.poly([(-0.13, y + 0.62 * h), (-0.27 * reach - 0.02, y + 0.96 * h * reach + 0.02), (-0.29, y + 0.36 * h), (-0.18, y + 0.3 * h)]), color)
    person(win, -0.12, y + 0.02, 0.76 * h, PEARL, ROSE, -1)
    limb(win, (-0.08, y + 0.52 * h), (0.02, y + 0.62 * h), 0.018, ROSE)
    person(win, 0.14, y + 0.02, 0.68 * h, RUBY, AZURE, 1, veil=SKY)
    dove(win, 0.02, y + 0.93 * h, 0.07)


def nativity(win):
    y, h = backdrop(win, (DEEP, DEEP, AZURE))
    star = (0.0, y + 0.88 * h)
    rays(win, *star, (GOLD, PEARL), 12, win.disc(*star, 0.11))
    win.fill(win.poly([(-0.3, y + 0.62 * h), (0, y + 0.82 * h), (0.3, y + 0.62 * h), (0.3, y + 0.57 * h), (0, y + 0.77 * h), (-0.3, y + 0.57 * h)]), UMBER)
    person(win, 0.15, y + 0.04, 0.68 * h, GREEN, AMBER, 1, beard=UMBER)
    person(win, -0.14, y + 0.02, 0.58 * h, RUBY, SKY, -1, veil=AZURE)
    win.fill(win.oval(0.02, y + 0.13 * h, 0.17, 0.07 * h), shades(GOLD), np.floor(win.x / 0.045).astype(int) + 20)
    baby(win, 0.05, y + 0.21 * h, 0.05)


def baptism(win):
    y, h = backdrop(win, (SKY, (0.45, 0.70, 0.92), AZURE))
    win.fill(win.rect(-1, 1, y, y + 0.2 * h), shades(TEAL), np.floor((win.y + 0.012 * np.sin(win.x * 40)) / 0.04).astype(int))
    person(win, 0.17, y + 0.08 * h, 0.76 * h, UMBER, LEAF, 1, beard=UMBER)
    person(win, -0.07, y + 0.05 * h, 0.76 * h, PEARL, PEARL, -1, beard=UMBER)
    limb(win, (0.14, y + 0.62 * h), (0.0, y + 0.86 * h), 0.018, SKIN)
    dove(win, -0.07, y + 0.95 * h, 0.075)


def good_shepherd(win):
    y, h = backdrop(win, (GREEN, LEAF, (0.20, 0.55, 0.34)))
    limb(win, (0.21, y + 0.02), (0.21, y + 0.86 * h), 0.012, AMBER)
    win.ring(0.17, y + 0.87 * h, 0.028, 0.05, 5, (AMBER,))
    person(win, 0, y + 0.02, 0.86 * h, PEARL, RUBY, 1, beard=UMBER)
    win.fill(win.oval(0.0, y + 0.69 * h, 0.15, 0.05 * h), shades(PEARL, 0.9, 1.05), np.floor(win.x / 0.05).astype(int) + 20)
    win.fill(win.disc(-0.15, y + 0.71 * h, 0.035), PEARL)
    for x in (-0.2, 0.17):
        win.fill(win.oval(x, y + 0.09 * h, 0.085, 0.05 * h), shades(PEARL, 0.9, 1.05), np.floor(win.x / 0.05).astype(int) + 20)
        win.fill(win.disc(x + 0.06, y + 0.15 * h, 0.032), SILVER)


def eucharist(win):
    y, h = backdrop(win, (RUBY, (0.55, 0.04, 0.10), (0.80, 0.14, 0.12)))
    c = y + 0.68 * h
    rays(win, 0, c, (GOLD, AMBER, PEARL, AMBER), 28, win.disc(0, c, 0.24))
    win.fill(win.disc(0, c, 0.115), PEARL)
    win.fill(win.rect(-0.012, 0.012, c - 0.07, c + 0.07) | win.rect(-0.05, 0.05, c + 0.01, c + 0.034), RUBY)
    cup = y + 0.36 * h
    win.fill(win.oval(0, cup + 0.06, 0.13, 0.13) & (win.y < cup + 0.08), shades(GOLD), np.floor(win.x / 0.06).astype(int) + 20)
    win.fill(win.rect(-0.02, 0.02, cup - 0.22, cup - 0.05), AMBER)
    win.fill(win.oval(0, cup - 0.24, 0.11, 0.035), GOLD)
    for side in (-1, 1):
        for i in range(9):
            win.fill(win.disc(side * (0.2 + 0.026 * (i % 3 - 1)), y + 0.12 * h + 0.043 * (i // 3) + 0.01 * (i % 2), 0.021), VIOLET)
        win.fill(win.oval(side * 0.2, y + 0.24 * h, 0.05, 0.03), LEAF)


def resurrection(win):
    y, h = backdrop(win, (RUBY, VIOLET, (0.60, 0.08, 0.22)))
    rays(win, 0, y + 0.55 * h, (AMBER, GOLD, PEARL, GOLD), 36, win.oval(0, y + 0.52 * h, 0.25, 0.47 * h))
    for side in (-1, 1):
        limb(win, (side * 0.06, y + 0.68 * h), (side * 0.19, y + 0.9 * h), 0.024, PEARL)
    person(win, 0, y + 0.08 * h, 0.82 * h, PEARL, PEARL, 1, beard=UMBER)
    win.fill(win.rect(-1, 1, y, y + 0.09 * h), shades(SILVER), np.floor(win.x / 0.11).astype(int) + 20)


def pentecost(win):
    y, h = backdrop(win, (DEEP, VIOLET, AZURE))
    rays(win, 0, y + 0.93 * h, (GOLD, AMBER), 30, win.disc(0, y + 0.9 * h, 0.2))
    person(win, -0.18, y + 0.05 * h, 0.64 * h, GREEN, AMBER, -1, beard=UMBER)
    person(win, 0.18, y + 0.05 * h, 0.64 * h, RUBY, LEAF, 1, beard=SILVER, hair=SILVER)
    person(win, 0, y + 0.01, 0.62 * h, ROSE, AZURE, 1, veil=SKY)
    for x, top in ((-0.18, 0.74), (0, 0.7), (0.18, 0.74)):
        win.fill(win.oval(x, y + top * h, 0.018, 0.04 * h), RUBY)
        win.fill(win.oval(x, y + (top - 0.008) * h, 0.009, 0.024 * h), GOLD)
    dove(win, 0, y + 0.92 * h, 0.085)


def assumption(win):
    y, h = backdrop(win, (SKY, AZURE, (0.36, 0.62, 0.90)))
    rays(win, 0, y + 0.55 * h, (GOLD, AMBER), 32, win.oval(0, y + 0.54 * h, 0.23, 0.46 * h))
    for i in range(9):
        a = np.pi * (0.1 + 0.1 * i)
        win.fill(win.disc(0.22 * np.cos(a), y + 0.78 * h + 0.14 * np.sin(a), 0.016), PEARL)
    person(win, 0, y + 0.12 * h, 0.78 * h, PEARL, AZURE, 1, veil=AZURE)
    limb(win, (0.06, y + 0.6 * h), (0.0, y + 0.64 * h), 0.02, PEARL)
    for x, r in ((-0.17, 0.085), (0.17, 0.085), (-0.06, 0.1), (0.07, 0.1)):
        win.fill(win.disc(x, y + 0.08 * h, r) & (win.y > y), (0.92, 0.94, 0.98))


def joseph(win):
    y, h = backdrop(win, (VIOLET, (0.30, 0.14, 0.52), (0.55, 0.30, 0.70)))
    person(win, 0.02, y + 0.02, 0.86 * h, GREEN, AMBER, 1, beard=UMBER)
    limb(win, (-0.17, y + 0.03), (-0.17, y + 0.66 * h), 0.01, LEAF)
    for x, up in ((-0.2, 0.68), (-0.14, 0.69), (-0.17, 0.74)):
        win.fill(win.oval(x, y + up * h, 0.026, 0.035), PEARL)
    baby(win, 0.05, y + 0.54 * h, 0.056)


SCENES = (
    (annunciation, (AZURE, GOLD), ROSE, LEAF),
    (nativity, (GREEN, ROSE), ROSE, LEAF),
    (presentation, (GREEN, AZURE), ROSE, LEAF),
    (baptism, (RUBY, GOLD), TEAL, LEAF),
    (joseph, (AZURE, VIOLET), AMBER, GREEN),
    (good_shepherd, (VIOLET, AZURE), RUBY, GREEN),
    (eucharist, (AZURE, GREEN), AMBER, LEAF),
    (resurrection, (GREEN, SKY), VIOLET, LEAF),
    (pentecost, (GOLD, RUBY), AZURE, LEAF),
    (assumption, (ROSE, VIOLET), ROSE, LEAF),
)


def scene_window(half, height, spring, density, index):
    scene, wings, cloth, plant = SCENES[index % len(SCENES)]
    win = Window(half, height, density, 70 + index)
    scene(win)
    crown(win, spring, wings)
    curtain(win, cloth, plant)
    frame(win, spring, (RUBY, GOLD, AZURE, GOLD) if index % 2 else (AZURE, AMBER, GREEN, AMBER))
    out = win.render(0.007)
    for i in range(1, BARS):
        out[np.abs(win.y - i * height / BARS) < BAR_HALF] = (0.03, 0.028, 0.03)
    return out
