# Project 02: About Me

**New concept:** headings (`<h1>` to `<h6>`) and paragraphs (`<p>`)

In Project 01 the body held plain text, so the browser had no idea what that text *was*. Now you'll give text **meaning**: this part is a heading, and this part is a paragraph.

---

## The code (body only)

The skeleton is the same as in Project 01. Only the `<body>` is new:

```html
<h1>About Me</h1>
<p>Hi! I'm a beginner web developer...</p>

<h2>My Background</h2>
<p>I grew up in a small town...</p>

<h2>My Hobbies</h2>
<h3>Reading</h3>
<p>I enjoy science fiction...</p>
<h3>Cricket</h3>
<p>I play every weekend...</p>
```

See [index.html](index.html) for the full file.

---

## Theory

### Headings: `<h1>` to `<h6>`

HTML has 6 levels of heading. `h1` is the most important and `h6` the least.

| Tag | Use it for | Like a book's... |
|-----|-----------|------------------|
| `<h1>` | The main topic of the page | Book title |
| `<h2>` | Major sections | Chapters |
| `<h3>` | Subsections of an `h2` | Sections in a chapter |
| `<h4>`–`<h6>` | Deeper levels (rarely needed) | Sub-sub-sections |

Headings build the **outline** of the page. Here's this page's outline:

```
h1  About Me
├── h2  My Background
├── h2  My Hobbies
│   ├── h3  Reading
│   └── h3  Cricket
└── h2  My Goals
    ├── h3  This Year
    └── h3  Long Term
        └── h4  Skills to Learn
            └── h5 ... └── h6 ...
```

### Headings rules

1. **Use one `<h1>` per page.** It tells everyone what the page is about.
2. **Don't skip levels.** Going from `h2` to `h4` breaks the outline, like a chapter that jumps straight to "section 1.1.1".
3. **Pick a heading for its meaning, not its size.** Never use `<h3>` just because you want smaller text. Size is CSS's job (later).
4. **Use headings only for headings.** Never use them to make ordinary text bold or big.

### Why headings matter

- **Screen readers:** blind users jump between headings to skim a page, the way you skim by looking at bold titles. Most screen-reader users navigate this way.
- **Search engines:** Google uses headings to understand what your page covers.
- **You:** a clear outline makes code easier to read and maintain.

### Paragraphs: `<p>`

`<p>` wraps a block of related sentences.

- Each paragraph starts on a new line, with space above and below it (browsers add this space by default).
- **Line breaks in your code are ignored.** Inside a `<p>`, pressing Enter in your editor does *not* create a new line on the page. The browser joins it all into one flowing paragraph. (Project 03 covers exactly why this happens.)
- Don't nest a `<p>` inside another `<p>`. Paragraphs can't contain blocks.

### Block elements

Headings and paragraphs are **block** elements: each one starts on a new line and takes the full width available. Text in Project 01 had no blocks, so it just flowed.

---

## Run it

```bash
open index.html
```

Notice that headings get smaller from `h1` to `h6`. That's only the browser's **default** styling. The *meaning* is what matters.

---

## Experiments

1. Look at the third paragraph. It spans 3 lines in the code. How many lines does it take on the page? Now make the browser window narrower. What happens?
2. Install a heading-outline browser extension, such as "HeadingsMap", and view this page's outline. Then change `<h3>Reading</h3>` to `<h5>Reading</h5>` and look at the outline again. What looks wrong?
3. Add a second `<h1>`, then run the page through the [W3C Validator](https://validator.w3.org/#validate_by_input). It reports nothing, and the browser shows the page anyway. Now skip a heading level (`h2` straight to `h4`) and validate again. The validator catches this mistake, but not the second `<h1>`. That's why you need to know the rules yourself.
4. Put a `<p>` inside another `<p>`, then use **Inspect** to see what the browser did to your code.
5. On macOS, turn on VoiceOver (`Cmd + F5`). Press `Ctrl + Option + Cmd + H` to jump from heading to heading. This is how blind users skim. Press `Cmd + F5` again to turn it off.
6. Rewrite the page with your own real bio.

---

## Check yourself

- How many `<h1>` elements should a page have, and why?
- Why is jumping from `<h2>` straight to `<h4>` a mistake?
- You want some text to look smaller. Should you use `<h5>`? Why or why not?
- What happens to line breaks you type inside a `<p>`?
- Name 2 groups (people or programs) that rely on headings.

**Next:** Project 03, Poem Page (whitespace collapsing, `<br>` and `<hr>`)
