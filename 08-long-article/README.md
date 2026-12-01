# Project 08: Long Article with a Table of Contents

**New concept:** the `id` attribute and fragment links (`#section`)

Project 07 linked to other *pages*. Now you'll link to a specific *place* on a page, so readers can jump straight to the section they want.

---

## The code (key parts)

```html
<h1 id="top">A Short History of HTML</h1>

<a href="#proposal">1. The proposal (1989)</a>
...

<h2 id="proposal">1. The proposal (1989)</h2>
...
<a href="#top">Back to top</a>

<a href="https://en.wikipedia.org/wiki/HTML#History">History section of Wikipedia's HTML article</a>
```

See [index.html](index.html) for the full file.

---

## Theory

### The `id` attribute

`id` gives an element a **unique name** on the page:

```html
<h2 id="proposal">1. The proposal</h2>
```

Rules:
- Each `id` must be **unique**: no two elements on a page can share one.
- No spaces. Use hyphens: `first-website`, not `first website`.
- It's **case-sensitive**: `Top` and `top` are different.
- Make it meaningful and stable, because people will bookmark and share these links.

`id` is a **global attribute**: you can put it on *any* element. Later, CSS and JavaScript will use `id` to find elements too.

### Fragment links

A **fragment** is the part of a URL after `#`. It points to the element with that `id`:

| `href` | Goes to |
|--------|---------|
| `#proposal` | The element with `id="proposal"` on **this** page |
| `#top` | The element with `id="top"` on this page |
| `about.html#team` | The element with `id="team"` on `about.html` |
| `https://en.wikipedia.org/wiki/HTML#History` | A section on another website |
| `#` | The top of the page (a common placeholder) |

When you click a fragment link, the browser **scrolls** to that element and updates the URL in the address bar, so you can copy and share a link to that exact section.

### Fragments and the Back button

Every fragment jump creates a history entry. After jumping to a section, pressing **Back** returns you to where you were.

### Table of contents

A table of contents is just a group of fragment links. Here they're separated with `<br>`. In Project 10 you'll learn **lists**, which are the right element for a table of contents.

### Where you've seen this

- "Jump to section" links on Wikipedia
- "Back to top" links on long pages
- Links to a specific heading in documentation (like MDN)

---

## Run it

```bash
open index.html
```

Make the browser window short so the page has to scroll, then click the links.

---

## Experiments

1. Click a table-of-contents link and look at the address bar. Copy that URL, open it in a new tab, and see where it lands.
2. After jumping, press **Back**. Where do you end up?
3. Give two headings the same `id` and run the page through the [validator](https://validator.w3.org/#validate_by_input). Then click the link. Which one wins?
4. Change one link to `href="#Proposal"` (capital P). Does it still work?
5. Link to a section that doesn't exist (`#nowhere`). What happens?
6. On Project 07's `about.html`, add an `id` to a paragraph and link to it from `index.html` using `about.html#your-id`.

---

## Check yourself

- What makes `id` different from other attributes you've seen?
- What is a URL fragment?
- How do you link to a section on a *different* page?
- Why should `id` values never change once your page is public?
- Why is a table of contents better as a list (coming in Project 10)?

**Next:** Project 09, Pet Photos (images)
