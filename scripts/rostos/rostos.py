import json
import os
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

os.environ.setdefault('OPENCV_LOG_LEVEL', 'ERROR')

import cv2
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
IMAGES = REPO / 'public/imagens'
THUMBS = IMAGES / 'rostos'
ART = REPO / 'src/content/art'
MODEL = HERE / 'yunet.onnx'
OVERRIDES = json.loads((HERE / 'ajustes.json').read_text())
THUMB_SIZE = (208, 260)
FACE_HEIGHT = 0.42
FACE_ZOOM = 2.9
MIN_CROP = 170
MIN_SCORE = 0.6
DETECTION_SIZES = (320, 640, 1100)
WORKERS = 8


def positions():
    text = '\n'.join(path.read_text() for path in ART.glob('*.ts') if path.name != 'luzes.ts')
    entries = re.findall(r"arquivo: '/imagens/([^']+)\.jpg'(.*?)\n  \}", text, re.S)
    found = {}
    for name, body in entries:
        match = re.search(r"posicao: '([\d.]+)% ([\d.]+)%'", body)
        if match:
            found[name] = [float(match[1]), float(match[2])]
    return found


def faces_in(image):
    height, width = image.shape[:2]
    found = []
    for target in DETECTION_SIZES:
        scale = target / max(width, height)
        size = (max(1, int(width * scale)), max(1, int(height * scale)))
        small = cv2.resize(image, size, interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)
        _, rows = cv2.FaceDetectorYN.create(str(MODEL), '', size, 0.55, 0.3, 50).detect(small)
        for row in rows if rows is not None else []:
            x, y, w, h = (float(value) / scale for value in row[:4])
            box = (x / width, y / height, w / width, h / height, float(row[-1]))
            if all(abs(box[0] - b[0]) > max(box[2], b[2]) * 0.5 or abs(box[1] - b[1]) > max(box[3], b[3]) * 0.5 for b in found):
                found.append(box)
    return [box for box in found if box[4] >= MIN_SCORE]


def main_face(faces):
    if not faces:
        return None
    return max(faces, key=lambda f: f[2] * f[3] * f[4] ** 2 * (1.15 - abs(f[0] + f[2] / 2 - 0.5) * 0.6))


def painting_light(image):
    small = cv2.resize(image, (48, 60), interpolation=cv2.INTER_AREA)
    lab = cv2.cvtColor(small.astype(np.float32) / 255, cv2.COLOR_BGR2LAB).reshape(-1, 3)
    chroma = np.hypot(lab[:, 1], lab[:, 2])
    vivid = lab[np.argsort(-(0.15 + chroma) * (lab[:, 0] > 14))[:1500]].astype(np.float32)
    cv2.setRNGSeed(7)
    _, labels, centers = cv2.kmeans(vivid, 5, None, (3, 40, 0.5), 4, cv2.KMEANS_PP_CENTERS)
    weight = np.bincount(labels.ravel(), minlength=5) ** 0.5 * (np.hypot(centers[:, 1], centers[:, 2]) + 4)
    tones = []
    for index in np.argsort(-weight):
        _, a, b = centers[index]
        hue = np.arctan2(b, a)
        if any(abs(np.angle(np.exp(1j * (hue - other)))) < 0.42 for _, other in tones):
            continue
        tones.append((min(30, max(14, np.hypot(a, b) * 0.72)), hue))
    while len(tones) < 3:
        chroma, hue = tones[-1]
        tones.append((max(12, chroma * 0.8), hue + 0.7))
    return [pastel(chroma, hue) for chroma, hue in tones[:3]]


def pastel(chroma, hue):
    pixel = np.array([[[86, chroma * np.cos(hue), chroma * np.sin(hue)]]], dtype=np.float32)
    rgb = np.clip(cv2.cvtColor(pixel, cv2.COLOR_LAB2RGB)[0, 0] * 255, 0, 255).round().astype(int)
    return '#%02x%02x%02x' % tuple(rgb)


def frame(name, image, position):
    height, width = image.shape[:2]
    ratio = THUMB_SIZE[0] / THUMB_SIZE[1]
    if name in OVERRIDES:
        x, y, share = OVERRIDES[name]
        return x / 100, y / 100, width * share / 100, True
    face = main_face(faces_in(image))
    if face:
        return face[0] + face[2] / 2, face[1] + face[3] / 2, max(MIN_CROP, face[2] * width * FACE_ZOOM), True
    crop = min(width, height * ratio) * 0.82
    crop_height = crop / ratio
    x = (position[0] / 100 * (width - crop) + crop / 2) / width
    y = (position[1] / 100 * (height - crop_height) + crop_height * FACE_HEIGHT) / height
    return x, y, crop, False


def process(path, position):
    name = path.stem
    image = cv2.imread(str(path))
    height, width = image.shape[:2]
    ratio = THUMB_SIZE[0] / THUMB_SIZE[1]
    x, y, crop, has_face = frame(name, image, position)
    crop = min(crop, width, height * ratio)
    crop_height = crop / ratio
    left = min(max(0, x * width - crop / 2), width - crop)
    top = min(max(0, y * height - crop_height * FACE_HEIGHT), height - crop_height)
    box = tuple(round(value) for value in (left, top, left + crop, top + crop_height))
    Image.fromarray(image[:, :, ::-1]).crop(box).resize(THUMB_SIZE, Image.LANCZOS).save(THUMBS / f'{name}.webp', quality=80, method=6)
    focus = (round(x * 100), round(y * 100)) if has_face else tuple(round(value) for value in position)
    return name, focus, painting_light(image), has_face


def write_lights(rows):
    def key(name):
        return name if re.fullmatch(r'[a-z]\w*', name) else f"'{name}'"

    lines = [f"  {key(name)}: {{ foco: [{x}, {y}], luz: ['{a}', '{b}', '{c}'] }}," for name, (x, y), (a, b, c), _ in rows]
    header = (
        'export interface ArtLight {\n  readonly foco: readonly [number, number]\n  readonly luz: readonly [string, string, string]\n}\n\n'
        'export const ART_LIGHTS: Readonly<Record<string, ArtLight>> = {\n'
    )
    (ART / 'luzes.ts').write_text(header + '\n'.join(lines) + '\n}\n')


def main():
    THUMBS.mkdir(exist_ok=True)
    known = positions()
    paths = sorted(IMAGES.glob('*.jpg'))
    for old in THUMBS.glob('*.webp'):
        if not (IMAGES / f'{old.stem}.jpg').exists():
            old.unlink()
    with ThreadPoolExecutor(WORKERS) as pool:
        rows = list(pool.map(lambda path: process(path, known.get(path.stem, [50, 25])), paths))
    write_lights(rows)
    print(len(rows), 'pinturas. Sem rosto encontrado:', ', '.join(row[0] for row in rows if not row[3]))


if __name__ == '__main__':
    main()
