# Project 03: Poem Page

**New concept:** whitespace collapsing, `<br>` and `<hr>`

In Project 02 you saw that pressing Enter inside a `<p>` didn't create a new line on the page. Now you'll learn why, and how to break lines when the content really needs it, as in a poem.

---

## The code (key parts)

```html
<p>
  "Hope" is the thing with feathers -<br>
  That perches in the soul -<br>
  And sings the tune without the words -<br>
  And never stops - at all -
</p>

<hr>

<p>Emily      Dickinson     wrote     this     poem     around     1861.</p>
```

See [index.html](index.html) for the full file.

---

## Theory

### Whitespace collapsing

**Whitespace** means spaces, tabs and line breaks (newlines). In HTML, the browser **collapses** it:

1. Any run of whitespace (5 spaces, a tab, 3 newlines) becomes **one single space**.
2. Whitespace at the start and end of a block is removed.

So this code:

```html
<p>Emily      Dickinson     wrote
   this poem</p>
```

shows as: `Emily Dickinson wrote this poem`.

**Why?** It lets you indent and format your code neatly without changing how the page looks. Your code layout and the page layout are separate things.

### `<br>`: line break

`<br>` forces a new line **inside** a block of text. It's a void element, so it has no closing tag.

**Use `<br>` only when the line break is part of the content:**
- Lines of a poem or song
- Lines of a postal address

**Never use `<br>` to add space between things.** This is wrong:

```html
<p>Paragraph one</p>
<br><br><br>
<p>Paragraph two</p>
```

Spacing is a job for CSS. If text forms separate ideas, use separate `<p>` elements, as each stanza does here.

### `<hr>`: thematic break

`<hr>` (horizontal rule) marks a **change of topic** between paragraphs, like the `* * *` you see between scenes in a novel. Browsers draw it as a horizontal line. It's also a void element.

Here it separates the poem from the notes about the poem.

> It used to mean "draw a line". In HTML5 it means "the topic changes here". Use it for that meaning, not just to get a line.

### `<br>` vs `<p>` vs `<hr>`

| You want... | Use |
|-------------|-----|
| A new line inside the same block of text | `<br>` |
| A new block of related sentences | `<p>` |
| A shift to a different topic | `<hr>` |
| Extra space or a decorative line | CSS (later) |

---

## Run it

```bash
open index.html
```

Compare the "Without line breaks" and "With line breaks" versions of the first stanza.

---

## Experiments

1. Add 20 spaces between two words in any paragraph. How many spaces appear on the page?
2. Remove all the indentation in the poem paragraphs. Does the page change?
3. Replace the 3 stanza `<p>` elements with one `<p>` that uses `<br><br>` between stanzas. It looks similar, so why is it worse? (Think about what a screen reader announces.)
4. Write `<br></br>` instead of `<br>`. Inspect the page. What did the browser do?
5. Copy the poem text on the page and paste it into a text editor. Do the `<br>` line breaks come along?
6. Write your own address using one `<p>` and `<br>`s.

---

## Check yourself

- What happens to 10 spaces in a row in HTML?
- Why does HTML collapse whitespace? What's the benefit?
- Give 2 good uses for `<br>` and 1 bad use.
- What does `<hr>` mean in HTML5, beyond "draw a line"?
- Why are `<br>` and `<hr>` written without closing tags?

**Next:** Project 04, News Snippet (inline text semantics)
