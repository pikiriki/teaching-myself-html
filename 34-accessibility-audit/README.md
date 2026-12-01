# Project 34: Accessible Page Audit

**New concept:** accessibility auditing and ARIA: skip links, focus, `tabindex`, `aria-label`, `aria-expanded`, `aria-describedby`, `aria-hidden`, and when **not** to use ARIA

About 1 in 6 people worldwide lives with a disability. Throughout this roadmap you've been building accessible HTML. Now you'll **audit** a broken page, find every problem, and fix it, including the few cases where HTML alone isn't enough and you need **ARIA**.

---

## The files

```
34-accessibility-audit/
├── before.html   ← a page with at least 14 accessibility problems
└── index.html    ← the fixed page
```

**Try the audit yourself first:** open `before.html` and list every problem you can find *before* reading the table below.

---

## The audit: problems and fixes

| # | Problem in `before.html` | Who it hurts | Fix in `index.html` |
|---|--------------------------|--------------|---------------------|
| 1 | No `lang` on `<html>` | Screen readers guess the pronunciation | `<html lang="en">` |
| 2 | Vague `<title>Page</title>` | Everyone with many tabs open; screen readers announce it first | A unique, descriptive title |
| 3 | No skip link | Keyboard users must tab through the whole menu on every page | "Skip to main content" link |
| 4 | Menu is a clickable `<div>` | Keyboard users can't reach it, and screen readers don't call it a button | A real `<button>` with `aria-expanded` |
| 5 | No landmarks | Screen-reader users can't jump around the page | `<header>`, `<nav>`, `<main>`, `<footer>` |
| 6 | Two `<h1>`s and a jump from h1 to h4 | A broken outline when navigating by headings | One `<h1>`, then `<h2>`s |
| 7 | Image has no `alt` | Screen readers read the file name | Meaningful `alt` text |
| 8 | Light grey text (`#BBBBBB` on white) | Low-vision users, anyone in sunlight | Normal-contrast text |
| 9 | "click here" link text | Links make no sense out of context | "See the full workshop schedule" |
| 10 | Inputs with only a `placeholder` | No label for screen readers, and the hint vanishes while typing | `<label for>` on every input |
| 11 | "Fields in red are required" | Colour-blind and blind users can't see red | `*` in each label, plus `required` |
| 12 | Positive `tabindex` (1, 3) | The Tab order jumps around unpredictably | Removed: natural order |
| 13 | "Register" is a `<div>`, not inside a `<form>` | Keyboard users can't submit, and it isn't announced as a button | `<form>` with `<button type="submit">` |
| 14 | Icon-only link with no text | Announced as just "link" | `aria-label` on the link, icon hidden |

---

## Theory

### Principle 1: use native HTML first

The **first rule of ARIA** is: **don't use ARIA if a native HTML element does the job.**

`<button>` is focusable, works with Enter and Space, and is announced as "button", for free. A `<div role="button">` needs `tabindex`, key handlers and more just to get close. Most accessibility comes from the elements you already know.

### Keyboard access

Many people navigate with **only a keyboard**: motor disabilities, screen-reader users, power users.

- Every interactive element must be reachable with `Tab` and usable with `Enter`/`Space`.
- **Focus must be visible.** Never remove the focus outline. This page makes it stronger with CSS `:focus-visible`.
- **Skip link:** the first link on the page jumps to `<main>`. It's hidden off-screen until it receives focus.

### `tabindex`

| Value | Effect | Use? |
|-------|--------|------|
| `tabindex="0"` | Adds a non-interactive element to the natural Tab order | Rarely: only for custom widgets |
| `tabindex="-1"` | Focusable by script, but not by Tab | For moving focus programmatically |
| `tabindex="1"` or more | Forces a Tab order | **Never.** It breaks the natural order. |

The best Tab order comes from writing your HTML **in a logical order**.

### ARIA: Accessible Rich Internet Applications

ARIA attributes add information for assistive technology. **They change nothing visually and add no behaviour.** They only change what screen readers announce.

| Attribute | Purpose | Example in `index.html` |
|-----------|---------|-------------------------|
| `aria-label` | Gives an accessible name when there's no visible text | The GitHub icon link, and `<nav aria-label="Main">` |
| `aria-hidden="true"` | Hides decorative content from screen readers | The SVG icons |
| `aria-expanded` | Says whether something controlled by a button is open or closed | The menu button (`true` / `false`) |
| `aria-controls` | Points to the element a button controls | `aria-controls="menu"` |
| `aria-describedby` | Links extra help text to an input | The email hint |
| `aria-current="page"` | Marks the current page in a navigation menu | "Workshops" |
| `role` | Overrides what an element is | Avoid if a real element exists |

`aria-expanded` must be **updated by JavaScript** whenever the menu opens or closes, which the small script at the bottom of the page does. That's the price of building custom widgets. (`<details>` and `popover` do this for you!)

### Colour and contrast

- Normal text needs a **contrast ratio** of at least **4.5:1** against its background (WCAG AA).
- **Never use colour alone** to convey meaning (red = required, green = success). Add text or a symbol too.

### WCAG

The **Web Content Accessibility Guidelines** are the international standard, and accessibility laws in many countries refer to them. Level **AA** is the usual target. They're organised around 4 principles, **POUR**:
- **P**erceivable: everyone can perceive the content (alt text, captions, contrast)
- **O**perable: everyone can use it (keyboard, enough time)
- **U**nderstandable: clear language, predictable behaviour, helpful errors
- **R**obust: works with assistive technology (valid, semantic HTML)

### Tools catch only part of the problem

Automated tools catch roughly a third of real problems. Always also:
1. Use the page with **only a keyboard**.
2. Use it with a **screen reader** (VoiceOver: `Cmd + F5`).
3. **Zoom to 200%** and check nothing breaks.

---

## Run it

```bash
open before.html
open index.html
```

---

## Experiments

1. Run DevTools → **Lighthouse** → **Accessibility** on both pages. Compare the scores and read every issue on `before.html`.
2. Tab through both pages using only the keyboard. On `index.html`, the first `Tab` reveals the skip link.
3. Turn on VoiceOver (`Cmd + F5`) and open the Rotor (`Ctrl + Option + U`) on both pages. Compare the headings, landmarks, links and form controls.
4. On `index.html`, open the menu and inspect the button. Watch `aria-expanded` change.
5. Check a colour pair with a contrast checker, such as WebAIM's: https://webaim.org/resources/contrastchecker/. Does `#BBBBBB` on white pass?
6. Run Lighthouse on your Project 16, 17 and 28 pages, and fix anything it finds.

---

## Check yourself

- What is the first rule of ARIA?
- Why should you never use a positive `tabindex`?
- What does `aria-hidden="true"` do, and when do you use it?
- Why must JavaScript update `aria-expanded`?
- What minimum contrast ratio does normal text need?
- Why isn't a Lighthouse score of 100 enough on its own?

**Next:** Project 35, Data-Rich Product Card (global attributes and `<template>`)
