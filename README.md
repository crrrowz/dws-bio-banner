# Dark War: Survival Tools

Free tools for **Dark War: Survival** players and alliances. Made by **crrowz**.

### ▶ [Duel Planner](https://crrrowz.github.io/dws-bio-banner/duel.html)

What to use **today** and what to **save for tomorrow** in the Alliance Duel, with a reset countdown, a one-tap message for alliance chat, and **gift codes that update automatically**.

### ▶ [Bio Banner Maker](https://crrrowz.github.io/dws-bio-banner/)

Turn any image into a **pixel-art banner** for your profile bio.

Both are free, no download, no sign-up. It runs in your browser, and your image never leaves your device. English and Arabic.

---

## Bio Banner Maker: how to use

1. **[Open the tool](https://crrrowz.github.io/dws-bio-banner/)** and choose a picture.
2. Press **Copy code**.
3. In the game, open your profile, tap the bio, delete the old text, **paste**, and confirm.

That's it.

**Bio shows up blank?** The code is too long or too wide. Open **Advanced** and lower the character limit, or raise the pixel size.

## Duel Planner

- **Switches day by itself** at server reset (pick your server's time zone once).
- **Today / Save tonight** cards with a clear icon for every item.
- **Copy message** button: a ready list for your alliance chat, in English or Arabic.
- **Gift codes** collected automatically every 6 hours from public code lists, with a button to the official Gift Center.

The duel list lives in [`data/duel.json`](data/duel.json). If the game changes a day, edit that file on GitHub and every open page updates within an hour. Gift codes are written to [`data/live.json`](data/live.json) by a GitHub Action ([`update-live.yml`](.github/workflows/update-live.yml)).

## Tips for a great banner

- The bio is **very wide and short** (about **5.6 : 1**). Wide pictures fill it best.
- Big shapes and strong colours look better than small details.
- Want to reshape a picture first? Give an AI image tool the prompt in **[PROMPT.md](PROMPT.md)**.

## Features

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
| Field size | 1010 × 185 |
| Grid | 140 × 25 pixels |

The whole tool is one file, [`index.html`](index.html), with no dependencies. To run your own copy, fork this repo and turn on **Settings → Pages → Deploy from a branch → `main`**.

It may also work in other Unity games that render TextMeshPro rich text in profile or alliance descriptions. This is untested; adjust the field size and limit under **Advanced**.

</details>

## بالعربي

**[مخطط المبارزة](https://crrrowz.github.io/dws-bio-banner/duel.html)**: شنو تستخدم اليوم وشنو تحتفظ بيه لباچر، ويا رسالة جاهزة لشات التحالف، وأكواد هدايا تتحدث أوتوماتيكياً.

أداة مجانية تحوّل أي صورة لبانر ملوّن بوصف حسابك بلعبة **Dark War: Survival**.

1. **[افتح الأداة](https://crrrowz.github.io/dws-bio-banner/)** واختار صورة.
2. اضغط **انسخ الكود**.
3. باللعبة افتح بروفايلك، واضغط على الوصف، وامسح القديم، والصق الكود وأكّد.

إذا الوصف طلع فارغ: افتح **متقدم** ونزّل الحد الأقصى للأحرف، أو كبّر حجم البكسل.

---

## Contributing

Ideas, in-game test results and translations are welcome. Open an issue or a pull request.

## Credits

Icons by [game-icons.net](https://game-icons.net/), licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).


The output format and encoding approach are based on [DWS Banner Maker](https://dws-signature.pages.dev/). Thanks to its author for working out what the game accepts.

## Disclaimer

Fan-made and unofficial. Not affiliated with *Dark War: Survival* or its publisher, Florere Game Limited.

## License

[MIT](LICENSE)
