# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **137 × 16 pixels** at the default size (155 × 17 at pixel size 8; it was 140 × 25 before the December 2026 game update), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry, and small things like eyes or glasses vanish.

The fix is to ask the AI for **pixel art with big square blocks**, the way old 16-bit game sprites were drawn: big flat colours, a dark outline, and the important details (eyes, glasses, mouth, weapon) **drawn bigger than real life** so they still show at 16 pixels tall.

Upload your picture to an AI image tool (one that can edit images) with prompt A. Fill in the `[MUST-SHOW DETAILS]` line with what matters in your picture. No picture? Use prompt B.

## Why the AI ignores "2740 x 320"

AI image tools (Gemini, ChatGPT and others) only make a few fixed shapes: square, 4:3, 16:9 and at most **21:9**. They ignore an exact size like 2740 x 320 and give you a square or 16:9 picture. The banner is about **8.6 : 1**, much wider than any of those.

So the prompts below ask for **21:9** and put everything that matters in **a thin band across the middle**. Above and below that band is plain background that the banner maker cuts off. In the banner maker choose **Fill (crop)** and drag the box onto the band.

## Prompt A: redraw my picture for the banner (same idea, made to convert perfectly)

The AI may change the pose and layout. It keeps the idea and the look of your picture, but redraws it so every detail survives at 16 pixels tall.

```
Use this image only as the idea. Re-create it from scratch as a new picture made for a tiny 16-pixel-tall game banner. Keep who/what it is, the colours and the mood. You may change the pose and layout so it fits a wide, short strip.

Size and layout:
- Aspect ratio 21:9 (the widest you can make).
- Only a thin strip across the middle (about 30% of the height) will be used. Put EVERYTHING inside that strip, spread across the full width. Above and below it: one plain flat background colour, nothing else.
- Make the subject wide and short: a close-up of the face (forehead to chin), a side view, or the subject lying or leaning, with the key objects placed next to it.

Pixel grid (most important):
- Draw ONLY with big square blocks, as if the strip were exactly 16 blocks tall and 137 blocks wide. Each block is one solid flat colour.
- No detail smaller than one block. Nothing in between blocks.

Make it readable at that tiny size:
- MUST-SHOW DETAILS: [e.g. the eyes, the nose, the pink tongue, the cup]. Draw each one bigger than real life, at least 2 x 2 blocks, in a colour that strongly contrasts with what is around it.
- Eyes: a dark 2 x 2 block with 1 white highlight block.
- A 1-block dark outline around the subject and around each must-show detail.
- Use at most 10 colours in the whole picture.
- Big areas of the same colour, and long horizontal runs of the same colour. No single stray blocks except eye highlights.
- Bright subject on a simple dark background, or dark subject on a bright one.

Never: gradients, shading with many tones, dithering, anti-aliasing, blur, texture, noise, text, logos, frames or borders.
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
- **Sharp pixel art: on** (takes each block's own colour instead of blending neighbours).
- **Photo fix: Off**, brightness, contrast and colour at **0** (the colours are already clean).
- **Fit the picture: Fill (crop)**, then drag the box in the picture view onto the middle strip (use Zoom if the strip is thinner than the box).
- Pixel size **9** (16 rows). Pixel size 8 gives 17 rows, 6 gives 23.

## For real photos

Photos will never be 100% sharp at 16 pixels tall. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** so the face fills the banner, then move it with **Left ↔ right / Up ↔ down**.
