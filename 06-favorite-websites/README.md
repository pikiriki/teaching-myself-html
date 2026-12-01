# Project 06: Favorite Websites

**New concept:** links with `<a href>`: absolute URLs, `target="_blank"`, `rel="noopener"`, `mailto:` and `tel:`

Links are what make the web a *web*. The "HT" in HTML stands for **HyperText**: text that links to other text.

---

## The code (key parts)

```html
<a href="https://developer.mozilla.org/en-US/docs/Web/HTML">MDN Web Docs</a>

<a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>

<a href="mailto:hello@example.com">hello@example.com</a>
<a href="mailto:hello@example.com?subject=Hello%20from%20your%20website">...</a>
<a href="tel:+15550100">+1 555 0100</a>
```

See [index.html](index.html) for the full file.

---

## Theory

### Anatomy of a link

```html
<a href="https://github.com/">GitHub</a>
 ↑   ↑                         ↑
tag  where it goes (URL)       the clickable text
```

- `<a>` stands for **anchor**.
- `href` stands for **hypertext reference**: the destination.
- The content between the tags is the **link text**. It's what people click and what screen readers announce.

`<a>` is an inline element, so it sits inside a paragraph.

### Anatomy of a URL

```
https://developer.mozilla.org/en-US/docs/Web/HTML
└─┬──┘  └─────────┬─────────┘└────────┬─────────┘
scheme        domain                 path
```

This project uses **absolute URLs**: complete addresses that start with a scheme like `https://`. They work from anywhere. (Project 07 covers **relative** URLs, which point to files in your own site.)

### Other schemes

| Scheme | What happens when clicked | Example |
|--------|---------------------------|---------|
| `https:` | Opens a web page | `href="https://github.com/"` |
| `mailto:` | Opens the email app with a new message | `href="mailto:hello@example.com"` |
| `tel:` | Starts a phone call (on phones) | `href="tel:+15550100"` |

`mailto:` can prefill fields with `?subject=` and `&body=`. Spaces must be written as `%20` (this is **URL encoding**).

For `tel:`, use the full international number with no spaces.

### Opening links in a new tab

```html
<a href="..." target="_blank" rel="noopener noreferrer">
```

- `target="_blank"` opens the link in a new tab.
- `rel` describes the **relationship** to the linked page:
  - `noopener` stops the new page from controlling your page through JavaScript (an old security hole). Modern browsers apply this automatically for `_blank`, but writing it is still a good habit.
  - `noreferrer` also hides which page the visitor came from.

**Use `_blank` sparingly.** Users can open a new tab themselves (Cmd+click). Forcing new tabs breaks the Back button. It's best for links that would interrupt a task, like a help link inside a form.

### Writing good link text

Link text must make sense **on its own**. Screen-reader users often pull up a list of every link on the page.

| Bad | Good |
|-----|------|
| `Click <a>here</a> for docs` | `Read the <a>MDN HTML docs</a>` |
| `<a>Read more</a>` | `<a>Read more about HTML links</a>` |
| `<a>https://developer.mozilla.org/...</a>` | `<a>MDN Web Docs</a>` |

### Links can wrap other elements

A link can contain inline elements (`<strong>`, `<em>`) and, in HTML5, even block elements such as headings and paragraphs. One rule: **never put a link inside another link**.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Click a normal link, then press Back. Click a `_blank` link. Can you press Back now?
2. Remove `https://` from one `href` (so it becomes `developer.mozilla.org/...`). Click it. Where does the browser try to go? Why? (Project 07 explains.)
3. Add `&body=Hi%20there` to the `mailto:` link and click it.
4. Make a link to your favorite YouTube video.
5. Turn on VoiceOver (`Cmd + F5`) and press `Ctrl + Option + U` to open the "Links" list. Is every link's purpose clear from its text alone?
6. Hover over a link and look at the bottom-left corner of the browser. What does it show?

---

## Check yourself

- What do `a` and `href` stand for?
- What does `target="_blank"` do, and why use it sparingly?
- What does `rel="noopener"` protect against?
- Write a link that opens a new email to `test@example.com` with the subject "Hi".
- Why is "click here" bad link text?

**Next:** Project 07, Mini 3-Page Site (relative paths and folders)
