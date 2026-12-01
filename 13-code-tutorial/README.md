# Project 13: Code Tutorial

**New concept:** showing code with `<pre>`, `<code>`, `<kbd>`, `<samp>` and `<var>`

Every programming tutorial, documentation site and Stack Overflow answer uses these elements. Here you'll learn how to show code, keyboard keys and program output so that they look right and *mean* the right thing.

---

## The code (key parts)

```html
<p>Press <kbd>Cmd</kbd> + <kbd>Space</kbd> ...</p>

<pre><code>mkdir my-site
cd my-site
touch index.html</code></pre>

<p>The <code>mkdir</code> command makes a directory...</p>

<pre><samp>/Users/yourname/my-site</samp></pre>

<pre><code>&lt;h1&gt;Hello &amp; welcome!&lt;/h1&gt;</code></pre>

<p>The area is <var>w</var> &times; <var>h</var></p>
```

See [index.html](index.html) for the full file.

---

## Theory

### The five elements

| Element | Meaning | Default look | Type |
|---------|---------|--------------|------|
| `<code>` | Computer code | Monospace font | Inline |
| `<pre>` | **Preformatted** text: whitespace is kept exactly | Monospace font, no wrapping | Block |
| `<kbd>` | Keyboard input: keys or text the user types | Monospace font | Inline |
| `<samp>` | Sample **output** from a program | Monospace font | Inline |
| `<var>` | A variable in maths or code | Italics | Inline |

### `<pre>`: whitespace collapsing is turned off

Remember whitespace collapsing from Project 03? `<pre>` switches it **off**. Every space, tab and newline shows exactly as typed. That's essential for code, where indentation matters.

### `<pre><code>`: the standard pattern for code blocks

```html
<pre><code>line one
line two</code></pre>
```

- `<pre>` keeps the formatting.
- `<code>` says "this is code".
- `<code>` on its own is for **inline** code inside a sentence.

**Watch the first line.** Everything inside `<pre>` counts, including the newline right after `<pre><code>` and any indentation. That's why the code starts on the same line as the tags and isn't indented to match the HTML around it.

### Showing HTML inside HTML

To show `<h1>` as text, escape it with the entities from Project 05:

| Character | Write |
|-----------|-------|
| `<` | `&lt;` |
| `>` | `&gt;` |
| `&` | `&amp;` |

`<pre>` does **not** escape anything for you. Tags inside it are still treated as tags.

### `<kbd>`: keys and input

- A single key: `<kbd>Enter</kbd>`
- A key combination: nest the `<kbd>`s inside an outer `<kbd>`: `<kbd><kbd>Cmd</kbd> + <kbd>C</kbd></kbd>`
- Text the user should type: `type <kbd>Terminal</kbd>`

### `<code>`, `<kbd>` or `<samp>`?

Ask **who produces the text**:

| Who | Element |
|-----|---------|
| The programmer writes it in a file | `<code>` |
| The user types or presses it | `<kbd>` |
| The computer prints it | `<samp>` |

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Remove `<pre>` from the HTML example (keep `<code>`). What happens to the indentation and line breaks?
2. Replace `&lt;h1&gt;` with a real `<h1>` inside the `<pre><code>` block. What does the browser show?
3. Indent the `<pre><code>` content to line up with the surrounding HTML. How does the page change?
4. Make the window narrow. What happens to a long line inside `<pre>`? (Scrolling and wrapping are controlled with CSS.)
5. Write a mini tutorial for 3 VS Code shortcuts using nested `<kbd>`.
6. Show the code for Project 01 inside this page using `<pre><code>`.

---

## Check yourself

- What does `<pre>` do to whitespace?
- Why do `<pre>` and `<code>` go together for code blocks?
- How do you show the text `<p>` inside a code block?
- Which element is right for: a terminal command, the terminal's reply, a key to press?
- How do you mark up the shortcut Ctrl + Shift + P?

**Next:** Project 14, Class Timetable (basic tables)
