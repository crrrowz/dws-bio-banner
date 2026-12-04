# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **137 × 16 pixels** at the default size (155 × 17 at pixel size 8; it was 140 × 25 before the December 2026 game update), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry, and small things like eyes or glasses vanish.

The fix is to ask the AI for **pixel art with big square blocks**, the way old 16-bit game sprites were drawn: big flat colours, a dark outline, and the important details (eyes, glasses, mouth, weapon) **drawn bigger than real life** so they still show at 16 pixels tall.

Upload your picture to an AI image tool (one that can edit images) with prompt A. Fill in the `[MUST-SHOW DETAILS]` line with what matters in your picture. No picture? Use prompt B. A famous character, or the AI refuses? Use prompt C.

## Why this canvas size

AI image tools make a 2800 x 500 (5.6 : 1) picture well, but often refuse something as wide as the banner (about 8.6 : 1). So the prompt keeps the 2800 x 500 canvas on a 140 x 25 grid, and puts everything that matters in the **middle 16 rows**. The banner maker cuts off the plain rows above and below, so every grid block becomes one banner pixel.

## Prompt A: turn my picture into a banner

```
Redraw this image as a pixel-art banner for a tiny in-game profile, in the style of a 16-bit game sprite.

Canvas: exactly 2800 x 500 pixels (ultra-wide 5.6:1). Draw it as if the real canvas were only 140 x 25 pixels, then scale it up 20x with nearest-neighbour, so every "pixel" is a sharp 20 x 20 square block aligned to the grid.

IMPORTANT: only the middle 16 rows of the 25 will be shown (rows 5 to 20). Put the subject and every important detail inside those middle 16 rows. The top 4 rows and the bottom 5 rows must be plain background only.

MUST-SHOW DETAILS: [e.g. her round glasses, both eyes, the white hair, the shotgun]
These details are the most important part of the image. Every one of them must be clearly readable inside the middle 140 x 16:
- Exaggerate them like a game sprite: draw each detail bigger than it is in real life, at least 2 x 2 grid pixels.
- Eyes: a dark 2-pixel block for each eye with 1 bright white highlight pixel, clearly separated from the skin.
- Glasses: a continuous 1-pixel frame line in a colour that contrasts strongly with the skin (dark frame on light skin, bright frame on dark skin), with lens pixels a different colour from the skin.
- Mouth, nose, eyebrows, hair edge, hands and held objects: simplify to 1-2 strong pixel shapes each, never blended into the surrounding colour.
- Keep at least 1 pixel of contrasting colour between neighbouring details so they do not merge.

Composition:
- Close-up framing: the face (forehead to chin) fills at least 10 of the 16 middle rows, so the face has room for eyes and glasses.
- Subject placed [left / center / right]; extend the background sideways to fill the width. Do not stretch the subject.

Style rules:
- Pixel art only: hard square pixels, no anti-aliasing, no blur, no gradients, no dithering, no noise, no texture.
- Maximum 16 flat colours. Skin, hair, clothes and background each 1-3 colours.
- Thick 1-pixel dark outline around the subject.
- High contrast: bright subject on a simple dark background (or the opposite). No mid-grey on mid-grey.
- Background: one or two flat colours or wide horizontal bands, with no objects that compete with the subject.
- No text, no logos, no borders, no frame, no black bars.
```

## Prompt B: make a banner from scratch

```
16-bit game sprite style pixel-art banner, exactly 2800 x 500 pixels, drawn on a 140 x 25 pixel grid and scaled up 20x with nearest-neighbour (hard square 20 x 20 blocks).
Only the middle 16 rows (rows 5 to 20) will be shown: put the subject and all details there; the top 4 and bottom 5 rows are plain background.
Subject: [describe it, e.g. "a soldier in a gas mask holding a rifle, facing right"], close-up, the face filling at least 10 of the 16 middle rows, placed [left / center / right].
MUST-SHOW DETAILS: [e.g. the gas-mask eye lenses, the red armband, the rifle]. Exaggerate each one to at least 2 x 2 pixels with strong contrast against its surroundings, separated by at least 1 contrasting pixel.
Background: [e.g. "dark red sky with a black ruined city skyline as flat silhouettes"].
Style: max 16 flat colours, thick dark outline, high contrast, no gradients, no dithering, no anti-aliasing, no texture, no text, no border.
```

## Prompt C: a famous character or anything the AI refuses

AI tools refuse to draw film, cartoon and game characters. This prompt asks the AI to invent its **own original character** that keeps only the mood of your picture (size, expression, attitude, colours, setting), and that nobody would mistake for the original.

```
Look at this image only for its mood: the kind of figure (size, build, attitude), the facial expression, the main colours and the setting.
Do NOT draw the character in the image, and do not copy its face, costume, ears, hairstyle or any signature feature. Invent a brand-new original character of your own design that gives the same feeling, fitting a post-apocalyptic survival world. Nobody should be able to recognise the original character in it.
Choose the new character's details yourself, based on what you see: different species or face shape, different signature features, different outfit, keeping only the mood.

Then draw it as a pixel-art banner in the style of a 16-bit game sprite:
Canvas: exactly 2800 x 500 pixels (ultra-wide 5.6:1), drawn as if the real canvas were only 140 x 25 pixels and scaled up 20x with nearest-neighbour (sharp 20 x 20 blocks).
Only the middle 16 rows (rows 5 to 20) will be shown: put the character and all details there; the top 4 and bottom 5 rows are plain background.
Close-up: the face fills at least 10 of the 16 middle rows. Eyes as a dark 2-pixel block with a white highlight pixel; every important detail at least 2 x 2 pixels with strong contrast.
Max 16 flat colours, thick dark outline, high contrast, no gradients, no dithering, no anti-aliasing, no texture, no text, no logos, no border.
```

## Settings in the banner maker for these images

- **Detail on busy areas: 1.0 – 1.5** (spends more of the code on the face and small details, less on the background).
- **Smoothing: off** (it erases 1-pixel details like eye highlights and glasses frames).
- **Sharp pixel art: on** (takes each block's own colour instead of blending neighbours).
- **Photo fix: Off**, brightness, contrast and colour at **0** (the colours are already clean).
- **Fit the picture: Fill (crop)**, box in the middle (Up ↔ down 50%), so the middle 16 rows are used.
- Pixel size **9** (16 rows). Pixel size 8 gives 17 rows, 6 gives 23.

## For real photos

Photos will never be 100% sharp at 16 pixels tall. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** so the face fills the banner, then move it with **Left ↔ right / Up ↔ down**.
