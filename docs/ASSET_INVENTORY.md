# NIKA Asset Inventory

Status legend:
- `missing`: no suitable source concept received yet.
- `concept_received`: a visual iteration exists; it is available in the local draft-import archive but is not yet committed to this repository or validated.
- `needs_cleanup`: an imported image has visible fringe, halo, specks or other cleanup needs.
- `alpha_unverified`: native transparency has not been technically checked.
- `validated`: true alpha, dimensions, registration, underlap, and visual composite have passed.
- `rigged`: integrated into the rig and visually tested.

| Part / Asset | Status | Notes |
|---|---|---|
| Full-body master reference | concept_received | User-provided 1024×1536 WebP; available in the draft-import bundle, not yet committed to this repository |
| Design reference board | concept_received | Contains turnaround, expressions, color palette, and outfit details; available in the draft-import bundle |
| Back hair | missing | Needs full-canvas RGBA layer with complete underlap behind neck and shoulders |
| Face base | concept_received | Blank earless face candidates exist; crop alignment and stray-pixel cleanup still required |
| Body inner + neck + legs | concept_received | 1024×1536 RGBA candidate plus new 1152×1536 estimated-fit candidate in the draft bundle; native alpha is confirmed on the new test, but body proportions and master registration need visual review |
| Jacket torso | needs_cleanup | Separate front-panel candidate exists; fringe and canvas registration require review |
| Left arm | needs_cleanup | Sleeve, cuff, glove and hand candidate exists; edge cleanup and registration required |
| Right arm | needs_cleanup | Sleeve, cuff, glove and hand candidate exists; edge cleanup and registration required |
| Pleated skirt | needs_cleanup | NIKA techwear silhouette exists; edge halo and registration require review |
| Skirt straps / pouch | concept_received | Separate strap and pouch concepts exist; each still needs isolated, registered output |
| Bangs + crown | needs_cleanup | Hair cap/bangs concept exists; edge specks and alignment need cleanup |
| Side hair R/L | concept_received | One side-lock candidate exists; opposite side and back-hair fill remain missing |
| Ahoge | concept_received | Prior generated iteration exists; alpha and placement not verified |
| Eyes: sclera / iris / highlights / lashes | concept_received | Individual candidates exist; most are crops and must be regenerated/registered to the master |
| Brows R/L | concept_received | Candidate shapes exist; left/right alignment and alpha review required |
| Mouth kit | concept_received | Cavity, tongue, teeth, outline and vowel variants exist; alignment and compositing not verified |
| Nose | concept_received | Simple anime nose candidate exists; alpha and placement not verified |
| Ears L/R | concept_received | Pink ear candidate exists; opposite side and placement not verified |
| Headset L/R | missing | Needs separate left/right headphone and ear-cup parts |
| Hair clips | concept_received | N-shaped barrette concept exists; transparency and placement not verified |
| Expression overlays | concept_received | Star-core and glassy-crying overlays exist; alpha and alignment not verified |

The draft-import ZIP contains 25 component concepts. No part is marked `validated` or `rigged` until native alpha, full-canvas registration, underlap, and final composite checks have passed.
