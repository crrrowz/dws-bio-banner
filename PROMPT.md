# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **137 × 16 pixels** at the default size (155 × 17 at pixel size 8; it was 140 × 25 before the December 2026 game update), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry, and small things like eyes or glasses vanish.

The fix is to ask the AI for **pixel art drawn on that exact grid**, the way old 16-bit game sprites were drawn: big flat colours, a dark outline, and the important details (eyes, glasses, mouth, weapon) **drawn bigger than real life** so they still show at 16 pixels tall.

Upload your picture to an AI image tool (one that can edit images) with prompt A. Fill in the `[MUST-SHOW DETAILS]` line with what matters in your picture. No picture? Use prompt B.

## Prompt A: turn my picture into a banner

```
Redraw this image as a pixel-art banner for a tiny in-game profile, in the style of a 16-bit game sprite.

Canvas: exactly 2740 x 320 pixels (ultra-wide 8.6:1). Draw it as if the real canvas were only 137 x 16 pixels, then scale it up 20x with nearest-neighbour, so every "pixel" is a sharp 20 x 20 square block aligned to the grid.

MUST-SHOW DETAILS: [e.g. her round glasses, both eyes, the white hair, the shotgun]
These details are the most important part of the image. Every one of them must be clearly readable at 137 x 16:
- Exaggerate them like a game sprite: draw each detail bigger than it is in real life, at least 2 x 2 grid pixels.
- Eyes: a dark 2-pixel block for each eye with 1 bright white highlight pixel, clearly separated from the skin.
- Glasses: a continuous 1-pixel frame line in a colour that contrasts strongly with the skin (dark frame on light skin, bright frame on dark skin), with lens pixels a different colour from the skin.
- Mouth, nose, eyebrows, hair edge, hands and held objects: simplify to 1-2 strong pixel shapes each, never blended into the surrounding colour.
- Keep at least 1 pixel of contrasting colour between neighbouring details so they do not merge.

Composition:
- Close-up framing: head and upper body. The head must fill at least 60% of the banner height (10 of the 16 pixels) so the face has room for eyes and glasses.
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
16-bit game sprite style pixel-art banner, exactly 2740 x 320 pixels, drawn on a 137 x 16 pixel grid and scaled up 20x with nearest-neighbour (hard square 20 x 20 blocks).
Subject: [describe it, e.g. "a soldier in a gas mask holding a rifle, facing right"], close-up, head filling at least 60% of the height, placed [left / center / right].
MUST-SHOW DETAILS: [e.g. the gas-mask eye lenses, the red armband, the rifle]. Exaggerate each one to at least 2 x 2 pixels with strong contrast against its surroundings, separated by at least 1 contrasting pixel.
Background: [e.g. "dark red sky with a black ruined city skyline as flat silhouettes"].
Style: max 16 flat colours, thick dark outline, high contrast, no gradients, no dithering, no anti-aliasing, no texture, no text, no border.
```

## Settings in the banner maker for these images

- **Detail on busy areas: 1.0 – 1.5** (spends more of the code on the face and small details, less on the background).
- **Smoothing: off** (it erases 1-pixel details like eye highlights and glasses frames).
- **Photo fix: Off**, brightness, contrast and colour at **0** (the colours are already clean).
- Pixel size **9** (the 137 × 16 grid the prompt uses). If you use pixel size 8, change the prompt to "155 x 17 grid, scaled 20x, 3100 x 340 pixels" and "10 of the 17 pixels".

## For real photos

Photos will never be 100% sharp at 16 pixels tall. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** so the face fills the banner, then move it with **Left ↔ right / Up ↔ down**.
