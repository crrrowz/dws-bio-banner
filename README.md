# Dark War Bio Banner Maker

Made by **crrowz**.

Turn any image into a **pixel-art banner** for your **Dark War: Survival** profile bio.

### ▶ [Open the tool](https://crrrowz.github.io/dws-bio-banner/)

Free, no download, no sign-up. It runs in your browser, and your image never leaves your device. English and Arabic.

---

## How to use

1. **[Open the tool](https://crrrowz.github.io/dws-bio-banner/)** and choose a picture.
2. Press **Copy code**.
3. In the game, open your profile, tap the bio, delete the old text, **paste**, and confirm.

That's it.

**Bio shows up blank?** The code is too long or too wide. Open **Advanced** and lower the character limit, or raise the pixel size.

## Tips for a great banner

- The bio is **very wide and short** (about **9 : 1** since the December 2026 game update). Wide pictures fill it best.
- Big shapes and strong colours look better than small details.
- **Best results:** ask an AI image tool for *pixel art on the 137 × 16 grid* with the prompt in **[PROMPT.md](PROMPT.md)**. Those images convert almost perfectly.
- Using a photo? pick a **Photo fix** mode (Auto, Dark, Bright or Dull photo) and use **Zoom** so the face or main shape fills the banner.

## Features

- **Game-accurate preview:** the preview draws the code the way the game does (field size, row spacing, the overlapping colour blocks, wrapping, hidden rows), measured from in-game screenshots.
- **Two modes at the top:** *New banner from a picture* and *Check or fix a code*. Same preview, settings and code box in both.
- **Check or fix a banner code:** paste any code to see a preview and a list of problems (old row spacing, too many rows, too wide, too long). *Fix problems* repairs them with the settings above. Old codes from before the December 2026 game update show only one line until fixed.
- **Photo fix modes:** Off, Auto, Dark photo, Bright photo, Dull photo.
- **Recommended values** shown under every Advanced setting, with a *Reset everything to recommended* button.

- Live preview of how it will look in your bio
- Automatically fits the game's ~18,400 character limit
- Rows sized to the bio field, so it never breaks
- Brightness, contrast, colour and detail controls
- Choose which part of a tall picture shows
- English / العربية

---

<details>
<summary><b>How it works (for developers)</b></summary>

The bio field accepts Unity **TextMeshPro rich text**. Each pixel is a highlighted space:

```
<size=9><mspace=0.5em><line-height=32%><mark=#FF0000>   <mark=#FFD000>  ...<br>...
```

- `<mspace=0.5em>` and `<line-height=32%>` turn each space into a square pixel.
- `<mark=#RRGGBB>` plus spaces paints a run of pixels. Each colour change costs 14 characters.
- `<br>` starts the next row.

Each row is split into colour runs with dynamic programming, spending more colour changes on edges and colourful areas. The tool then picks the most detailed result that fits the character limit.

| Setting | Default |
| --- | --- |
| Pixel size | 9 |
| Character limit | 17,400 (safety margin below ~18,400) |
| Field size | fixed, measured from the game (text area 1002 × 139 units) |
| Grid | 137 × 16 pixels (row spacing automatic, written in em so pixels stay square at every size) |

The whole tool is one file, [`index.html`](index.html), with no dependencies. To run your own copy, fork this repo and turn on **Settings → Pages → Deploy from a branch → `main`**.

It may also work in other Unity games that render TextMeshPro rich text in profile or alliance descriptions. This is untested; adjust the field size and limit under **Advanced**.

</details>

## بالعربي

أداة مجانية تحوّل أي صورة لبانر ملوّن بوصف حسابك بلعبة **Dark War: Survival**.

1. **[افتح الأداة](https://crrrowz.github.io/dws-bio-banner/)** واختار صورة.
2. اضغط **انسخ الكود**.
3. باللعبة افتح بروفايلك، واضغط على الوصف، وامسح القديم، والصق الكود وأكّد.

إذا الوصف طلع فارغ: افتح **متقدم** ونزّل الحد الأقصى للأحرف، أو كبّر حجم البكسل.

---

## Contributing

Ideas, in-game test results and translations are welcome. Open an issue or a pull request.

## Credits


The output format and encoding approach are based on [DWS Banner Maker](https://dws-signature.pages.dev/). Thanks to its author for working out what the game accepts.

## Disclaimer

Fan-made and unofficial. Not affiliated with *Dark War: Survival* or its publisher, Florere Game Limited.

## License

[MIT](LICENSE)
