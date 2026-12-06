"""Compress the site's photos and record every image's size.

Run after adding or re-importing images:  python3 scripts/images.py   (needs Pillow)

1. Photos over the caps below are scaled down and re-saved as progressive JPEG, only when that makes the
   file smaller. Faces and framing are untouched: it is a resize, nothing else.
2. site/image-sizes.json is rewritten. The build reads it to put width and height on every <img>, which
   stops the page jumping while images load.
"""
import json
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
PUB = os.path.join(ROOT, "public")
# Left at full size: the wide team photo fills the screen on the home page, and the share card is exact.
KEEP = {"team-full.jpg", "og-image.jpg"}
MAX_SIDE = 1400
QUALITY = 76

sizes = {}
saved = 0
for folder, _, files in os.walk(PUB):
    for name in sorted(files):
        path = os.path.join(folder, name)
        ext = name.lower().rsplit(".", 1)[-1]
        if ext not in ("jpg", "jpeg", "png", "webp"):
            continue
        im = Image.open(path)
        if ext in ("jpg", "jpeg") and name not in KEEP:
            before = os.path.getsize(path)
            out = im.convert("RGB")
            if max(out.size) > MAX_SIDE:
                out.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
            tmp = path + ".tmp"
            out.save(tmp, "JPEG", quality=QUALITY, optimize=True, progressive=True)
            if os.path.getsize(tmp) < before * 0.92:
                os.replace(tmp, path)
                saved += before - os.path.getsize(path)
                im = Image.open(path)
            else:
                os.remove(tmp)
        sizes[os.path.relpath(path, PUB).replace(os.sep, "/")] = list(im.size)

# The header shows the neon sign at a fraction of the hero's size, so it gets its own small copies.
NEON = os.path.join(PUB, "img", "rc", "neon")
os.makedirs(os.path.join(NEON, "sm"), exist_ok=True)
for name in sorted(os.listdir(NEON)):
    # the glows are already tiny and go soft if shrunk
    if not name.endswith(".webp") or name.endswith("-glow.webp"):
        continue
    im = Image.open(os.path.join(NEON, name))
    small = im.resize((max(1, round(im.width / 3)), max(1, round(im.height / 3))), Image.LANCZOS)
    small.save(os.path.join(NEON, "sm", name), "WEBP", quality=82, method=6)

with open(os.path.join(ROOT, "site", "image-sizes.json"), "w") as f:
    json.dump(dict(sorted(sizes.items())), f, indent=1)
print(f"{len(sizes)} images sized, {saved // 1024} KB saved")
