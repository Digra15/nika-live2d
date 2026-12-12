# NIKA Asset Inventory

Status legend:
- `missing`: no asset concept or source received yet.
- `concept_received`: a visual iteration exists in the conversation, but it has not been imported and validated in this repository.
- `needs_cleanup`: an imported image needs cleanup.
- `alpha_unverified`: PNG alpha/canvas checks have not passed.
- `validated`: true alpha, dimensions, registration, and visual composite were checked.
- `rigged`: integrated into the rig and visually tested.

| Part / Asset | Status | Notes |
|---|---|---|
| Full-body master reference | concept_received | User-provided 1024×1536 WebP; original is not yet committed in this repository |
| Back hair | missing | Needs full-canvas RGBA layer |
| Face base | concept_received | Generated clean blank-face concepts exist in conversation; still cropped, not master-registered |
| Body inner + neck + legs | concept_received | Generated iterations exist in conversation; alpha and canvas lock not verified |
| Jacket torso | concept_received | Two front panels; sleeves and drawstrings are separate; alpha and canvas registration not verified |
| Left arm | concept_received | Sleeve, cuff, glove and hand; alpha and canvas registration not verified |
| Right arm | concept_received | Sleeve, cuff, glove and hand; alpha and canvas registration not verified |
| Pleated skirt | concept_received | NIKA techwear silhouette; alpha and canvas registration not verified |
| Skirt straps / pouch | concept_received | Generated as separate accessory concepts; alpha and canvas registration not verified |
| Bangs + crown | missing | Needs full-canvas RGBA layer |
| Side hair R/L | concept_received | One side-lock concept exists; left/right registration and full back-hair fill still missing |
| Ahoge | concept_received | Prior generated iteration; alpha and placement not verified |
| Eyes: sclera / iris / highlights / lashes | concept_received | Eye drafts exist; two tiny WebP RGBA crops imported to `assets/source/drafts/` (80×36 and 79×51), not final resolution or canvas-registered |
| Brows R/L | concept_received | Iterative outputs exist; alpha and alignment not verified |
| Mouth kit | concept_received | Cavity, tongue, teeth, outline and shape variants exist; alpha and alignment not verified |
| Nose | concept_received | Simple anime nose iterations exist; alpha not verified |
| Ears L/R | concept_received | Pink ear iterations exist; alpha not verified |
| Headset L/R | missing | Needs independent left/right layers |
| Hair clips | concept_received | N-shaped barrette concept; alpha and alignment not verified |
| Expression overlays | concept_received | Star core and crying-glass effect concepts; alpha and alignment not verified |

No layer in this inventory is marked `validated` or `rigged` until native alpha, full-canvas registration, and visual composite checks have been completed.
