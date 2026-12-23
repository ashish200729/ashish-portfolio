"""Render the site's default share card from src/data/profile.ts.

uv run --no-project --with pillow python scripts/render-og.py
"""
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
data = json.loads(subprocess.check_output([
    'node', '--experimental-strip-types', '--input-type=module', '-e',
    'import {PROFILE} from "./src/data/profile.ts";import {FLAGSHIP_PROJECTS} from "./src/data/projects.ts";'
    'console.log(JSON.stringify({profile:PROFILE,covers:FLAGSHIP_PROJECTS.map((p)=>p.cover.src)}))',
], cwd=ROOT))
INK, MUTED = '#292b28', '#62655e'


def font(size, weight=400, file='geist-latin.woff2'):
    face = ImageFont.truetype(str(PUBLIC / 'fonts' / file), size)
    face.set_variation_by_axes([weight])
    return face


def tracked(draw, x, y, value, face, fill, track):
    """Pillow has no letter spacing, so place each glyph by its kerned offset."""
    for index, char in enumerate(value):
        draw.text((x + draw.textlength(value[:index + 1], font=face) - draw.textlength(char, font=face) + index * track, y), char, font=face, fill=fill, anchor='ls')
    return draw.textlength(value, font=face) + track * (len(value) - 1)


def rounded(picture, size, radius):
    """Resize and paste-mask a picture with smooth rounded corners."""
    mask = Image.new('L', (size[0] * 4, size[1] * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] * 4 - 1, size[1] * 4 - 1), radius * 4, fill=255)
    return picture.convert('RGB').resize(size, Image.LANCZOS), mask.resize(size, Image.LANCZOS)


image = Image.new('RGB', (1200, 630), '#ffffff')
draw = ImageDraw.Draw(image)

avatar, mask = rounded(Image.open(PUBLIC / 'image.jpg'), (84, 84), 22)
image.paste(avatar, (72, 60), mask)
draw.text((178, 96), data['profile']['name'], font=font(30, 540), fill=INK, anchor='ls')
draw.text((178, 131), data['profile']['role'], font=font(24), fill=MUTED, anchor='ls')
draw.text((1128, 111), 'ashishprajapati.site', font=font(24), fill=MUTED, anchor='rs')

lines = ['I build AI agents', 'and the infrastructure they run on.']
if ' '.join(lines) != data['profile']['headline']:
    raise SystemExit('The headline changed. Update the line breaks here.')
for row, value in enumerate(lines):
    tracked(draw, 71, 226 + row * 62, value, font(52, 520), INK, -1.9)

# The three home page tiles.
for index, cover in enumerate(data['covers']):
    tile, mask = rounded(Image.open(PUBLIC / cover.lstrip('/')), (336, 210), 18)
    image.paste(tile, (72 + index * 360, 354), mask)
image.save(PUBLIC / 'og-image.png', optimize=True)
