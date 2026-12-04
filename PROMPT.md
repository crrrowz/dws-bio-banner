# AI image prompt: make a picture that converts perfectly

**Most people only need Prompt A.** Upload your picture to an AI image tool (Gemini, ChatGPT, …) together with Prompt A, and replace the example in the `MUST-SHOW DETAILS` line with the 3 or 4 most important things of your picture.

| Prompt | Use it when |
|---|---|
| **A** | You have a picture (a photo, a drawing, a pet, yourself). **Start here.** |
| B | You have no picture and want the AI to draw a scene you describe. |
| C | The AI refuses your picture because it is a film, cartoon or game character. |

AI tools make this 2800 x 500 (5.6 : 1) canvas well. The banner is even wider (about 8.6 : 1); the banner maker handles that (see the settings below).

## Prompt A: turn my picture into a banner

Tested in game: this gives very clear banners.

```
Redraw this image as a pixel-art banner for a tiny in-game profile, in the style of a 16-bit game sprite.

Canvas: exactly 2800 x 500 pixels (ultra-wide 5.6:1). Draw it as if the real canvas were only 140 x 25 pixels, then scale it up 20x with nearest-neighbour, so every "pixel" is a sharp 20 x 20 square block aligned to the grid.

MUST-SHOW DETAILS: [e.g. her round glasses, both eyes, the white hair, the shotgun]
These details are the most important part of the image. Every one of them must be clearly readable at 140 x 25:
- Exaggerate them like a game sprite: draw each detail bigger than it is in real life, at least 2 x 2 grid pixels.
- Eyes: a dark 2-pixel block for each eye with 1 bright white highlight pixel, clearly separated from the skin.
- Glasses: a continuous 1-pixel frame line in a colour that contrasts strongly with the skin (dark frame on light skin, bright frame on dark skin), with lens pixels a different colour from the skin.
- Mouth, nose, eyebrows, hair edge, hands and held objects: simplify to 1-2 strong pixel shapes each, never blended into the surrounding colour.
- Keep at least 1 pixel of contrasting colour between neighbouring details so they do not merge.

Composition:
- Close-up framing: head and upper body. The head must fill at least 60% of the banner height (15 of the 25 pixels) so the face has room for eyes and glasses.
- Subject placed [left / center / right]; extend the background sideways to fill the width. Do not stretch the subject.

Style rules:
- Pixel art only: hard square pixels, no anti-aliasing, no blur, no gradients, no dithering, no noise, no texture.
- Maximum 16 flat colours. Skin, hair, clothes and background each 1-3 colours.
- Thick 1-pixel dark outline around the subject.
- High contrast: bright subject on a simple dark background (or the opposite). No mid-grey on mid-grey.
- Background: one or two flat colours or wide horizontal bands, with no objects that compete with the subject.
- No text, no logos, no borders, no frame, no black bars.
```

**If the colours come out noisy** (a face or a background made of many slightly different shades), add this line at the end:

```
Colours: each part (skin, hair, each piece of clothing, each object, the sky, the ground) is ONE flat colour plus at most one darker shade for its outline or a single shadow shape. Blocks inside the same part are EXACTLY the same colour: no speckles, no odd single blocks, no slightly different shades.
```

## Prompt B: make a banner from scratch

```
16-bit game sprite style pixel-art banner, exactly 2800 x 500 pixels, drawn on a 140 x 25 pixel grid and scaled up 20x with nearest-neighbour (hard square 20 x 20 blocks).
Subject: [describe it, e.g. "a soldier in a gas mask holding a rifle, facing right"], close-up, head filling at least 60% of the height, placed [left / center / right].
MUST-SHOW DETAILS: [e.g. the gas-mask eye lenses, the red armband, the rifle]. Exaggerate each one to at least 2 x 2 pixels with strong contrast against its surroundings, separated by at least 1 contrasting pixel.
Background: [e.g. "dark red sky with a black ruined city skyline as flat silhouettes"].
Style: max 16 flat colours, thick dark outline, high contrast, no gradients, no dithering, no anti-aliasing, no texture, no text, no border.
```

## Prompt C: a famous character or anything the AI refuses

AI tools refuse to draw film, cartoon and game characters. This prompt asks the AI to invent its **own original character** that keeps only the mood of your picture, and that nobody would mistake for the original.

```
Look at this image only for its mood: the kind of figure (size, build, attitude), the facial expression, the main colours and the setting.
Do NOT draw the character in the image, and do not copy its face, costume, ears, hairstyle or any signature feature. Invent a brand-new original character of your own design that gives the same feeling, fitting a post-apocalyptic survival world. Nobody should be able to recognise the original character in it.

Then draw it as a pixel-art banner in the style of a 16-bit game sprite:
Canvas: exactly 2800 x 500 pixels (ultra-wide 5.6:1), drawn as if the real canvas were only 140 x 25 pixels and scaled up 20x with nearest-neighbour (sharp 20 x 20 blocks).
Close-up framing: head and upper body, the head filling at least 60% of the height. Eyes as a dark 2-pixel block with a white highlight pixel; every important detail at least 2 x 2 pixels with strong contrast.
Max 16 flat colours, thick dark 1-pixel outline, high contrast, simple background of one or two flat colours, no gradients, no dithering, no anti-aliasing, no texture, no text, no logos, no border.
```

## Settings in the banner maker for these pictures

- **Fit the picture: Fill (crop)**, then drag the box (or **Up ↔ down**) so the face is inside it. The chest at the bottom is what gets cut. Or **Whole picture** if you want everything, with the sides filled in.
- **Sharp pixel art: on** (takes each block's own colour instead of blending neighbours).
- **Merge similar colours: 12**.
- **Pixel size 6** (23 rows, keeps the most detail). 9 also works (16 rows).
- **Photo fix: Off**, **Smoothing: off**, **Detail on busy areas: 1.0 – 1.5**.

## For real photos

Photos will never be 100% sharp at this size. To get the best out of one: pick the **Photo fix** mode that matches it (Dark, Bright or Dull photo, or Auto), raise **Detail** to about 1.2, turn **Smoothing** off, and use **Zoom** and **Tilt** so the face fills the banner, then drag the box.
