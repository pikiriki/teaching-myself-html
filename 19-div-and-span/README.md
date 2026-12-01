# Project 19: Old-School vs Semantic

**New concept:** `<div>` and `<span>`: generic containers, and when to use them (and when **not** to)

`<div>` and `<span>` are the two elements with **no meaning at all**. That makes them useful as hooks for CSS and JavaScript, and dangerous when they replace elements that do have meaning.

---

## The files

```
19-div-and-span/
├── div-soup.html   ← the wrong way: everything is a div
└── index.html      ← the right way: semantic elements, with div and span only where needed
```

Open both. They look similar, but they're very different underneath.

## The code (key parts)

**The wrong way** ([div-soup.html](div-soup.html)):

```html
<div class="header">
  <div class="menu">
    <div class="menu-item"><a href="#">Home</a></div>
  </div>
</div>
<div class="title">Why Semantic HTML Matters</div>
<div class="item">1. Use one main heading.</div>
<div class="button">Read more</div>
```

**The right way** ([index.html](index.html)):

```html
<div class="page-wrapper">
  <header> <nav> <ul> <li><a href="#">Home</a></li> </ul> </nav> </header>
  <main>
    <h1>Why Semantic HTML Matters</h1>
    <ol> <li>Use one main heading.</li> </ol>
    <p>... <span lang="bn">এক কাপ চা</span> ...</p>
    <p>... <span class="reading-time">3 minutes</span> ...</p>
    <div class="card-grid"> <div class="card">...</div> </div>
  </main>
</div>
```

---

## Theory

### The two generic elements

| Element | Type | Meaning |
|---------|------|---------|
| `<div>` | Block | None: "a division of the page" |
| `<span>` | Inline | None: "a span of text" |

They do nothing on their own. They're used together with attributes:

- **`class`**: a name for a group of elements, used by CSS and JavaScript. Unlike `id`, many elements can share a class, and one element can have several classes (`class="card featured"`).
- **`lang`**: marks text in a different language.
- **`id`** (Project 08).

### Good uses of `<div>`

1. **Wrapping for layout:** a box you need only so that CSS can arrange its contents (`page-wrapper`, `card-grid`).
2. **Grouping** elements that have no better element, like a card.
3. **Wrapping `<dt>`/`<dd>` pairs** inside a `<dl>`. This is the one place `<div>` is officially allowed inside a list.

### Good uses of `<span>`

1. **Changing language:** `<span lang="fr">pause-café</span>`. Screen readers switch their pronunciation, and translation tools know what the text is.
2. **A styling hook** for a few words with no special meaning (`<span class="reading-time">`).

### "Div soup": what goes wrong

Look at `div-soup.html` and compare it with what you've learned:

| Div soup | Problem | Semantic version |
|----------|---------|------------------|
| `<div class="title">` | Screen readers don't know it's a heading, so there's no outline | `<h1>` |
| `<div class="item">1. ...` | Not a list, and the numbers are typed by hand | `<ol><li>` |
| `<div class="menu">` | No navigation landmark | `<nav><ul>` |
| `<div class="button">` | Can't be reached with Tab, doesn't work with Enter, isn't announced as a button | `<button>` (Project 25) or `<a>` |
| `<div class="header">` | No banner landmark | `<header>` |

A `class` name like "title" means something to **you**, but nothing to the browser.

### The decision rule

Before writing `<div>` or `<span>`, ask:

> **"Is there an HTML element that already means this?"**

Only if the answer is **no** do you use a `<div>` (for blocks) or a `<span>` (for inline text). They're the **last resort**, not the default.

---

## Run it

```bash
open div-soup.html
open index.html
```

---

## Experiments

1. Turn on VoiceOver (`Cmd + F5`) and open the Rotor (`Ctrl + Option + U`) on both pages. Compare the Headings, Landmarks and Links lists.
2. On `div-soup.html`, press `Tab` repeatedly. Can you ever reach the "Read more" button?
3. Open both pages in Safari and choose **View → Show Reader**. Reader mode relies on the page's semantics. Which page gives a better result?
4. Add `lang="hi"` to a Hindi phrase in a `<span>` and listen to it with VoiceOver.
5. Rewrite `div-soup.html` yourself so it uses semantic elements, without looking at `index.html`.
6. Look at the source of a website you use. Can you find div soup?

---

## Check yourself

- What meaning do `<div>` and `<span>` have?
- What's the difference between `class` and `id`?
- Give 2 good uses for `<div>` and 2 for `<span>`.
- Why is `<div class="button">` worse than `<button>`?
- What question should you ask before every `<div>`?

**Next:** Project 20, Responsive Hero Image (`srcset`, `sizes`, `<picture>` and lazy loading)
