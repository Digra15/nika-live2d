# NIKA Asset Import Guide

## 1. Source files

Keep an unmodified copy of the owner-provided front reference in `design/nika-master-front.webp`. The reference currently has dimensions **1024×1536** and an opaque near-white background. It is a visual source sheet, not a transparent cutout.

Keep reference boards and generated part drafts in their own directories. Do not overwrite the original source.

## 2. Canonical logical canvas

The project canvas is **1152×1536** (3:4). The 1024×1536 source is placed at x=64, y=0 on a #FEFEFE canvas. This is a pixel-preserving pad operation; the character artwork is not resized.

Generate the logical master with:

```bash
python scripts/prepare_master.py
```

Output: `design/nika-master-canvas.png`.

The padded master is still an opaque reference image. It must not be mistaken for an alpha-transparent character layer.

## 3. Draft part imports

Draft images generated before the master-canvas lock are not rig-ready. They may be stored in `assets/source/drafts/` for visual review, but they must not be copied to `assets/parts/` until:

- Native PNG alpha is verified.
- Painted checkerboard / vignette / background is absent.
- Size is exactly 1152×1536.
- Their location and scale match the canonical master.
- Hidden underlap is sufficient at all deformation seams.
- The full composite is visually compared against the master.

If a generation is recentered, resized, or cropped, regenerate against the canonical master rather than silently using an approximate placement.

## 4. Status definitions

Use the asset inventory statuses consistently:
- `missing`
- `concept_received`
- `needs_cleanup`
- `alpha_unverified`
- `validated`
- `rigged`

Only validated full-canvas assets may enter the deterministic extraction recipe.
