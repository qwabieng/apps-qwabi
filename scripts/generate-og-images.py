#!/usr/bin/env python3
"""Draws the 1200x630 social cards in public/og. Run after adding or renaming an app.

Needs Pillow and the Arial fonts that ship with macOS.
"""
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
FONTS = Path("/System/Library/Fonts/Supplemental")


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def wrap(draw, text, face, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=face) > width and line:
            lines.append(line)
            line = word
        else:
            line = trial
    return lines + [line]


def card(slug, name, subtitle, icon=None):
    image = Image.new("RGB", (1200, 630), (11, 18, 32))
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 1200, 12), fill=(167, 139, 250))
    top = 100
    if icon and icon.suffix == ".png":
        art = Image.open(icon).convert("RGBA").resize((144, 144), Image.LANCZOS)
        image.paste(art, (80, top), art)
        top += 180
    else:
        top += 60
    draw.text((80, top), name, font=font("Arial Bold.ttf", 84), fill=(241, 245, 249))
    face = font("Arial.ttf", 36)
    for i, line in enumerate(wrap(draw, subtitle, face, 1040)[:3]):
        draw.text((80, top + 120 + i * 48), line, font=face, fill=(148, 163, 184))
    draw.text((80, 560), "apps.qwabi.co.za", font=font("Arial Bold.ttf", 28), fill=(167, 139, 250))
    image.save(OUT / f"{slug}.png", optimize=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    card("home", "Qwabi Apps", "Android apps built by Qwabi Engineering in South Africa.")
    pattern = re.compile(
        r"slug: '([^']+)',\s*name: '([^']+)',\s*metaTitle: '([^']+)'.*?icon: '([^']+)'", re.S
    )
    for source in sorted((ROOT / "src" / "lib" / "apps").glob("*.ts")):
        for slug, name, title, icon in pattern.findall(source.read_text()):
            card(slug, name, title, ROOT / "public" / icon.lstrip("/"))
    print(f"Wrote {len(list(OUT.glob('*.png')))} cards to {OUT}")


if __name__ == "__main__":
    main()
