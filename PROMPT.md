# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **140 × 25 pixels** at the default size (157 × 28 at pixel size 8), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry.

The fix is to ask the AI for **pixel art drawn on that exact grid**: big blocks of flat colour, a thick dark outline, a plain background. An image like that converts almost 1 : 1.

Upload your picture to an AI image tool (one that can edit images) with prompt A. No picture? Use prompt B.

## Prompt A: turn my picture into a banner

```
Redraw this image as a pixel-art banner for a tiny in-game profile.

Canvas: exactly 2800 x 500 pixels (ultra-wide 5.6:1). Draw it as if the real canvas were only 140 x 25 pixels, then scale it up 20x with nearest-neighbour, so every "pixel" is a sharp 20 x 20 square block.

Rules:
- Pixel art only: hard square pixels, no anti-aliasing, no blur, no gradients, no dithering, no noise, no texture, no shading patterns.
- Maximum 12 flat colours in the whole image. Every colour area should be large and solid.
- The main subject must be BIG: it fills 90% of the banner height. Keep the face/head and the most recognisable shape; drop small details (fingers, small accessories, background objects).
- Thick 1-pixel (20 px) dark outline around the subject so it separates from the background.
- High contrast: bright, saturated subject on a simple dark background (or dark subject on a light one). No mid-grey on mid-grey.
- Background: one or two flat colours, or wide horizontal bands. Extend it left and right to fill the width; do not stretch the subject.
- Prefer long horizontal runs of the same colour.
- No text, no logos, no borders, no frame, no black bars.
```

## Prompt B: make a banner from scratch

```
Pixel-art banner, exactly 2800 x 500 pixels, drawn on a 140 x 25 pixel grid and scaled up 20x with nearest-neighbour (hard square 20 x 20 blocks).
Subject: [describe it, e.g. "a soldier in a gas mask holding a rifle, facing right"], large, filling 90% of the height, placed [left / center / right].
Background: [e.g. "dark red sky with a black ruined city skyline as flat silhouettes"].
Style: max 12 flat colours, thick dark outline around the subject, high contrast, no gradients, no dithering, no anti-aliasing, no texture, no text, no border.
```

## Settings in the banner maker for these images

- **Auto enhance: off** (the colours are already clean).
- **Smoothing: off**, **Detail: 0.5** or lower.
- Brightness, contrast and colour at **0**.
- Pixel size **9** (the 140 × 25 grid the prompt uses). If you use pixel size 8, change the prompt to "157 x 28 grid, scaled 16x, 2512 x 448 pixels".

## For real photos

Photos will never be 100% sharp at 25 pixels tall. To get the best out of one: keep **Auto enhance** on, use **Zoom** so the face or main shape fills the banner, then move it with **Left ↔ right / Up ↔ down**.
