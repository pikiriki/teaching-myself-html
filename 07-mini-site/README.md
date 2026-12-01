# Project 07: Mini 3-Page Site

**New concept:** relative paths and folder structure (`./`, `../`)

Until now every project was a single page. Real websites are many pages that link to each other. To link to *your own* files, you use **relative paths**.

---

## The files

```
07-mini-site/
├── index.html          ← home page
├── about.html
├── contact.html
└── blog/
    └── first-post.html
```

## The code (key parts)

From `index.html` (in the main folder):

```html
<a href="about.html">About</a>
<a href="blog/first-post.html">Blog</a>
```

From `blog/first-post.html` (inside the `blog` folder):

```html
<a href="../index.html">Home</a>
<a href="first-post.html">Blog</a>
```

From `contact.html`, linking to another project:

```html
<a href="../06-favorite-websites/index.html">Favorite Websites</a>
```

---

## Theory

### Absolute vs relative URLs

| Type | Example | Starts from... |
|------|---------|----------------|
| Absolute | `https://github.com/` | Nowhere: it's a complete address |
| Relative | `about.html` | **The folder of the current page** |

A relative path is like giving directions from where you're standing: "next door", "upstairs and to the left".

### Path rules

Imagine you're standing in the folder that holds the current page:

| Path | Meaning |
|------|---------|
| `about.html` | A file in **this** folder |
| `./about.html` | Same thing (`.` means "this folder") |
| `blog/first-post.html` | Go **into** the `blog` folder, then open the file |
| `../index.html` | Go **up** one folder (`..` means "parent folder"), then open the file |
| `../../file.html` | Go up two folders |
| `/about.html` | Start from the **root** of the website (only works on a web server) |

### Walk through it

You're on `blog/first-post.html` and want the home page:

```
07-mini-site/          ← ② ".." takes you up here
├── index.html         ← ③ then open index.html
└── blog/
    └── first-post.html   ← ① you are here
```

So the path is `../index.html`.

### Why relative paths are better for your own pages

- **Portable:** move the whole folder to another computer or a web host, and every link still works.
- **Shorter:** no domain name to repeat.

### `index.html` is special

When a web server gets a request for a folder (`example.com/blog/`), it looks for `index.html` inside it automatically. That's why the home page is always called `index.html`.

### Naming files

- Use **lowercase** letters: `About.html` and `about.html` are different files on most web servers.
- Use **hyphens, not spaces**: `first-post.html`, not `first post.html`.
- Don't use special characters.

### The navigation bar

Every page repeats the same links at the top. In Project 16 you'll learn the proper `<nav>` element for this.

---

## Run it

```bash
open index.html
```

Click every link on every page and check that none are broken.

---

## Experiments

1. In `blog/first-post.html`, change `../index.html` to `index.html`. Click it. What error do you get, and why?
2. Rename `about.html` to `About.html`. Do the links still work on your Mac? (macOS is usually case-insensitive, but most web servers aren't.)
3. Add a second blog post, `blog/second-post.html`, and link the two posts to each other.
4. Make a folder `blog/2026/` with a post inside it. Write its link back to the home page (hint: `../../`).
5. Copy the whole `07-mini-site` folder to your Desktop. Do the links inside it still work? Does the link to Project 06 still work? Why not?
6. Add a link to the `blog` folder itself: `href="blog/"`. What happens when you open it from your disk?

---

## Check yourself

- What does `..` mean in a path? What does `.` mean?
- You're in `a/b/page.html`. Write the path to `a/home.html`.
- Why are relative paths better for links within your own site?
- Why is the home page called `index.html`?
- Why should file names be lowercase, with no spaces?

**Next:** Project 08, Long Article with a Table of Contents (`id` and fragment links)
