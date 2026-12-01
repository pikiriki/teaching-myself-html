# Project 11: Tech Glossary

**New concept:** description lists: `<dl>`, `<dt>` and `<dd>`

Project 10's lists were lists of single items. A **description list** is a list of **pairs**: a term and its description, a name and its value, a question and its answer.

---

## The code (key parts)

```html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language. Describes the structure...</dd>

  <dt>CSS</dt>
  <dd>Cascading Style Sheets. Controls how a web page looks.</dd>
</dl>

<!-- Two terms, one description -->
<dt>Tag</dt>
<dt>Markup</dt>
<dd>The labels in angle brackets...</dd>

<!-- One term, two descriptions -->
<dt>Element</dt>
<dd>An opening tag, its content and its closing tag...</dd>
<dd>In the browser, one node in the page's tree...</dd>
```

See [index.html](index.html) for the full file.

---

## Theory

### The three elements

| Element | Name | Contains |
|---------|------|----------|
| `<dl>` | Description list | The whole list of groups |
| `<dt>` | Description **term** | The name, term or key |
| `<dd>` | Description **details** | The definition, description or value |

By default, browsers indent each `<dd>` under its `<dt>`.

### Groups can be flexible

Each group is one or more `<dt>`s followed by one or more `<dd>`s:

| Pattern | Use |
|---------|-----|
| 1 term → 1 description | A normal glossary entry |
| 2 terms → 1 description | Synonyms that share a meaning |
| 1 term → 2 descriptions | A word with several meanings |

### Uses beyond glossaries

The name changed from "definition list" (HTML4) to **description list** (HTML5) because it's used for any **name–value** pairs:

- Metadata: *Author: Saikat*, *Published: 2026*
- Product specs: *Weight: 1.2 kg*, *Colour: Black*
- Contact details: *Phone*, *Email*
- Simple FAQ-style question and answer pairs
- Settings or stats in a dashboard

### Content rules

- `<dt>` holds short phrasing content: text, links, `<strong>`, `<em>`. **No headings or blocks.**
- `<dd>` can hold almost anything, including paragraphs, images and other lists (see the "Learned before" entry).
- The only direct children of `<dl>` should be `<dt>` and `<dd>` (or `<div>`s wrapping each group, which you'll learn in Project 19).

### Which list should you use?

| Content | Element |
|---------|---------|
| Items where order doesn't matter | `<ul>` |
| Steps or rankings | `<ol>` |
| Pairs of term and value | `<dl>` |

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Put an `<h3>` inside a `<dt>` and run the [validator](https://validator.w3.org/#validate_by_input). What does it say?
2. Put a `<dd>` before any `<dt>` in a `<dl>`. Is it valid?
3. Add 5 terms you've learned in this roadmap (attribute, entity, void element, fragment, alt text) to the glossary.
4. Make a "My Profile" description list with your name, city, favorite food and hobbies (hobbies as a `<ul>` inside a `<dd>`).
5. Turn on VoiceOver (`Cmd + F5`) and listen to how a description list is announced. Compare it with a `<ul>`.

---

## Check yourself

- What do `dl`, `dt` and `dd` stand for?
- Why was "definition list" renamed to "description list"?
- How do you give one term two meanings?
- Name 3 uses for a description list other than a glossary.
- What content is *not* allowed inside a `<dt>`?

**Next:** Project 12, Quotes Wall (quotes, citations, abbreviations and dates)
