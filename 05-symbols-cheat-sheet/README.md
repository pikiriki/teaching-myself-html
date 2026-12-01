# Project 05: Symbols Cheat Sheet

**New concept:** HTML entities (`&lt;`, `&amp;`, `&copy;`, `&nbsp;`) and comments (`<!-- -->`)

How do you show the text `<p>` on a page when the browser treats `<p>` as a tag? And how do you leave notes in your code that visitors never see? This project answers both questions.

---

## The code (key parts)

```html
<!-- Section 1: characters that HTML itself uses -->
<p>To show a paragraph tag as text, write: &lt;p&gt;Hello&lt;/p&gt;</p>
<p>Fish &amp; Chips</p>

<p>&copy; = &#169; = &#xA9;</p>
<p>Speed: 100&nbsp;km/h, Mr.&nbsp;Sharma</p>
```

See [index.html](index.html) for the full file.

---

## Theory

### What is an entity?

An **entity** is a code that stands for a character. It always:
- starts with `&`
- ends with `;`

```
&lt;     →  <
&copy;   →  ©
```

### Why you need them

**1. Reserved characters.** HTML uses some characters for its own syntax. To show them as text, use an entity:

| Character | Entity | Why it's needed |
|-----------|--------|-----------------|
| `<` | `&lt;` (less than) | Otherwise it starts a tag |
| `>` | `&gt;` (greater than) | Pairs with `&lt;` |
| `&` | `&amp;` | Otherwise it starts an entity |
| `"` | `&quot;` | Inside attribute values in double quotes |
| `'` | `&apos;` | Inside attribute values in single quotes |

`&lt;` and `&amp;` are the two that really matter. You'll use them constantly when you show code on a page (Project 13).

**2. Characters that are hard to type**, such as `©`, `→`, `×` and `€`. With UTF-8 (Project 01) you *can* type them directly, but entities are handy when your keyboard doesn't have them.

### Three ways to write an entity

| Type | Format | Example for © |
|------|--------|---------------|
| Named | `&name;` | `&copy;` |
| Decimal | `&#number;` | `&#169;` |
| Hexadecimal | `&#xhex;` | `&#xA9;` |

Every character has a number (its **Unicode code point**). Not every character has a name, so the ₹ symbol and emoji are written by number: `&#8377;`, `&#128512;`.

### `&nbsp;`: non-breaking space

`&nbsp;` is a space with two special powers:

1. **No line break.** The browser will never wrap the line at that space, so `10&nbsp;PM` always stays together. Use it between a number and its unit, and after titles like `Mr.`.
2. **No collapsing.** Several `&nbsp;` in a row all show. (Don't use them for layout, though. That's CSS's job.)

### Comments

```html
<!-- This is a comment -->
```

- The browser ignores everything between `<!--` and `-->`.
- A comment can span multiple lines.
- Use comments to explain *why* code exists, to label sections, or to temporarily disable code.

**Warning:** comments are **not private**. Anyone can see them with **View Page Source**. Never put passwords, keys or private notes in them.

Comments can't be nested: the first `-->` ends the comment.

---

## Run it

```bash
open index.html
```

Then right-click and choose **View Page Source** to compare the source with what the page shows.

---

## Experiments

1. Replace `&lt;p&gt;` with a real `<p>`. What happens on the page?
2. Write `Fish & Chips` without `&amp;`. It still works, so why use `&amp;`? Then try `&copy` (with no semicolon) and `AT&T;`. Run each through the [validator](https://validator.w3.org/#validate_by_input).
3. Make the window very narrow and watch `100&nbsp;km/h`. Does it ever split across lines?
4. Look up the code for ♥ in a Unicode table and write it as a decimal entity.
5. Put a comment inside another comment. Where does it break?
6. Comment out the whole "Useful symbols" section to hide it, then uncomment it.

---

## Check yourself

- What two characters does every entity start and end with?
- Which two characters must you always escape when writing them as text?
- Write © in all three entity formats.
- What two special powers does `&nbsp;` have?
- Is it safe to put a password in an HTML comment? Why not?

**Next:** Project 06, Favorite Websites (links)
