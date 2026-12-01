# Project 16: Blog Homepage

**New concept:** page landmarks: `<header>`, `<nav>`, `<main>` and `<footer>`

Almost every website has the same shape: a top bar with a logo and menu, the main content, and a footer at the bottom. HTML5 has elements that name each of these regions.

---

## The code (structure)

```html
<body>
  <header>
    <p><a href="index.html"><strong>Code &amp; Chai</strong></a></p>
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="#latest">Latest posts</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h1>Welcome to Code &amp; Chai</h1>
    ...
  </main>

  <footer>
    <p><small>&copy; 2026 Code &amp; Chai.</small></p>
  </footer>
</body>
```

See [index.html](index.html) for the full file.

---

## Theory

### The page as regions

```
┌──────────────────────────────┐
│ <header>  logo, site name    │
│   <nav>  Home | Posts | ...  │
├──────────────────────────────┤
│ <main>                       │
│   The unique content of      │
│   this page                  │
├──────────────────────────────┤
│ <footer> copyright, links    │
└──────────────────────────────┘
```

### The four elements

| Element | Meaning | Rules |
|---------|---------|-------|
| `<header>` | Introductory content: logo, site name, tagline, often the main `<nav>` | You can have several (Project 17 shows headers inside articles) |
| `<nav>` | A block of **major** navigation links | Not every group of links: just the important ones (main menu, table of contents, pagination) |
| `<main>` | The **main, unique content** of this page | **Only one** visible `<main>` per page. Don't put repeated content (menus, footers) inside it |
| `<footer>` | Closing info: copyright, contact, related links | You can have several |

### Landmarks

Screen readers call these regions **landmarks**. A user can jump straight to them, for example "skip to main content" or "go to navigation". Without them, a blind user has to listen through the whole menu on every page before reaching the content.

| Element | Landmark name screen readers announce |
|---------|---------------------------------------|
| `<header>` (directly in `<body>`) | banner |
| `<nav>` | navigation |
| `<main>` | main |
| `<footer>` (directly in `<body>`) | content info |

### Navigation is a list of links

The menu is a `<ul>` of links inside a `<nav>`. That's the standard pattern because:
- Screen readers announce "navigation, list, 4 items", so users know the menu's size.
- CSS can turn the list into a horizontal bar later.

### Where does `<h1>` go?

The `<h1>` describes **this page**, so it usually goes inside `<main>`. The site name in the `<header>` is shown on every page, so it doesn't need to be the `<h1>`.

### Before HTML5

Pages used to look like this:

```html
<div id="header">...</div>
<div id="nav">...</div>
<div id="content">...</div>
<div id="footer">...</div>
```

Those ids mean nothing to a browser or a screen reader. The HTML5 elements carry the same meaning in a way software understands. (Project 19 explores `<div>` in detail.)

---

## Run it

```bash
open index.html
```

It looks almost exactly like a page without these elements. The difference is in the **meaning**.

---

## Experiments

1. Turn on VoiceOver (`Cmd + F5`), then press `Ctrl + Option + U` and use the arrow keys to find the **Landmarks** menu. Jump straight to "main".
2. Add a second `<main>` and run the [validator](https://validator.w3.org/#validate_by_input). What does it say?
3. Replace every landmark with a plain `<div>` and repeat experiment 1. What disappears?
4. Use the Chrome extension "Landmark Navigation via Keyboard or Pop-up Menu" (or open DevTools, then the **Accessibility** pane) to view the page's landmarks.
5. Turn Project 07's mini site into proper pages with `<header>`, `<nav>`, `<main>` and `<footer>`.
6. The footer also has a `<nav>`. When would a group of footer links *not* need a `<nav>`?

---

## Check yourself

- What are the four landmark elements, and what goes in each?
- How many `<main>` elements can a page have?
- Should every group of links go in a `<nav>`?
- Why is a menu usually a `<ul>` inside a `<nav>`?
- How do landmarks help screen-reader users?

**Next:** Project 17, Blog Post (`<article>`, `<section>`, `<aside>` and `<address>`)
