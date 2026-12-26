import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
from PIL import Image, ImageOps

import rostos

REPO = rostos.REPO
HERE = Path(__file__).resolve().parent
MAX_SIDE = (1080, 1440)
QUALITY = 76

NAMES = {
    'novenas': lambda path: f'{path.parent.name}-{path.stem}' if re.fullmatch(r'capa|cena|simbolo', path.stem) else None,
    'tridentina': lambda path: f'missa-{path.stem}',
}


def shrink(source, target):
    image = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
    image.thumbnail(MAX_SIDE, Image.LANCZOS)
    image.save(target, quality=QUALITY, method=6)


def light(path, fixed):
    image = cv2.imread(str(path))
    focus = fixed.get(path.stem)
    if not focus:
        face = rostos.main_face(rostos.faces_in(image))
        focus = [round((face[0] + face[2] / 2) * 100), round((face[1] + face[3] / 2) * 100)] if face else [50, 40]
    return path.stem, focus, rostos.painting_light(image)


def write(collection, rows):
    lines = [f"  '{name}': {{ foco: [{x}, {y}], luz: ['{a}', '{b}', '{c}'] }}," for name, (x, y), (a, b, c) in rows]
    head = f"import type {{ ArtLight }} from './luzes'\n\nexport const {collection.upper()}_LIGHTS: Readonly<Record<string, ArtLight>> = {{\n"
    (REPO / f'src/content/art/luzes{collection.capitalize()}.ts').write_text(head + '\n'.join(lines) + '\n}\n')


def main(collection, folder):
    target = REPO / 'public/imagens' / collection
    target.mkdir(exist_ok=True)
    fixed = json.loads((HERE / f'focos-{collection}.json').read_text())
    named = [(path, NAMES[collection](path)) for path in sorted(Path(folder).rglob('*.jpg'))]
    with ThreadPoolExecutor(rostos.WORKERS) as pool:
        list(pool.map(lambda item: shrink(item[0], target / f'{item[1]}.webp'), [item for item in named if item[1]]))
        rows = list(pool.map(lambda path: light(path, fixed), sorted(target.glob('*.webp'))))
    write(collection, rows)
    print(*(f'{name}: {focus}{"" if name in fixed else " (automático)"}' for name, focus, _ in rows), sep='\n')


main(*sys.argv[1:])
