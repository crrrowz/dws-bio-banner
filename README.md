# Dark War Bio Banner Maker

Turn any image into a **pixel-art banner for your Dark War: Survival profile bio**.

Pick a picture, copy the generated code, paste it into the profile text field in the game, and your bio shows the picture in colour. Everything runs in your browser: no install, no account, and your image is never uploaded anywhere.

**Use it online:** `https://<your-username>.github.io/dws-bio-banner/` (see [Hosting it yourself](#hosting-it-yourself))

> Fan-made and unofficial. Not affiliated with, endorsed by or connected to *Dark War: Survival* or its publisher, Florere Game Limited. Game names belong to their owners.

---

## Features

- **Image to bio banner** in one step: choose, drop or paste (Ctrl+V) an image.
- **Live preview** of how the banner will look in the bio field.
- **Fits the game's limit automatically.** The bio field holds about 18,400 characters. The tool spends colour changes where they matter most (faces, edges, colourful areas) and merges flat areas into long runs, then keeps lowering detail until the code fits.
- **Never too wide.** Rows are sized to the bio field, because a row that wraps makes the whole field show up blank.
- **Adjustments:** brightness, contrast, colour strength, detail on busy areas, and smoothing for noisy backgrounds (snow, grain).
- **Tall images:** choose which part of the picture shows.
- **Advanced:** pixel size (6–12), character limit, field width and height, and a compatibility mode.
- **One file, no dependencies.** The whole tool is a single `index.html`.

## How to use

1. Open the tool and choose an image. Wide, simple, high-contrast pictures work best.
2. Adjust brightness, contrast or detail if you like.
3. Press **Copy code**.
4. In Dark War: Survival, open your profile and tap the bio text field.
5. Delete the old text, paste the code and confirm.

**Blank field in game?** The code is too long or too wide. Under **Advanced**, lower the character limit or raise the pixel size.

## Getting the best image

The banner is very wide and short: with the default settings it is **140 × 25 pixels**, an aspect ratio of about **5.6 : 1**. A picture with that shape fills the field with nothing cut off.

[`PROMPT.md`](PROMPT.md) has a ready-made prompt you can give an AI image tool to turn any picture into a 2800 × 500 banner that converts cleanly.

## How it works

The profile field in Dark War: Survival accepts Unity **TextMeshPro rich text**. The tool turns each pixel into a highlighted space:

```
<size=9><mspace=0.5em><line-height=32%><mark=#FF0000>   <mark=#FFD000>  ...<br>...
```

- `<size>`, `<mspace=0.5em>` and `<line-height=32%>` make every space a small square pixel.
- `<mark=#RRGGBB>` followed by spaces paints a run of pixels in one colour. Each colour change costs 14 characters.
- `<br>` starts the next row. Each row ends with an invisible character so trailing spaces are kept.

Each row is split into colour runs with dynamic programming, which trades colour accuracy against the number of runs. The tool then searches for the most detailed result that still fits the character limit.

### Default settings

| Setting | Default |
| --- | --- |
| Pixel size | 9 |
| Character limit | 17,400 (a safety margin below ~18,400) |
| Field width × height | 1010 × 185 |
| Grid at defaults | 140 × 25 pixels |

## Other games

The same rich text works in any text field that renders TextMeshPro tags, so the code may also work in other Unity games' profile or alliance descriptions. This is untested: adjust the field width, height and character limit under **Advanced** for each game.

## Hosting it yourself

The tool is one static HTML file, so GitHub Pages can host it for free:

1. Fork or upload this repository to your GitHub account.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute your tool is live at `https://<your-username>.github.io/dws-bio-banner/`.

You can also download `index.html` and open it in any browser, with no internet needed except for the fonts.

## Contributing

Issues and pull requests are welcome, especially:

- In-game test results for different devices and screen sizes
- Translations
- Text overlay and focus areas (marking parts of the image that need more detail)

## Credits

The output format and encoding approach (highlighted spaces, per-row colour runs fitted to a character budget, and the tested default values) are based on [DWS Banner Maker](https://dws-signature.pages.dev/). Thanks to its author for working out what the game accepts.

## License

[MIT](LICENSE)
