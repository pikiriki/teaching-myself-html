# Project 30: FAQ Page

**New concept:** `<details>` and `<summary>`: an accordion with no JavaScript

FAQ pages, "show more" sections and spoilers all **hide content until the user asks for it**. HTML has a built-in element for this, and it works with the keyboard and screen readers automatically.

---

## The code (key parts)

```html
<details open>
  <summary>Do I need to install anything?</summary>
  <p>No. A text editor and a web browser are all you need.</p>
</details>

<details name="levels">
  <summary>What is in Level 1?</summary>
  <p>Text, headings, entities and links.</p>
</details>
<details name="levels">
  <summary>What is in Level 4?</summary>
  <p>Images, audio, video, iframes and SVG.</p>
</details>
```

See [index.html](index.html) for the full file.

---

## Theory

### How it works

```html
<details>
  <summary>The visible question</summary>
  Everything else is hidden until the summary is clicked.
</details>
```

- `<details>` is a **disclosure widget**: a box that opens and closes.
- `<summary>` must be the **first child**. It's always visible and acts as the toggle button.
- Everything after the summary is hidden while the box is closed.
- Browsers add a ▶ triangle that turns to ▼ when open.

### What you get for free

- Click or tap the summary to toggle it.
- It's reachable with `Tab`, and `Enter` or `Space` toggles it.
- Screen readers announce it as "collapsed" or "expanded".
- The browser's find-in-page (`Cmd + F`) **opens** closed details to show matches (in supporting browsers).

All of this would take dozens of lines of JavaScript to build yourself, and most hand-built versions get the accessibility wrong.

### Attributes

| Attribute | Effect |
|-----------|--------|
| `open` | Starts open. A boolean attribute: it's added and removed as the user toggles. |
| `name` | Details elements with the **same `name`** form an **exclusive accordion**: opening one closes the others, like radio buttons. |

The `name` attribute is newer (supported in all major browsers since 2024). In older browsers they simply work independently, so it's safe to use.

### What can go inside

- In `<summary>`: short phrasing content (text, `<strong>`, `<code>`). **Avoid putting links or buttons inside it**, because clicking them would also toggle the box.
- After the summary: anything: paragraphs, lists, images, even more `<details>` (nested).

### Good uses

- FAQs
- "Show more" for long descriptions
- Spoilers and answers to quizzes
- Advanced options in a form ("Show advanced settings")
- A transcript under a video or podcast (try adding one to Project 21!)

### When not to use it

- **Don't hide essential content.** Some users never open these boxes. Important information should be visible.
- **Not for tabs or menus.** Those are different widgets with different keyboard behaviour.
- **Not for pop-ups.** That's Project 31.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Use only the keyboard: `Tab` to each question and press `Enter` or `Space`.
2. Open one Level question, then another. What happens to the first? Remove `name` from all three and try again.
3. Press `Cmd + F` and search for "validator" while its answer is closed. Does it open?
4. Move the `<summary>` to the end of a `<details>`. What does the browser do? Run the [validator](https://validator.w3.org/#validate_by_input).
5. Inspect a `<details>` element in DevTools and watch the `open` attribute appear and disappear as you click.
6. Add a collapsible transcript to Project 21's podcast page.

---

## Check yourself

- Where must the `<summary>` go?
- What does the `open` attribute do?
- How do you make an accordion where only one item can be open at a time?
- Why shouldn't you put a link inside a `<summary>`?
- Name 2 situations where `<details>` is the wrong choice.

**Next:** Project 31, Popup Newsletter (`popover` and `<dialog>`)
