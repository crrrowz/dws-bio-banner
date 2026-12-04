# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **137 × 16 pixels** at the default size (155 × 17 at pixel size 8; it was 140 × 25 before the December 2026 game update), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry, and small things like eyes or glasses vanish.

The fix is to ask the AI for **pixel art with big square blocks**, the way old 16-bit game sprites were drawn: big flat colours, a dark outline, and the important details (eyes, glasses, mouth, weapon) **drawn bigger than real life** so they still show at 16 pixels tall.

Upload your picture to an AI image tool (one that can edit images) with prompt A. Fill in the `[MUST-SHOW DETAILS]` line with what matters in your picture. No picture? Use prompt B.

## Why the AI ignores "2740 x 320"

AI image tools (Gemini, ChatGPT and others) only make a few fixed shapes: square, 4:3, 16:9 and at most **21:9**. They ignore an exact size like 2740 x 320 and give you a square or 16:9 picture. The banner is about **8.6 : 1**, much wider than any of those.

So the prompts below ask for **21:9** and put everything that matters in **a thin band across the middle**. Above and below that band is plain background that the banner maker cuts off. In the banner maker choose **Fill (crop)** and drag the box onto the band.

## Prompt A: turn my picture into a banner

```
Redraw this image as pixel art in the style of a 16-bit game sprite.

Aspect ratio 21:9 (the widest you can make).

Composition (very important):
- The picture will be cut down to a thin horizontal strip: only the middle 30% of the height is kept.
- Put the subject and ALL important details inside that middle strip, stretched across the width. Use a close-up of the face (from the forehead to the chin) or a side view, so the subject is wide and short.
- Above and below the strip: only plain background in one flat colour. No details there.

Pixel grid: draw it on a coarse grid of about 140 x 60 big square blocks, so the middle strip is about 16 blocks tall. Every block is a hard square of one flat colour.

MUST-SHOW DETAILS: [e.g. the eyes, the glasses, the tongue, the cup]
- Draw each one bigger than real life, at least 2 x 2 blocks, with strong contrast against what is around it.
- Eyes: a dark block with 1 bright white highlight block.
- Keep at least 1 block of contrasting colour between neighbouring details.

Style rules:
- Hard square pixels only: no anti-aliasing, no blur, no gradients, no dithering, no texture, no noise.
- At most 16 flat colours. Thick dark 1-block outline around the subject.
- High contrast: bright subject on a simple dark background, or the opposite.
- No text, no logos, no frame, no borders.
```

## Prompt B: make a banner from scratch

```
16-bit game sprite style pixel art. Aspect ratio 21:9 (the widest you can make).
Only the middle 30% of the height will be used: draw [describe it, e.g. "a soldier in a gas mask lying behind a rifle, facing right"] wide and short inside that middle strip, across the whole width. Above and below the strip: plain flat background only.
Coarse grid of about 140 x 60 big square blocks (the strip is about 16 blocks tall).
MUST-SHOW DETAILS: [e.g. the gas-mask lenses, the red armband, the rifle], each at least 2 x 2 blocks with strong contrast.
Max 16 flat colours, thick dark outline, no gradients, no dithering, no anti-aliasing, no text, no border.
```

## Settings in the banner maker for these images

- **Detail on busy areas: 1.0 – 1.5** (spends more of the code on the face and small details, less on the background).
- **Smoothing: off** (it erases 1-pixel details like eye highlights and glasses frames).
- **Photo fix: Off**, brightness, contrast and colour at **0** (the colours are already clean).
- **Fit the picture: Fill (crop)**, then drag the box in the picture view onto the middle strip (use Zoom if the strip is thinner than the box).
- Pixel size **9** (16 rows). Pixel size 8 gives 17 rows, 6 gives 23.

## For real photos

Photos will never be 100% sharp at 16 pixels tall. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** so the face fills the banner, then move it with **Left ↔ right / Up ↔ down**.
