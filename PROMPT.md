# AI image prompt: make a picture that converts perfectly

The bio banner is a tiny grid: **137 × 16 pixels** at the default size (155 × 17 at pixel size 8; it was 140 × 25 before the December 2026 game update), and the code length only allows roughly **one colour change every 4 pixels**. A normal photo has thousands of colours and fine detail, so it turns blurry, and small things like eyes or glasses vanish.

The fix is to ask the AI for **pixel art with big square blocks**, the way old 16-bit game sprites were drawn: big flat colours, a dark outline, and the important details (eyes, glasses, mouth, weapon) **drawn bigger than real life** so they still show at 16 pixels tall.

Upload your picture to an AI image tool (one that can edit images) with prompt A. Fill in the `[MUST-SHOW DETAILS]` line with what matters in your picture. No picture? Use prompt B. A famous character, or the AI refuses? Use prompt C.

## The real problem: the banner is a thin strip

The banner shows about **9 times wider than tall** (16 rows). AI tools like to draw a subject standing in the middle of the picture, tall, with empty space around it. Squeezed into a strip, that subject becomes a few pixels and everything is lost; zooming in cuts it in half.

So the picture must be **composed as a strip from the start**: the subject drawn wide and short (a head close-up turned sideways, lying down, leaning), things placed **side by side**, and the background filling the whole width. The prompts below ask for exactly that, and for whatever shape the AI makes they keep everything in a band across the middle.

## Prompt A: turn my picture into a banner

```
Redraw this image as pixel art in the style of a 16-bit game sprite, made for a very wide, very short banner (9 times wider than tall).

LAYOUT (most important):
- Draw a horizontal band across the vertical middle of the image. The band is as wide as the image and only one third of the image height. Everything goes inside this band. Above and below the band: plain solid background colour, nothing else.
- Compose it like a wide comic strip, left to right. Nothing may stick out above or below the band.
- The main subject must be wide and short: show only the head and shoulders, or the subject lying down, leaning, or seen from the side, so it fits the band's height. Do not draw a tall standing figure.
- Place the other important things NEXT TO the subject, side by side along the width (not above or below it).
- Fill the whole width of the band: extend the background scenery (sky, wall, fire, street, etc.) to the left and right edges. No big empty areas.

PIXEL SIZE:
- The band is exactly 16 big square blocks tall and about 140 blocks wide. Every block is one solid flat colour. Nothing smaller than one block.

MUST-SHOW DETAILS: [e.g. the eyes, the propeller hat, the lollipop]
- Each one at least 2 x 2 blocks, bigger than real life, in a colour that contrasts strongly with what is around it.
- Eyes: a dark 2 x 2 block with a 1-block white highlight.
- 1-block dark outline around the subject and around each must-show detail.

COLOURS (very important):
- Use a small fixed palette of at most 10 colours for the whole picture, and reuse those exact colours everywhere.
- Every part is ONE flat colour: the face/skin one colour, the hair one colour, each piece of clothing one colour, each object one colour. A part may have at most ONE extra darker shade, used only for its outline or one clear shadow shape.
- The background is 1 or 2 flat colours in big simple shapes or wide horizontal bands. No clouds of mixed colours, no small patches, no texture.
- Blocks next to each other inside the same part must be EXACTLY the same colour. No speckles, no single odd blocks, no noise, no slightly different shades.
- Keep the real colours of the subject (skin tone, a red rose, a blue hat), but each as one clean colour.
- Strong contrast between the subject and the background, and between neighbouring parts.

STYLE:
- No gradients, no soft shading, no dithering, no anti-aliasing, no blur, no texture, no noise, no text, no logos, no frame.
```

## Prompt B: make a banner from scratch

```
16-bit game sprite style pixel art for a very wide, very short banner (9 times wider than tall).
Draw everything inside one horizontal band across the vertical middle of the image, as wide as the image and one third of its height; plain solid background above and below the band.
The band is 16 big square blocks tall and about 140 blocks wide; every block one flat colour.
Scene, composed left to right like a comic strip: [describe it, e.g. "a soldier in a gas mask lying behind a rifle, facing right, with a burning truck behind him"]. The subject is wide and short (head close-up, lying, leaning or side view), never a tall standing figure. Fill the whole width with the scene.
MUST-SHOW DETAILS: [e.g. the gas-mask lenses, the red armband, the rifle], each at least 2 x 2 blocks with strong contrast and a 1-block dark outline.
Palette of at most 10 colours reused everywhere; every part ONE flat colour (plus at most one darker shade for its outline); background 1-2 flat colours; blocks inside a part EXACTLY the same colour, no speckles or texture; no gradients, no dithering, no anti-aliasing, no text, no logos, no frame.
```

## Prompt C: a famous character or anything the AI refuses

AI tools refuse to draw film, cartoon and game characters. This prompt asks the AI to invent its **own original character** that keeps only the mood of your picture (size, expression, attitude, colours, setting), and that nobody would mistake for the original.

```
Look at this image only for its mood: the kind of figure (size, build, attitude), the facial expression, the main colours and the setting.
Do NOT draw the character in the image, and do not copy its face, costume, ears, hairstyle or any signature feature. Invent a brand-new original character of your own design that gives the same feeling, fitting a post-apocalyptic survival world. Nobody should be able to recognise the original character in it.

Draw it as 16-bit game sprite pixel art for a very wide, very short banner (9 times wider than tall):
- Everything inside one horizontal band across the vertical middle of the image, as wide as the image and one third of its height; plain solid background above and below.
- The band is 16 big square blocks tall and about 140 blocks wide; every block one flat colour.
- The character is wide and short (head close-up turned sideways, lying, leaning), never a tall standing figure; other things side by side with it; the scene fills the whole width.
- Eyes a dark 2 x 2 block with a white highlight; every important detail at least 2 x 2 blocks with strong contrast and a dark outline.
- Palette of at most 10 colours reused everywhere; every part ONE flat colour (plus at most one darker shade for its outline); background 1-2 flat colours; blocks inside a part EXACTLY the same colour, no speckles or texture; no gradients, no dithering, no anti-aliasing, no text, no logos, no frame.
```

## Settings in the banner maker for these images

- **Detail on busy areas: 1.0 – 1.5** (spends more of the code on the face and small details, less on the background).
- **Smoothing: off** (it erases 1-pixel details like eye highlights and glasses frames).
- **Sharp pixel art: on** (takes each block's own colour instead of blending neighbours).
- **Merge similar colours: 12** (joins almost-equal shades the AI still leaves, so every area becomes one clean colour).
- Pixel size **6** for AI pictures (23 rows, closest to how many blocks the AI really draws).
- **Photo fix: Off**, brightness, contrast and colour at **0** (the colours are already clean).
- **Fit the picture: Fill (crop)**, then drag the box onto the band (and Zoom if the band is thinner than the box).
- Pixel size **9** (16 rows). Pixel size 8 gives 17 rows, 6 gives 23.

## For real photos

Photos will never be 100% sharp at 16 pixels tall. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** so the face fills the banner, then move it with **Left ↔ right / Up ↔ down**.
