# NIKA Asset Import Guide

## 1. Source files

The draft-import archive prepared for this project contains:
- `design/nika-master-front.webp` — the unmodified user-provided front reference.
- `design/nika-reference-board.webp` — the design board with turnaround, expressions, palette and outfit details.
- `design/nika-master-canvas.png` — the 1152×1536 opaque reference canvas, padded symmetrically from the 1024×1536 front reference without resampling.
- `assets/source/drafts/` — selected component drafts, grouped by category.
- `manifest.json` — image dimensions, alpha statistics, file sizes and SHA-256 hashes.

The archive is a transfer package. Its image files are not yet committed to the remote repository. Extract the archive into the root of a local clone of `Digra15/nika-live2d`, merging the `design/` and `assets/` directories.

## 2. Canonical logical canvas

The project canvas is **1152×1536** (3:4). The original 1024×1536 source is placed at x=64, y=0 on a #FEFEFE canvas. This is a pixel-preserving pad operation; the character artwork is not resized.

To recreate the canvas after placing the original source at `design/nika-master-front.webp`, run:

```bash
python scripts/prepare_master.py
```

Output: `design/nika-master-canvas.png`.

The padded master is still an opaque visual reference. It must not be mistaken for an alpha-transparent character layer.

## 3. Draft part imports

The archive contains individual draft crops generated during the NIKA art workflow. They are **not rig-ready**. Most do not share full-canvas coordinates, and some show edge halos, faint vignettes or stray pixels.

Do not copy them into `assets/parts/` or mark them as validated. Review the archive manifest and regenerate or clean each part against the canonical master before rig extraction.

## 4. Validation gates

For every final part:

1. Confirm the file is a PNG with a native alpha channel.
2. Reject painted checkerboards, vignettes, glow, black/white matte, and stray pixels outside the part.
3. Confirm exact 1152×1536 dimensions.
4. Confirm full-canvas registration and the expected overlap with the master.
5. Confirm hidden underlap at attachment seams.
6. Composite all parts in z-order and visually inspect the complete character.
7. Only then move the asset from source drafts into the runtime parts directory.

## 5. Status definitions

Use the asset inventory statuses consistently:
- `missing`
- `concept_received`
- `needs_cleanup`
- `alpha_unverified`
- `validated`
- `rigged`
