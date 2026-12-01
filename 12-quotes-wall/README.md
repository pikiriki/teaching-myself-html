# Project 12: Quotes Wall

**New concept:** `<blockquote>`, `<q>`, `<cite>`, `<abbr>` and `<time>`

These elements describe **where words come from**: quotes from other people, the works they appear in, abbreviations, and dates. Software (search engines, screen readers, calendar apps) can understand all of them.

---

## The code (key parts)

```html
<blockquote cite="https://www.w3.org/WAI/">
  <p>The power of the Web is in its universality...</p>
</blockquote>
<p>&mdash; Tim Berners-Lee, ... <abbr title="Web Accessibility Initiative">WAI</abbr> in <time datetime="1997">1997</time></p>

<p>Knuth warned that <q>premature optimization is the root of all evil</q>,
   in his paper <cite>Structured Programming with go to Statements</cite></p>

<time datetime="2026-12-15T18:30">15 December at 6:30 PM</time>
```

See [index.html](index.html) for the full file.

---

## Theory

### `<blockquote>` vs `<q>`

| Element | Type | Use for | Browser adds |
|---------|------|---------|--------------|
| `<blockquote>` | Block | A **long** quote that stands on its own | Indentation |
| `<q>` | Inline | A **short** quote inside a sentence | Quotation marks automatically |

- `<blockquote>` usually contains `<p>` elements.
- Don't type your own quotation marks around `<q>`. The browser adds them, in the right style for the page's `lang`.
- Both accept a `cite` attribute: the **URL** of the source. It isn't shown on the page, but it's machine-readable.

**Who said it?** The speaker's name goes **outside** the `<blockquote>`, because a blockquote must only contain the quoted words.

### `<cite>`: the title of a work

`<cite>` marks the **title of a creative work**: a book, paper, film, song, painting or website. Browsers show it in italics.

```html
<cite>Profiles of the Future</cite>       ✓ title of a book
<cite>Arthur C. Clarke</cite>             ✗ a person is not a work
```

Don't confuse the `<cite>` **element** (a visible title) with the `cite` **attribute** (a hidden source URL).

### `<abbr>`: abbreviations

```html
<abbr title="HyperText Markup Language">HTML</abbr>
```

- The `title` attribute holds the full form. Most browsers show it as a tooltip when you hover (and add a dotted underline).
- Tooltips don't work on touchscreens, so it's good practice to also spell out the full form in the text the first time you use an abbreviation.

### `<time>`: machine-readable dates

People write dates in many ways ("1 Dec", "12/01", "next Tuesday"). Computers need one exact format. `<time>` provides both:

```html
<time datetime="2026-12-01">1 December 2026</time>
              ↑                ↑
       for machines       for humans
```

The `datetime` format:

| Meaning | `datetime` value |
|---------|------------------|
| A year | `1997` |
| A month | `1974-12` |
| A date | `2026-12-01` (YYYY-MM-DD) |
| A time | `09:00` (24-hour clock) |
| Date and time | `2026-12-15T18:30` (`T` separates them) |
| A duration | `PT2M30S` (P = period, T = time, 2 minutes 30 seconds) |

If the visible text is already in this format, you can leave `datetime` out: `<time>2026-12-01</time>`.

**Who uses it?** Search engines (showing dates in results), browsers and extensions (adding events to calendars), and screen readers.

---

## Run it

```bash
open index.html
```

Hover over each abbreviation to see its tooltip.

---

## Experiments

1. Add `lang="fr"` to the `<html>` element and reload. How do the `<q>` quotation marks change? (Change it back afterwards.)
2. Type your own `"` marks around the `<q>` text. What happens?
3. Write `<time datetime="1 Dec 2026">` and run the [validator](https://validator.w3.org/#validate_by_input). What does it say?
4. Add your favorite quote as a `<blockquote>`, with the speaker and source.
5. Add an event with a start date and time using `<time>`.
6. Hover over an `<abbr>` on your phone (or with DevTools device mode). Does the tooltip appear?

---

## Check yourself

- When do you use `<blockquote>` and when `<q>`?
- Should the speaker's name go inside a `<blockquote>`? Why not?
- What's the difference between the `cite` attribute and the `<cite>` element?
- Write a `<time>` element for 25 December 2026 at 8 PM.
- Why should you spell out an abbreviation in the text, not only in `title`?

**Next:** Project 13, Code Tutorial (showing code on a page)
