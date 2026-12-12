# NIKA Live2D

An independent Live2D-style avatar project for **NIKA**, a futuristic anime AI virtual assistant.

## Character identity

- **Name:** NIKA
- **Visual theme:** white, lavender, deep purple, neon violet
- **Style:** anime / futuristic techwear
- **Signature features:** short silver-lavender hair, violet crystal-like eyes, N-marked audio headset, white-lavender jacket, dark inner suit, pleated techwear skirt, asymmetric legwear, and platform sneakers.

## Project goals

1. Build a clean, layered character asset set for animation.
2. Keep facial features, hair, clothing, and accessories independently editable.
3. Create a reproducible image validation and rig-pack pipeline.
4. Develop facial expressions, mouth shapes, eye states, and secondary motion.
5. Keep the character implementation independent from any one Studio, while allowing future adapters.

## Repository layout

```text
design/                 Character references and visual decisions
assets/
  source/               Original source art and approved references
  layers/               Layered transparent PNG outputs
  parts/                Validated cropped part assets
  accessories/          Independent accessory assets
rig/
  recipes/              Deterministic extraction / composition scripts
  schema/               Rig schema notes and examples
model/                  Exported model files (when available)
motions/                Motion definitions
expressions/            Expression presets
docs/                   Production notes and validation reports
scripts/                Asset validation and build tooling
```

## Layer targets

The initial rig target follows a 47-part anime Live2D hierarchy, adapted for NIKA:

- Back hair, side locks, bangs/crown, ahoge
- Independent neck/body, face base, ears, and nose
- Left/right sclera, iris, highlights, starry overlays, lashes, eyelid creases, closed eyes, and brows
- Mouth cavity, tongue, upper teeth, open/pout/closed mouth shapes
- Inner body, skirt, jacket torso, left/right arms, straps and accessories

The target part map is documented in [docs/PART_DECOMPOSITION.md](docs/PART_DECOMPOSITION.md).

## Asset requirements

Every final part should:

- Be a PNG with a **real alpha channel** (transparent exterior pixels).
- Preserve the same master canvas coordinates until validated extraction.
- Contain no painted checkerboard, matte, vignette, halo, or background.
- Include enough underlap for movement at its attachment seams.
- Be visually checked against the assembled master reference.

See [docs/ASSET_PIPELINE.md](docs/ASSET_PIPELINE.md).

## Current status

This repository is initialized. The supplied full-body character sheet is a visual master reference, not yet a decomposed and validated layered rig. Individual generated assets must be normalized and validated before rigging.

## License

The repository currently uses Apache-2.0 for project code and documentation, as selected when the repository was created. Character artwork and third-party reference materials must be tracked with their own rights and attribution; the code license does **not** automatically relicense art assets.

Do not publish generated or sourced artwork under a license unless the relevant rights holder has authorized that license.
