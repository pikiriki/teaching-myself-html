# Project 18: Photo Gallery

**New concept:** `<figure>` and `<figcaption>`

In Project 09, an image and its caption were separate elements with no connection. `<figure>` groups content with its caption, so browsers and screen readers know they belong together.

---

## The code (key parts)

```html
<figure>
  <img src="https://picsum.photos/id/1015/600/400"
       alt="A deep blue fjord winding between tall rocky cliffs"
       width="600" height="400">
  <figcaption>A fjord seen from the top of a cliff.</figcaption>
</figure>

<figure>
  <figcaption>Figure 1: The skeleton of every HTML page.</figcaption>
  <pre><code>...</code></pre>
</figure>

<figure>
  <blockquote><p>The power of the Web is in its universality.</p></blockquote>
  <figcaption>&mdash; Tim Berners-Lee</figcaption>
</figure>
```

See [index.html](index.html) for the full file.

---

## Theory

### `<figure>`

A `<figure>` is **self-contained content** that's referred to from the main text, but could be moved elsewhere (to an appendix, the side of the page or the next page) without breaking the flow. Think of the "Figure 3" boxes in a textbook.

It can hold:
- Images and photos
- Diagrams and charts
- Code samples
- Quotes
- Videos, audio and tables

### `<figcaption>`

- The caption for its figure.
- It must be the **first or last** child of the `<figure>`.
- Only **one** per figure.
- It can contain inline elements: links, `<em>`, `<time>` and so on.

Screen readers announce the caption together with the figure's content.

### `alt` vs `<figcaption>`: they do different jobs

| | `alt` | `<figcaption>` |
|---|-------|----------------|
| Who sees it | Only people who **can't** see the image | **Everyone** |
| What it does | **Replaces** the image | **Adds** to the image |
| Content | What the image shows | Context: title, credit, date, explanation |

They shouldn't repeat each other. If a screen-reader user hears the same sentence twice, that's a sign one of them should change.

```html
alt="Red sandstone rocks and cliffs lit by orange sunset light"   ← what you'd see
<figcaption>Red rocks at sunset.</figcaption>                       ← the caption
```

### When NOT to use `<figure>`

- Decorative images (use `<img alt="">` on its own).
- Images that are part of the sentence's flow, like an inline icon.
- Just to wrap any image. Use `<figure>` when the content is a self-contained unit, and especially when it has a caption.

### Gallery structure

A gallery is just several figures. Sections with headings group them by theme. (A list of figures, `<ul><li><figure>`, is also common.)

### A note on the photos

These photos come from picsum.photos. The alt text was written after looking at each one, and that's the only way to write good alt text. If you change an image ID, change its alt text too.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Put the `<figcaption>` in the middle of a figure (between two elements). Run the [validator](https://validator.w3.org/#validate_by_input).
2. Add a second `<figcaption>` to one figure. Is it valid?
3. Turn on VoiceOver (`Cmd + F5`) and move to a figure. How are the alt text and caption read?
4. Add photo credits to each caption: `Photo: <a href="https://picsum.photos/">Picsum</a>`.
5. Restructure the gallery as a `<ul>` with each `<figure>` inside an `<li>`.
6. Add Project 15's report card table inside a `<figure>` with a caption. (Does a table in a figure still need `<caption>`?)

---

## Check yourself

- What kind of content belongs in a `<figure>`?
- Where can a `<figcaption>` go inside a figure?
- What's the difference between `alt` text and a `<figcaption>`?
- Name 3 things besides images that can go in a figure.
- Should every image be in a `<figure>`? Why not?

**Next:** Project 19, Old-School vs Semantic (`<div>` and `<span>`)
