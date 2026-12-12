# NIKA Asset Import Guide

## 1. Source files

The latest draft-import archive contains:
- `design/nika-master-front.webp` — unmodified owner-provided 1024×1536 front reference.
- `design/nika-reference-board.webp` — visual design sheet with turnaround, expressions, palette and outfit details.
- `design/nika-master-canvas.png` — 1152×1536 opaque reference canvas, padded symmetrically from the front reference without resampling.
- `assets/source/drafts/` — 25 selected component concepts grouped by layer type, including a new body-inner test with true alpha.
- `preview/` — component contact sheet and body-inner alignment preview.
- `manifest.json` — dimensions, alpha statistics, file sizes, SHA-256 hashes, and the estimated body transform.
- `IMPORT_TO_NIKA.ps1` — helper to import the archive into a local clone and optionally commit/push.

The archive is a transfer package. The binary images have not yet been committed to the remote repository.

## 2. Canonical logical canvas

The project canvas is **1152×1536** (3:4). The original 1024×1536 source is placed at x=64, y=0 on a #FEFEFE canvas. This is a pixel-preserving pad operation; the character artwork is not resized.

To recreate the master after importing the original source:

```bash
python scripts/prepare_master.py
```

Output: `design/nika-master-canvas.png`.

The padded master remains an opaque visual reference; it is not a transparent character layer.

## 3. Body-inner test candidate

The newest `body_inner_neck_legs_v2_estimated.png` is an actual RGBA PNG with transparent exterior pixels, on a 1152×1536 canvas. It was placed using an initial uniform scale of 0.826 and offset (153, 266), estimated from the neck and shoe landmarks.

This is a **first-pass alignment test only**. It still needs visual review for N emblem and zipper alignment, torso proportions, stocking position, jacket overlap, skirt occlusion, and full composite. Do not mark it validated or use it as a final rig layer yet.

## 4. Draft part imports

Most other component images are isolated crops, not aligned to the canonical master canvas. Some need halo/speck cleanup. Keep them in `assets/source/drafts/`; do not copy them into `assets/parts/` or `assets/layers/` until the full validation gates pass.

## 5. Validation gates

For every final part:

1. Confirm the file is PNG with a native alpha channel.
2. Reject painted checkerboards, vignettes, glow, black/white matte, and stray pixels outside the part.
3. Confirm exact 1152×1536 dimensions.
4. Confirm full-canvas registration and expected overlap against the master.
5. Confirm hidden underlap at attachment seams.
6. Composite all parts in z-order and visually inspect the full character.
7. Only then move the asset from source drafts into the runtime parts directory.
