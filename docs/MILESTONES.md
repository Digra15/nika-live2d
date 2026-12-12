# NIKA Live2D Milestones

## M0 — Repository and design system
- [x] Independent repository created.
- [x] 47-part target hierarchy documented.
- [x] NIKA palette and character bible documented.
- [x] Asset validation workflow added.
- [ ] Original full-body source and design board imported into Git.
- [ ] Canonical 1152×1536 master image generated from the original source.

## M1 — Layer decomposition
- [ ] Master sheet reviewed and frozen.
- [ ] Batch split availability checked.
- [ ] Back hair, body inner and both arms separated.
- [ ] Face base, brows, eyes, nose and mouth separated.
- [ ] Bangs, side locks and ahoge separated.
- [ ] Jacket torso, skirt and independent accessories separated.
- [ ] Every layer passes native-alpha, dimensions, registration and composite checks.

## M2 — Rig data
- [ ] Deterministic extraction recipe created.
- [ ] `rig.json` schema and pixel pivots defined.
- [ ] Z-order and clipping masks validated.
- [ ] Physics parameters defined for hair, eyes, skirt, sleeves and hanging accessories.

## M3 — Runtime and expression
- [ ] Head/body parameter motion.
- [ ] Eye gaze, blink and eye-jelly movement.
- [ ] AIUEO mouth shapes and expression presets.
- [ ] Idle breathing and secondary motion.

## M4 — QA and packaging
- [ ] Full-body composite matches the reference.
- [ ] Extreme head/body poses tested.
- [ ] No transparent seams, clipping, or disconnected neck.
- [ ] Final pack export and integration adapter tested.
