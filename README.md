# NIKA Live2D

An independent Live2D-style avatar project for **NIKA**, a futuristic anime AI virtual assistant.

## Character identity

- **Name:** NIKA
- **Visual theme:** white, lavender, deep purple, neon violet
- **Style:** anime / futuristic techwear
- **Signature features:** short silver-lavender hair, violet eyes, N-marked audio headset, white-lavender jacket, dark inner suit, pleated techwear skirt, asymmetric legwear, and platform sneakers.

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
rig/                    Rig recipes, schema notes, pivots and physics
motions/                Motion definitions
expressions/            Expression presets
docs/                   Production notes and validation reports
scripts/                Asset validation and build tooling
```

## Layer targets

The initial rig target follows the 47-part anime Live2D hierarchy, adapted for NIKA:

- Back hair, side locks, bangs/crown, ahoge
- Independent neck/body, face base, ears, and nose
- Left/right sclera, iris, highlights, starry overlays, lashes, eyelid creases, closed eyes, and brows
- Mouth cavity, tongue, upper teeth, open/pout/closed mouth shapes
- Inner body, skirt, jacket torso, left/right arms, straps and accessories

See [docs/PART_DECOMPOSITION.md](docs/PART_DECOMPOSITION.md).

## Asset requirements

Every final part should be a full-canvas PNG with real alpha, preserve the master canvas coordinates, contain no painted background or fringe, include enough underlap for animation, and be reviewed in a full composite.

Run:

```bash
npm install
npm run assets:check
```

See [docs/ASSET_PIPELINE.md](docs/ASSET_PIPELINE.md) and [docs/ASSET_INVENTORY.md](docs/ASSET_INVENTORY.md).

## Current status

The repository scaffold and asset-validation tooling are initialized. The supplied 1024×1536 character sheet is the visual master reference, but its original file has not yet been committed here. The image concepts generated during the conversation are not yet imported as repository assets. No 47-part RGBA layer set or final rig exists yet.

The master canvas is configured as 1152×1536, adding 64 px to each horizontal side of the source image without resampling.

## License

The root `LICENSE` is Apache-2.0. It applies to project code and documentation only where the relevant rights holder has chosen that license. It does not automatically license NIKA artwork or third-party references.

See [docs/LICENSING_AND_ATTRIBUTION.md](docs/LICENSING_AND_ATTRIBUTION.md) before publishing assets.
