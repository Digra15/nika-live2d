#!/usr/bin/env python3
"""Create NIKA's logical 3:4 reference canvas without resampling the source art.

The source image is opaque and has a near-white background. The output remains
an opaque visual reference; it is not a transparent rig layer.
"""
from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE = ROOT / "design" / "nika-master-front.webp"
DEFAULT_OUTPUT = ROOT / "design" / "nika-master-canvas.png"
SOURCE_SIZE = (1024, 1536)
CANVAS_SIZE = (1152, 1536)
OFFSET = (64, 0)
BACKGROUND = (254, 254, 254)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()

    if not args.input.is_file():
        raise SystemExit(
            f"Source not found: {args.input}\n"
            "Copy the unmodified 1024x1536 NIKA front reference to "
            "design/nika-master-front.webp first."
        )

    with Image.open(args.input) as opened:
        if opened.size != SOURCE_SIZE:
            raise SystemExit(
                f"Expected source {SOURCE_SIZE[0]}x{SOURCE_SIZE[1]}, "
                f"got {opened.width}x{opened.height}. Do not resize silently."
            )
        source = opened.convert("RGB")

    canvas = Image.new("RGB", CANVAS_SIZE, BACKGROUND)
    canvas.paste(source, OFFSET)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(args.output, format="PNG", optimize=True)

    with Image.open(args.output) as check:
        if check.size != CANVAS_SIZE or check.mode != "RGB":
            raise SystemExit("Master output verification failed.")
        if check.crop((64, 0, 1088, 1536)).tobytes() != source.tobytes():
            raise SystemExit("Source pixel content changed during canvas padding.")

    print(f"Created opaque visual master: {args.output}")
    print(f"Canvas: {CANVAS_SIZE[0]}x{CANVAS_SIZE[1]}")
    print(f"Source: {SOURCE_SIZE[0]}x{SOURCE_SIZE[1]} at offset {OFFSET}")
    print("No source resampling performed. This is not an alpha-transparent rig layer.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
