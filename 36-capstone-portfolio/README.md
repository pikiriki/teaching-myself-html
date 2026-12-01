# Project 36: Capstone: Personal Portfolio Website

**New concept:** none. This project proves you can combine everything.

Every previous project gave you the code to read. This one gives you **only the brief**. You build it yourself, from an empty folder. That's the real test of whether you've learned HTML, not just read it.

> Stuck? Look back at the project listed in the "Learned in" column, not at a finished solution. Being able to find the answer is a skill too.

---

## The brief

Build a personal portfolio website: a site that introduces you and shows off the 35 projects you've built.

### Required files

```
36-capstone-portfolio/
├── index.html          ← home
├── about.html
├── projects.html
├── contact.html
├── favicon.svg
└── images/
```

---

## Requirements

### Every page

| Requirement | Learned in |
|-------------|-----------|
| Complete skeleton with `lang`, `charset` and `viewport` | 01, 20 |
| A unique `<title>` and meta description | 32 |
| Favicon | 24, 32 |
| `<header>` with your name and a `<nav>` linking all 4 pages, using relative paths | 07, 10, 16 |
| `aria-current="page"` on the current page's nav link | 34 |
| A skip link to `<main>` | 34 |
| Exactly one `<h1>`, and no skipped heading levels | 02 |
| `<footer>` with `&copy;` and your contact `<address>` | 05, 17 |

### `index.html`: Home

| Requirement | Learned in |
|-------------|-----------|
| A responsive hero image using `srcset` and `sizes` (not lazy-loaded) | 20 |
| A short intro with correct inline semantics (`<strong>`, `<em>`, `<abbr>`) | 04, 12 |
| Open Graph tags so the link previews nicely | 32 |
| A list of 3 "featured projects" linking to `projects.html#...` fragments | 08, 10 |

### `about.html`: About

| Requirement | Learned in |
|-------------|-----------|
| A bio in `<article>` with `<section>`s | 17 |
| A photo of you (or an avatar) in a `<figure>` with a caption | 18 |
| A skills `<table>` with `<caption>`, `<thead>` and `scope` (for example Skill, Level, Projects that used it) | 14, 15 |
| A favourite quote in `<blockquote>` with a `<cite>` | 12 |
| A "My setup" description list (Editor, Browser, OS...) | 11 |
| Your own SVG drawing (a logo or icon) | 24 |

### `projects.html`: Projects

| Requirement | Learned in |
|-------------|-----------|
| A card for each project (at least 10), each an `<article>` with an `id` | 08, 17 |
| Each card has a lazy-loaded screenshot with good `alt` text and `width`/`height` | 09, 20 |
| Each card shows the date finished with `<time datetime>` | 12 |
| A code snippet from your favourite project, in `<pre><code>` | 13 |
| An FAQ ("How did you learn?") with `<details>` and an exclusive accordion | 30 |
| Optional: cards built from a `<template>` using `data-*` attributes | 35 |

### `contact.html`: Contact

| Requirement | Learned in |
|-------------|-----------|
| A form that posts to `https://httpbin.org/post` | 25 |
| Name, email, a reason `<select>`, a message `<textarea>`, and a "How did you find me?" radio group in a `<fieldset>` | 26, 27 |
| Validation: `required`, `minlength` on the message, correct `type`s, `autocomplete` | 28 |
| A `<label>` for every control | 25, 34 |
| A confirmation `<dialog>` or `popover` (for example a "Before you send..." tip) | 31 |
| An embedded map of your city in an `<iframe>` with a `title` | 23 |
| Email and phone links (`mailto:` and `tel:`) | 06 |

### Rules

- **HTML first.** You may add one shared stylesheet (Project 33), but the site must make complete sense with CSS turned off.
- No `<div>` or `<span>` where a semantic element exists (Project 19).
- No inline `style` attributes.
- No positive `tabindex`, and no clickable `<div>`s.

---

## Checklist: you're done when...

- [ ] All 4 pages pass the [W3C Validator](https://validator.w3.org/) with **0 errors and 0 warnings**
- [ ] Lighthouse **Accessibility** score is **100** on all 4 pages
- [ ] Lighthouse **SEO** score is **100** on all 4 pages
- [ ] The whole site can be used with **only a keyboard**, and focus is always visible
- [ ] With VoiceOver (`Cmd + F5`), the Rotor shows a sensible outline of headings, landmarks and links on every page
- [ ] No broken links (click every one)
- [ ] It works in DevTools device mode at 375px wide
- [ ] It still makes sense when CSS is disabled
- [ ] Every image's `alt` text describes what it actually shows

---

## Stretch goals

1. **Publish it.** Put the folder on GitHub and turn on **GitHub Pages**. Your portfolio gets a real URL, and the Open Graph preview will work when you share it.
2. **Add a 404 page.** On GitHub Pages, a `404.html` file is shown for missing pages.
3. **Add CSS.** Now that your HTML is solid, start learning CSS by styling this site.
4. **Ask for a review.** Have a friend use your site on their phone and watch where they struggle.

---

## Congratulations

If every box is ticked, you can:
- choose the right semantic element without looking it up
- build validated, accessible forms with zero JavaScript
- explain why a `<div>` is the wrong choice in a given situation
- pass the validator and an accessibility audit

That's what knowing HTML **well** means. Most developers never reach that level, because they skip straight to CSS and JavaScript. You didn't.

**Next steps:** CSS (Flexbox, Grid, responsive design), then JavaScript.
