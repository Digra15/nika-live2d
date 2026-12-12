# NIKA — Character Design Bible

## Identity

- **Name:** NIKA
- **Role:** AI Assistant · Tech Guide · Creative Partner
- **Personality direction:** warm, clever, calm, creative, helpful, solution-oriented
- **Visual style:** anime tech / modern futuristic
- **Signature palette:** white, lavender, violet, charcoal

## Silhouette and appearance

- Short silver-lavender bob haircut with a rounded, layered silhouette.
- Violet eyes with a crystalline/futuristic iris design.
- Dark over-ear headset with violet illuminated details and an N identity mark.
- Small N-shaped hair ornament on the front-side hair.
- Oversized white/light-lavender techwear jacket with purple accents.
- Dark fitted inner top with a high collar and a visible N emblem.
- Dark pleated skirt with violet hem accents and a pale layered inner hem.
- Asymmetric legwear: one long dark thigh-high with violet geometric accents and one shorter dark sock.
- White-lavender chunky sneakers with purple details and N marks.
- Fingerless dark gloves and small metallic outfit hardware.

## Color system

Use [nika-palette.json](nika-palette.json) as the canonical palette:
- White: `#FFFFFF`
- Lavender: `#EDE7FF`
- Violet: `#A855F7`
- Deep violet: `#7C3AED`
- Dark base: `#1F1F2E`
- Secondary dark: `#2F2F3A`
- Neutral grey: `#8A8A9E`

## Facial style

- Anime proportions, large violet eyes.
- Soft pink skin tones and subtle blush.
- Small, minimal anime nose.
- Mouth parts should remain simple and readable at Live2D display size.
- Eye layers should preserve the circular violet iris and its crystal detail.
- Keep sclera white; keep iris and highlights independent.
- Upper and lower eyelashes, eyelid creases, brows, eye highlights, and expression overlays must be separate where the source quality permits.

## Outfit separation

Keep these as separate riggable pieces:
1. Inner body layer (neck, torso inner suit, waist/hips, legs and shoes as required by the chosen rig hierarchy).
2. Jacket torso/front panels.
3. Left sleeve and hand.
4. Right sleeve and hand.
5. Pleated skirt.
6. Skirt straps and pouch accessories.
7. Headset left and right.
8. Hair clip / N emblem accessories.

Do not merge sleeves into jacket torso. Do not merge skirt accessories into the skirt when they are intended to sway independently.

## Animation intent

Initial motion targets:
- Idle breathing and subtle body sway.
- Head X/Y/Z with neck continuity.
- Natural blink and eye look-at.
- Eye jelly movement for iris and highlights.
- Mouth AIUEO shapes for lip-sync.
- Bangs, side locks, back hair and ahoge physics.
- Independent jacket/sleeve follow-through.
- Gentle skirt and hanging accessory sway.

## Source-of-truth hierarchy

1. User-provided full-body front reference: silhouette, proportion, primary outfit, face and overall color balance.
2. User-provided design/reference board: palette, expression directions, front/side/back details and accessory cues.
3. Isolated generated parts: component appearance only, until their canvas position, scale, alpha and visual match are validated.

Do not silently replace a source detail with a generic alternative. Record unresolved mismatches as review notes.
