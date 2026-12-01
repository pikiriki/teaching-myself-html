# Project 04: News Snippet

**New concept:** inline text semantics (`<strong>`, `<em>`, `<mark>`, `<small>`, `<sub>`, `<sup>`, `<del>`, `<ins>`)

Headings and paragraphs give meaning to **blocks** of text. Now you'll give meaning to **words inside** a block.

---

## The code (key parts)

```html
<p>... stay open until <del>8 PM</del> <ins>10 PM</ins> on weekdays.</p>
<p><strong>The library will be closed this Sunday</strong> for maintenance.</p>
<p>"We <em>really</em> want students to have a quiet place to study,"</p>
<p>... covers 120 m<sup>2</sup> ... water (H<sub>2</sub>O) ...</p>
<p>... searching for <mark>study rooms</mark> ...</p>
<p><small>Correction: An earlier version ...</small></p>
```

See [index.html](index.html) for the full file.

---

## Theory

### Block vs inline

- **Block** elements (`<h1>`, `<p>`, `<hr>`) start on a new line and take the full width.
- **Inline** elements sit **inside** a line of text and don't break the flow.

Every tag in this project is inline. They go *inside* a `<p>` or heading, never around one.

### The tags

| Tag | Meaning | Default look | Example |
|-----|---------|--------------|---------|
| `<strong>` | **Strong importance**, seriousness or urgency | Bold | `<strong>Closed Sunday</strong>` |
| `<em>` | **Stress emphasis**: changes how a sentence is read aloud | Italic | `We <em>really</em> want` |
| `<mark>` | **Highlighted** because it's relevant right now (such as a search match) | Yellow background | `<mark>study rooms</mark>` |
| `<small>` | **Side comments** and fine print: legal notes, copyright, captions | Smaller text | `<small>Correction...</small>` |
| `<sub>` | **Subscript**: chemical formulas, math indexes | Lowered text | `H<sub>2</sub>O` |
| `<sup>` | **Superscript**: exponents, ordinals, footnote numbers | Raised text | `m<sup>2</sup>`, `3<sup>rd</sup>` |
| `<del>` | Text that was **deleted** from the document | Strikethrough | `<del>8 PM</del>` |
| `<ins>` | Text that was **inserted** into the document | Underline | `<ins>10 PM</ins>` |

### `<em>` changes the meaning

Read these aloud, stressing the word in `<em>`:

- `<em>I</em> didn't eat the cake.` → someone else did.
- `I didn't eat the <em>cake</em>.` → I ate something else.

Screen readers can change their voice for `<em>`, so the meaning reaches listeners too.

### Meaning vs look: `<b>`, `<i>`, `<u>`, `<s>`

There are also "presentational-looking" tags. HTML5 redefined each one with a meaning:

| Tag | Use it for | Instead of |
|-----|------------|------------|
| `<b>` | Draws attention **without** extra importance (keywords, product names) | `<strong>` when it isn't important |
| `<i>` | A different voice: foreign words, technical terms, thoughts, ship names | `<em>` when it isn't stressed |
| `<u>` | Unarticulated annotation, such as marking a spelling mistake | Rarely needed |
| `<s>` | No longer accurate or relevant (like an old price) | `<del>` when it isn't an edit to the document |

**The rule:** choose a tag for what the text *means*, never for how it looks. If you only want bold, italic or yellow, that's a job for CSS.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Swap `<strong>` for `<b>`. Does the page look different? Is the *meaning* different?
2. Change which word in the quote is wrapped in `<em>`. How does the meaning of the sentence change?
3. Try putting a `<p>` inside a `<strong>`. Inspect the page. What did the browser do?
4. Write the formula for carbon dioxide (CO₂) and the equation E = mc² using `<sub>` and `<sup>`.
5. Add a `datetime` attribute to `<del>` and `<ins>` (for example `datetime="2026-12-01"`) to record when the edit happened.
6. Turn on VoiceOver (`Cmd + F5`) and listen to the page. Which tags change what you hear? (Support varies between screen readers.)

---

## Check yourself

- What's the difference between block and inline elements?
- When should you use `<strong>`, and when `<b>`?
- When should you use `<em>`, and when `<i>`?
- How is `<del>` different from `<s>`?
- Write water and "the 2nd floor" using the correct tags.

**Next:** Project 05, Symbols Cheat Sheet (HTML entities and comments)
