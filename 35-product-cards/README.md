# Project 35: Data-Rich Product Cards

**New concept:** global attributes (`data-*`, `hidden`, `title`, `contenteditable`, `spellcheck`, `draggable`, `translate`, `inert`) and the `<template>` element

**Global attributes** work on **every** HTML element. You already know `id`, `class`, `lang` and `style`. This project covers the rest of the useful ones, plus `<template>`, which holds reusable HTML for JavaScript to copy.

---

## The files

```
35-product-cards/
├── index.html
└── script.js   ← builds the cards, filters them, handles drag and drop
```

## The code (key parts)

```html
<button type="button" data-filter="tea">Tea</button>

<template id="product-card">
  <li>
    <article draggable="true">
      <h3 class="product-name"></h3>
      <p>Price: &#8377;<span class="product-price"></span></p>
    </article>
  </li>
</template>

<ul id="wishlist" data-count="0"></ul>
<div id="notes" contenteditable="true" spellcheck="true">...</div>
<section inert>...</section>
<p id="secret-offer" hidden>...</p>
<span translate="no">Code &amp; Chai</span>
```

In [script.js](script.js):

```js
const card = template.content.cloneNode(true);
article.dataset.price = product.price;              // sets data-price="250"
if (Number(article.dataset.price) < 300) { ... }    // reads it back
```

See [index.html](index.html) for the full file.

---

## Theory

### `data-*`: your own custom data

```html
<article data-id="p1" data-category="tea" data-price="250">
```

- Any attribute that starts with `data-` is **valid HTML**, and you choose the rest of the name.
- It stores data **on the element**, ready for JavaScript and CSS.
- In JavaScript, read and write it through `element.dataset`:

| HTML | JavaScript |
|------|------------|
| `data-price="250"` | `element.dataset.price` → `"250"` |
| `data-in-stock="yes"` | `element.dataset.inStock` (dashes become camelCase) |

Values are **always strings**, so convert them with `Number()` before doing maths.

**Don't** store data in `class` or `id` names ("price-250"), and don't store anything secret: like everything in HTML, `data-*` is visible to anyone.

### `hidden`

```html
<p hidden>Not shown</p>
```

- Hides the element completely, both from the screen **and** from screen readers.
- JavaScript shows it with `element.hidden = false`. The filter buttons use this.

### `inert`

```html
<section inert>...</section>
```

Makes everything inside **non-interactive**: it can't be clicked, focused or tabbed to, and screen readers ignore it. It's still **visible**. Useful for content behind a custom pop-up, or features that aren't ready yet. (Modal dialogs apply this to the page behind them automatically, as you saw in Project 31.)

### `title`

```html
<button title="Show only products under ₹300">Under ₹300</button>
```

Shows a tooltip on mouse hover. **Don't rely on it:** touchscreen and keyboard users never see it, and screen readers handle it inconsistently. Use it only for extra, non-essential hints.

### `contenteditable` and `spellcheck`

```html
<div contenteditable="true" spellcheck="true">...</div>
```

- `contenteditable` lets the user **edit the element's content directly**. It's how online editors like Google Docs and Notion work.
- `spellcheck` turns the browser's red spelling underlines on or off. It also works on `<input>` and `<textarea>`, so you might turn it off for usernames and code.
- Edits aren't saved anywhere unless JavaScript saves them.

### `draggable`

```html
<article draggable="true">
```

Lets the user drag the element. JavaScript handles what happens: `dragstart` (pick up), `dragover` (allow dropping) and `drop` (put down). Links and images are draggable by default.

**Accessibility:** dragging is impossible for keyboard and many screen-reader users. Always offer another way, like an "Add to wishlist" button.

### `translate`

```html
<span translate="no">Code &amp; Chai</span>
```

Tells translation tools (like Google Translate) **not** to translate this text. Use it for brand names, code and product names.

### `<template>`: reusable HTML

```html
<template id="product-card">
  <li><article>...</article></li>
</template>
```

- Content inside `<template>` is **not displayed**, and its images don't load and its scripts don't run.
- JavaScript **clones** it as many times as needed and fills in the data:

```js
const card = template.content.cloneNode(true);   // a fresh copy
card.querySelector(".product-name").textContent = "Masala Chai";
list.append(card);                                 // put it on the page
```

This is how real shops show product lists from a database. Frameworks like React and Vue are, at heart, more powerful versions of this idea.

### All the global attributes you now know

`id`, `class`, `lang`, `style`, `title`, `hidden`, `inert`, `tabindex`, `data-*`, `contenteditable`, `spellcheck`, `draggable`, `translate`, `autofocus`, `popover`, and all the `aria-*` attributes.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Click each filter button. Inspect a product in DevTools and watch the `hidden` attribute appear on its `<li>`.
2. In DevTools, select an `<article>` and look at its `data-` attributes. In the Console, type `$0.dataset` to see them as an object.
3. Drag 3 products into the wishlist. What appears?
4. Try to Tab to the "Coming soon" button. Then remove `inert` and try again.
5. Translate the page with Chrome (right-click → **Translate to...**, pick another language). What stays in English?
6. Add a 5th product to the `products` array in `script.js`. You didn't need to touch the HTML!
7. Add an "Add to wishlist" button to the template as a keyboard-friendly alternative to dragging.

---

## Check yourself

- What makes an attribute a global attribute?
- How do you read `data-in-stock` in JavaScript?
- What's the difference between `hidden` and `inert`?
- Why shouldn't you rely on `title` tooltips?
- Why doesn't the content inside `<template>` show on the page?

**Next:** Project 36, Capstone: Personal Portfolio Website
