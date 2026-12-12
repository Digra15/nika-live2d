# Asset Pipeline

## Master reference

Use the accepted full-body NIKA reference as the canonical visual reference. Before any part generation or extraction:

1. Preserve the original reference unchanged in `design/`.
2. Place it on the project's logical 3:4 master canvas without resampling the character artwork.
3. Record its dimensions and eye position.
4. Keep a working copy for alignment and comparison only.

## Generation requirements

Each isolated part must be generated against the master image and preserve the full-canvas coordinate lock. The output prompt must specify:

- PNG with a true alpha channel.
- Everything outside the requested part is alpha 0.
- No checkerboard, white/black/grey/green background, vignette, glow, drop shadow, frame, or border.
- No crop, zoom, resize, rotation, or recentering.
- The part must remain at its original position and scale on the master canvas.
- Hidden underlap areas must be painted sufficiently for deformation.

A preview that looks like a checkerboard is not proof of transparency. Inspect the actual alpha channel.

## Validation gates

For every part:

1. Confirm PNG signature; reject JPEG data renamed to .png.
2. Confirm RGBA / native alpha and transparent exterior pixels.
3. Detect and reject painted checkerboard patterns.
4. Check canvas dimensions against the canonical master.
5. Check alpha bounds and opaque overlap against the master.
6. Composite all parts in z-order and inspect seams.
7. Inspect small facial components at enlarged scale.

Regenerate or repair a failed part. Do not mark a layer as rig-ready until every check passes.

## Layering and underlap

- Face base must continue under bangs and facial features.
- Body inner must extend into the neck beneath the jaw.
- Back hair must continue behind shoulders and neck.
- Sleeves overlap the torso at the shoulder pivot.
- Jacket panels overlap the inner suit but remain separate from sleeves.
- Skirt overlaps the pelvis and supports cloth sway.
- Iris discs must be full discs under eyelids and highlights.
- Tongue and teeth are clipped to mouth cavity.

## Generated asset status

Use `docs/ASSET_INVENTORY.md` to record each part's source, dimensions, alpha validation, visual review, and readiness.
