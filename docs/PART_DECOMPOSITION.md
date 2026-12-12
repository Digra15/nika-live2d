# NIKA Part Decomposition

This project uses the 47-part target hierarchy from the Langcore NB3 Live2D workflow, adapted to NIKA's outfit and accessories.

| zIndex | Part ID | Group | Purpose |
|---:|---|---|---|
| 0 | back_hair | hair | Rear hair silhouette, filled behind neck and shoulders |
| 1 | ribbon_R | accessory | Optional rear ribbon / hanging hair accessory |
| 2 | arm_R | body | Character-right arm and sleeve, independent shoulder pivot |
| 3 | arm_L | body | Character-left arm and sleeve, independent shoulder pivot |
| 4 | body_inner | body | Neck, inner suit, torso, pelvis, legs |
| 5 | neck_shadow | body | Dynamic jaw shadow clipped to neck |
| 6 | skirt_pleated | body | Pleated skirt with independent cloth sway |
| 7 | jacket_torso | body | Open jacket body panels; sleeves excluded |
| 8 | strap_R | accessory | Independent hanging strap on character-right |
| 9 | strap_L | accessory | Independent hanging strap on character-left |
| 10 | hip_pouch_ribbon_L | accessory | Optional hip pouch and connecting ribbon |
| 11 | headwear_R | accessory | Character-right headset / ear-cup assembly |
| 12 | headwear_L | accessory | Character-left headset / ear-cup assembly |
| 13 | ear_R | head | Character-right ear |
| 14 | ear_L | head | Character-left ear |
| 15 | face_base | head | Earless, featureless face under facial parts |
| 16 | nose | face | Independent nose |
| 17 | eye_R_sclera | face | Character-right eye white / stencil base |
| 18 | eye_L_sclera | face | Character-left eye white / stencil base |
| 19 | eye_R_iris | face | Character-right iris disc |
| 20 | eye_L_iris | face | Character-left iris disc |
| 21 | eye_R_highlight_sub | face | Character-right secondary iris highlight |
| 22 | eye_L_highlight_sub | face | Character-left secondary iris highlight |
| 23 | eye_R_highlight_main | face | Character-right main iris highlight |
| 24 | eye_L_highlight_main | face | Character-left main iris highlight |
| 25 | eye_R_starry | face | Character-right star core overlay |
| 26 | eye_L_starry | face | Character-left star core overlay |
| 27 | eye_R_lashes_lower | face | Character-right lower lash |
| 28 | eye_L_lashes_lower | face | Character-left lower lash |
| 29 | eye_R_lashes_upper | face | Character-right upper lash |
| 30 | eye_L_lashes_upper | face | Character-left upper lash |
| 31 | eye_R_crease | face | Character-right eyelid crease |
| 32 | eye_L_crease | face | Character-left eyelid crease |
| 33 | eye_R_closed | face | Character-right closed-eye shape |
| 34 | eye_L_closed | face | Character-left closed-eye shape |
| 35 | mouth_cavity | face | Mouth interior stencil base |
| 36 | mouth_tongue | face | Independent tongue |
| 37 | mouth_teeth | face | Flat anime upper teeth |
| 38 | mouth_lip_open | face | Open A/I/E mouth lip outline |
| 39 | mouth_pout | face | Rounded O/U mouth |
| 40 | mouth_closed | face | Simple closed-mouth line |
| 41 | brow_R | face | Character-right eyebrow |
| 42 | brow_L | face | Character-left eyebrow |
| 43 | hair_side_R | hair | Character-right framing side locks |
| 44 | hair_side_L | hair | Character-left framing side locks |
| 45 | hair_bangs | hair | Front bangs and crown |
| 46 | ahoge | hair | Independent ahoge spring |

## NIKA-specific notes

- The headset is part of the character identity. Keep left and right ear-cups independently deformable if the source layers support this.
- Keep the white-lavender jacket torso separate from both arm sleeves. The jacket panels are open and must not merge into the inner suit or arms.
- Keep the drawstrings, skirt straps, pouch, and hair clips as independent accessories when those assets are supplied and validated.
- NIKA's iris palette is violet/lavender. Do not use blue-channel-only heuristics to separate iris from sclera.
- Use an anime-simple nose and mouth; do not over-render these micro-parts.
- Preserve asymmetrical legwear: one dark thigh-high with violet chevrons and one shorter dark sock/leg warmer.

This is a target hierarchy. A missing source layer must be reported, not silently fabricated or marked as complete.
