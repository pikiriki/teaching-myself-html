# HTML Learning Roadmap: 35 Projects, One New Concept Each

**Rules**
- Each project adds **exactly one new concept** and reuses everything you've learned before it.
- Make one folder per project: `01-hello-page/index.html`, `02-about-me/index.html`, ...
- **HTML only.** No CSS or JS until project 33. Focus on structure and meaning.
- After each project, run it through the W3C validator (https://validator.w3.org/) and fix every error.
- Before you write any code, read the MDN page for the new concept (https://developer.mozilla.org/en-US/docs/Web/HTML).

---

## Level 1: Foundations (Text & Links)

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 01 | Hello Page | Document skeleton: `<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>` | A blank page whose browser tab shows your name |
| 02 | About Me | Headings `<h1>`–`<h6>` and paragraphs `<p>` | A short bio with a heading for each section |
| 03 | Poem Page | Whitespace collapsing, `<br>`, `<hr>` | A poem with real line breaks and a divider between stanzas |
| 04 | News Snippet | Inline text semantics: `<strong>`, `<em>`, `<mark>`, `<small>`, `<sub>`, `<sup>`, `<del>`, `<ins>` | A short news story with an edited correction and a formula (H₂O, x²) |
| 05 | Symbols Cheat Sheet | HTML entities (`&lt;`, `&amp;`, `&copy;`, `&nbsp;`) and comments `<!-- -->` | A page that shows `<p>` as visible text, plus a © footer |
| 06 | Favorite Websites | `<a href>`: absolute URLs, `target="_blank"`, `rel="noopener"`, `mailto:`, `tel:` | A list of 5 sites you like, plus email and phone links |
| 07 | Mini 3-Page Site | Relative paths and folder structure (`./`, `../`) | Home, About and Contact pages that link to each other |
| 08 | Long Article with TOC | The `id` attribute and fragment links (`#section`) | A long page with a table of contents that jumps to each section |

## Level 2: Content Structures

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 09 | Pet Photo Page | `<img>`: `src`, `alt`, `width`, `height` | 3 photos with good alt text |
| 10 | Shopping & To-Do | Lists: `<ul>`, `<ol>`, `<li>`, nesting, `start`, `reversed` | A grocery list grouped by category, plus a numbered to-do list |
| 11 | Tech Glossary | Description lists: `<dl>`, `<dt>`, `<dd>` | 10 terms with their definitions |
| 12 | Quotes Wall | `<blockquote>`, `<q>`, `<cite>`, `<abbr>`, `<time>` | Famous quotes with sources and dates |
| 13 | Code Tutorial | `<pre>`, `<code>`, `<kbd>`, `<samp>`, `<var>` | A "how to use the terminal" page with commands and their output |
| 14 | Class Timetable | Basic tables: `<table>`, `<tr>`, `<th>`, `<td>` | A weekly schedule |
| 15 | Report Card | Advanced tables: `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `colspan`, `rowspan`, `scope` | Marks table with merged headers and a totals row |

## Level 3: Semantic Layout

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 16 | Blog Homepage | Page landmarks: `<header>`, `<nav>`, `<main>`, `<footer>` | A blog home page with a top nav and a footer |
| 17 | Blog Post | `<article>`, `<section>`, `<aside>`, `<address>` | A full post with a sidebar "related posts" box and an author contact block |
| 18 | Photo Gallery | `<figure>` and `<figcaption>` | 6 captioned images |
| 19 | Old-School vs Semantic | `<div>` and `<span>`: when to use them and when *not* to | Rebuild project 17 with only divs, then compare it to the original |

## Level 4: Media & Embeds

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 20 | Responsive Hero Image | `srcset`, `sizes`, `<picture>`, `<source>`, `loading="lazy"` | One banner that serves different image sizes and formats (WebP or JPG) |
| 21 | Podcast Page | `<audio>`, `controls`, multiple `<source>` | An episode list with playable audio |
| 22 | Movie Trailer Page | `<video>`, `poster`, `<track>` for captions (`.vtt`) | A video with English subtitles |
| 23 | Travel Page | `<iframe>`: embedding maps and YouTube, `title`, `sandbox`, `allow` | A destination page with an embedded map and video |
| 24 | Logo & Icons | Inline `<svg>` basics: `<circle>`, `<rect>`, `<path>`, `viewBox` | Draw your own logo in SVG |

## Level 5: Forms (the hardest part of HTML)

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 25 | Contact Form | `<form>`, `action`, `method`, `<label for>`, `<input type="text">`, `<button>`, `name` | A name + message form (submit it to https://httpbin.org/post to see what gets sent) |
| 26 | Signup Form | Input types: `email`, `password`, `number`, `date`, `tel`, `url`, `color`, `range`, `file` | An account-creation form |
| 27 | Customer Survey | `radio`, `checkbox`, `<select>`/`<option>`/`<optgroup>`, `<textarea>`, `<fieldset>`/`<legend>` | A multi-question feedback survey |
| 28 | Strict Registration | Built-in validation: `required`, `pattern`, `min`/`max`, `minlength`, `placeholder`, `autocomplete`, `disabled`, `readonly` | A form that refuses bad input with no JavaScript |
| 29 | Search & Stats Widgets | `<datalist>`, `<output>`, `<progress>`, `<meter>` | A city search with suggestions, plus a profile-completion bar |

## Level 6: Interactive & Native Components

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 30 | FAQ Page | `<details>` and `<summary>` (an accordion with no JS) | 8 collapsible questions |
| 31 | Popup Newsletter | The `popover` and `popovertarget` attributes, `<dialog>`, `<form method="dialog">` | A newsletter popup that opens and closes with no JS |

## Level 7: Professional-Grade HTML

| # | Project | New concept | What to build |
|---|---------|-------------|---------------|
| 32 | SEO-Ready Landing Page | `<meta>`: `charset`, `viewport`, `description`, Open Graph tags, favicon `<link>`, `lang` | A product page that shows a rich preview when you paste the link into WhatsApp or LinkedIn |
| 33 | Connecting CSS & JS | `<link rel="stylesheet">`, `<style>`, `<script>`, `defer` vs `async`, `<noscript>` | Add one stylesheet and one script to project 32, and learn how load order works |
| 34 | Accessible Page Audit | Accessibility: skip links, heading order, `tabindex`, ARIA (`aria-label`, `aria-expanded`, `role`), and when *not* to use ARIA | Fix an inaccessible page until it scores 100 in a Lighthouse audit and works with keyboard only |
| 35 | Data-Rich Product Card | Global attributes: `data-*`, `hidden`, `title`, `contenteditable`, `draggable`, `translate`, `<template>` | A product listing whose data lives in `data-*` attributes |

---

## Capstone: No New Concept, Prove Mastery

| # | Project | Requirements |
|---|---------|--------------|
| 36 | Personal Portfolio Website | 4+ pages, fully semantic, a responsive images gallery, a contact form with validation, an FAQ accordion, SEO meta tags, 0 validator errors, Lighthouse accessibility score of 100 |

---

### You're an HTML expert when you can...
- Pick the right semantic element without looking it up
- Build a validated, accessible form with zero JavaScript
- Explain why a `<div>` is the wrong choice in a given situation
- Pass the W3C validator and a Lighthouse accessibility audit on the first try
