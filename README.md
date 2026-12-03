# Dark War Bio Banner Maker

Turn any image into a **pixel-art banner** for your **Dark War: Survival** profile bio.

### ▶ [Open the tool](https://crrrowz.github.io/dws-bio-banner/)

### ▶ [Duel Planner](https://crrrowz.github.io/dws-bio-banner/duel.html)

What to use today and what to **save for tomorrow** in the Alliance Duel, with a countdown to reset and a one-tap message for your alliance chat.

Both tools are free, no download, no sign-up. It runs in your browser, and your image never leaves your device. English and Arabic.

---

## How to use

1. **[Open the tool](https://crrrowz.github.io/dws-bio-banner/)** and choose a picture.
2. Press **Copy code**.
3. In the game, open your profile, tap the bio, delete the old text, **paste**, and confirm.

That's it.

**Bio shows up blank?** The code is too long or too wide. Open **Advanced** and lower the character limit, or raise the pixel size.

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

<details>
<summary><b>Updating the Duel Planner list</b></summary>

The planner reads its list from [`data/duel.json`](data/duel.json), so nobody needs to touch the code. If the game changes a duel day, edit that file on GitHub (pencil icon), change the `use` / `keep` lists or add a new item under `items`, and commit. Every open page picks up the change within an hour, or right away on refresh.

- `use`: what scores on that day.
- `keep`: what to save the day before, for that day.
- `icon`: one of `radar bolt hammer flask medal shard ticket train core chest truck mask wrench hero gear paw swords heal shield clock moon gather`.

</details>

## بالعربي

**[مخطط المبارزة](https://crrrowz.github.io/dws-bio-banner/duel.html)**: شنو تستخدم اليوم وشنو تحتفظ بيه لباچر، ويا رسالة جاهزة لشات التحالف.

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
