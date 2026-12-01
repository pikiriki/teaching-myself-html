# Project 20: Responsive Hero Image

**New concept:** responsive images: `srcset`, `sizes`, `<picture>`, `<source>` and `loading="lazy"`

A phone with a 400-pixel-wide screen doesn't need a 1600-pixel photo. Downloading it wastes data and makes the page slow. Responsive images let the **browser choose** the best file for each device.

---

## The code (key parts)

```html
<img src="https://picsum.photos/id/1015/800/450"
     srcset="https://picsum.photos/id/1015/400/225 400w,
             https://picsum.photos/id/1015/800/450 800w,
             https://picsum.photos/id/1015/1600/900 1600w"
     sizes="(max-width: 600px) 100vw, 800px"
     alt="..." width="800" height="450">

<picture>
  <source srcset="...800/450.webp" type="image/webp">
  <img src="...800/450.jpg" alt="..." width="800" height="450">
</picture>

<img src="..." alt="..." width="800" height="450" loading="lazy">
```

See [index.html](index.html) for the full file.

---

## Theory

### The viewport meta tag

This line is new in `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Without it, phones pretend to be about 980 pixels wide and shrink the whole page. With it, the page uses the phone's real width. Every page from now on should have it. (Project 32 explains `<meta>` tags fully.)

### 1. `srcset` with width descriptors (`w`)

```html
srcset="small.jpg 400w, medium.jpg 800w, large.jpg 1600w"
```

You list the files and their **real widths in pixels** (`400w` = 400 pixels wide). The browser picks one based on screen size, pixel density and even network speed.

### 2. `sizes`: how wide the image will be shown

The browser has to choose an image **before** the page layout is ready, so `sizes` tells it how much space the image will take up:

```html
sizes="(max-width: 600px) 100vw, 800px"
```

Read it as: "If the screen is 600px wide or less, the image fills the full viewport width (`100vw`). Otherwise, it's 800px wide."

- `vw` = viewport width (`100vw` = the full screen width)
- Conditions are checked in order, and the last value is the default.

### 3. `srcset` with density descriptors (`x`)

For an image that's always the same displayed size (like an avatar or logo):

```html
srcset="pug-200.jpg 1x, pug-400.jpg 2x"
```

Retina screens have 2 or 3 physical pixels per CSS pixel. They get the `2x` file, which looks sharp. Normal screens get `1x`.

### 4. `<picture>`: you decide instead of the browser

Use `<picture>` when you need control:

**Modern formats** (WebP and AVIF are much smaller than JPG):

```html
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="...">
</picture>
```

The browser uses the **first `<source>` it supports**. Old browsers fall back to the `<img>`.

**Art direction** (a different crop on different screens):

```html
<source media="(max-width: 600px)" srcset="tall-crop.jpg">
```

A wide landscape banner becomes tiny on a phone, so you can serve a taller crop instead.

**The `<img>` inside `<picture>` is required.** It holds the `alt`, `width` and `height`, and it's what actually shows. `<source>` only changes which file it loads.

### `srcset` or `<picture>`?

| Goal | Use |
|------|-----|
| Same image, different sizes | `<img srcset sizes>` (the browser chooses) |
| Same image, sharper on Retina | `<img srcset="... 1x, ... 2x">` |
| Different formats (AVIF, WebP, JPG) | `<picture>` with `type` |
| Different crops for different screens | `<picture>` with `media` |

### 5. Lazy loading

```html
<img ... loading="lazy">
```

The image only downloads when the user scrolls **near** it. This saves data and speeds up the first load.

- **Don't** lazy-load images at the top of the page (the hero image). They're needed straight away.
- `width` and `height` matter even more here, because they reserve space for images that haven't loaded yet.
- `decoding="async"` lets the browser decode the image without delaying other page content.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Open DevTools → **Network** tab, filter by **Img**, and reload. Which size of the fjord image downloaded?
2. Turn on device mode in DevTools (`Cmd + Shift + M`), choose a phone, and reload with the cache disabled. Which file loads now? Look at the art-direction image too.
3. In the Network tab, check the type of the waterfall image. Was it WebP or JPG?
4. Clear the Network tab, then scroll slowly down to section 5. Watch the lazy images appear in the list as you scroll.
5. Remove the viewport `<meta>` and view the page in device mode. What happens to the text size?
6. Add an AVIF `<source>` to section 3. (Hint: Picsum doesn't serve AVIF, so use a local file converted with an online tool.)

---

## Check yourself

- What does `800w` mean in `srcset`? What about `2x`?
- Why does the browser need `sizes`?
- Why must `<picture>` always contain an `<img>`?
- When would you use `media` on a `<source>`?
- Which images should **not** use `loading="lazy"`?

**Next:** Project 21, Podcast Page (`<audio>`)
