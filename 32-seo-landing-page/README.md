# Project 32: SEO-Ready Landing Page

**New concept:** the `<head>` in depth: `<meta>` tags, Open Graph tags, canonical URLs and favicons

Back in Project 01, the `<head>` held only a `charset` and a `<title>`. A professional page's `<head>` also tells **search engines**, **social networks** and **browsers** how to present it.

---

## The files

```
32-seo-landing-page/
├── index.html
└── favicon.svg   ← the tab icon
```

## The code (the `<head>`)

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<title>Learn HTML in 36 Projects | Code &amp; Chai</title>
<meta name="description" content="A free, project-based HTML course...">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://example.com/learn-html/">

<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#E67E22">

<meta property="og:title" content="Learn HTML in 36 Projects">
<meta property="og:description" content="Build 36 small pages...">
<meta property="og:image" content="https://picsum.photos/id/1015/1200/630.jpg">
<meta property="og:url" content="https://example.com/learn-html/">
<meta name="twitter:card" content="summary_large_image">
```

See [index.html](index.html) for the full file.

---

## Theory

### `<meta>`: data about the page

`<meta>` is a void element that lives in `<head>`. Most meta tags are a **name** and its **content**:

```html
<meta name="description" content="...">
```

### The essential tags

| Tag | Purpose |
|-----|---------|
| `<meta charset="UTF-8">` | Character encoding (Project 01). Must be within the first 1024 bytes of the file, so put it first. |
| `<meta name="viewport" ...>` | Use the device's real width on phones (Project 20) |
| `<title>` | Shown in the tab and as the **blue headline in search results**. Keep it unique per page, around 50–60 characters, with the most important words first. |
| `<meta name="description">` | Often shown as the **grey text under the headline** in search results. About 150–160 characters. Write it to make people want to click. |

```
┌────────────────────────────────────────────────────┐
│ example.com › learn-html                           │
│ Learn HTML in 36 Projects | Code & Chai    ← title │
│ A free, project-based HTML course. Build 36 small  │
│ pages, each teaching one new concept...  ← description │
└────────────────────────────────────────────────────┘
```

### Instructions for search engines

| Tag | Purpose |
|-----|---------|
| `<meta name="robots" content="index, follow">` | Allow listing this page and following its links. Use `noindex` for pages that shouldn't appear in search results (thank-you pages, admin pages). |
| `<link rel="canonical" href="...">` | "This is the **official URL** of this page." It stops duplicates (`?ref=twitter`, `http` vs `https`) from competing with each other in search results. |

### Open Graph: link previews

When someone pastes your link into WhatsApp, LinkedIn, Slack or Facebook, these tags build the **preview card**:

```
┌──────────────────────────────┐
│ [      og:image 1200×630    ]│
│ og:title                     │
│ og:description               │
│ example.com                  │
└──────────────────────────────┘
```

| Property | Content |
|----------|---------|
| `og:title` | Title for the card (can be shorter than `<title>`) |
| `og:description` | One or two sentences |
| `og:image` | **Absolute** URL of an image, ideally 1200×630 pixels |
| `og:image:alt` | Alt text for that image |
| `og:url` | The canonical URL |
| `og:type` | `website`, `article` and so on |
| `og:site_name` | Your site's name |

Open Graph uses `property=` instead of `name=`. That's just how the format was designed (by Facebook).

`twitter:card` controls the card size on X (Twitter). It falls back to the Open Graph tags for the rest.

### Icons and colours

| Tag | Purpose |
|-----|---------|
| `<link rel="icon" href="favicon.svg">` | The **favicon**: the little icon in the browser tab and bookmarks. SVG favicons stay sharp at every size. |
| `<link rel="apple-touch-icon" href="icon-180.png">` | The icon used when someone adds your site to an iPhone home screen (needs a 180×180 PNG) |
| `<meta name="theme-color">` | Colours the browser's address bar on some phones |

### `<link>` vs `<a>`

Both link to other resources, but:
- `<a>` is a link **for people** to click, and goes in `<body>`.
- `<link>` is a link **for the browser** (icons, stylesheets, canonical), and goes in `<head>`. It's a void element with a `rel` saying what the relationship is.

### What actually helps a page rank

Meta tags help search engines **display** your page. What mostly makes it **rank** is what you've learned in the whole roadmap: useful content, a clear heading structure, semantic HTML, descriptive link text, alt text, fast-loading images and mobile-friendliness.

(The old `<meta name="keywords">` tag is **ignored** by Google. Don't bother with it.)

---

## Run it

```bash
open index.html
```

Look at the browser tab: the favicon and title appear there.

Previews only work once a page is **online**, because WhatsApp and LinkedIn need to download it. When you publish a site later (for example with GitHub Pages), test it with a tool like the LinkedIn Post Inspector.

---

## Experiments

1. Change `<title>`, then bookmark the page. What name does the bookmark get?
2. Draw your own favicon in `favicon.svg` (use what you learned in Project 24). You may need a hard reload (`Cmd + Shift + R`) to see it change.
3. Search Google for a site you like, then open the site and use **View Page Source** to compare its `<title>` and `description` with the search result.
4. On any big website (a news site), View Page Source and search for `og:`. What image and title do they use?
5. Write a better description (under 160 characters) for Project 16's blog homepage and add it.
6. Run Chrome DevTools → **Lighthouse** → **SEO** on this page. What's the score, and what does it suggest?

---

## Check yourself

- Where do the `<title>` and the meta description appear in Google search results?
- What problem does `rel="canonical"` solve?
- Which tags control a link preview on WhatsApp, and what size should `og:image` be?
- What's the difference between `<link>` and `<a>`?
- Does the `keywords` meta tag help your ranking?

**Next:** Project 33, Connecting CSS & JS (`<link rel="stylesheet">`, `<style>` and `<script>`)
