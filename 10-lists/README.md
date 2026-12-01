# Project 10: Shopping & To-Do Lists

**New concept:** lists: `<ul>`, `<ol>`, `<li>`, nesting, `start`, `reversed` and `type`

Lists are everywhere on the web: menus, steps, search results, product features. They're among the most-used structures in HTML.

---

## The code (key parts)

```html
<ul>
  <li>Fruit
    <ul>
      <li>Bananas</li>
      <li>Mangoes</li>
    </ul>
  </li>
  <li>Bread</li>
</ul>

<ol>
  <li>Finish <strong>Project 10</strong></li>
  <li>Read the MDN page on lists</li>
</ol>

<ol start="5">...</ol>
<ol reversed>...</ol>
<ol type="A">...</ol>
```

See [index.html](index.html) for the full file.

---

## Theory

### Two kinds of list

| Element | Name | Use when the order... | Default marker |
|---------|------|-----------------------|----------------|
| `<ul>` | Unordered list | **doesn't** matter (shopping, features) | • bullets |
| `<ol>` | Ordered list | **does** matter (steps, rankings, directions) | 1. 2. 3. |

Each item is an `<li>` (**list item**).

**How to choose:** would reordering the items change the meaning? If yes, use `<ol>`. If no, use `<ul>`.

### The golden rule

**A `<ul>` or `<ol>` may only contain `<li>` elements as direct children.**

```html
<!-- WRONG -->
<ul>
  <p>Fruit</p>
  <ul>...</ul>
</ul>

<!-- RIGHT -->
<ul>
  <li>Fruit
    <ul>...</ul>
  </li>
</ul>
```

An `<li>` can contain almost anything: text, links, images, paragraphs, even another list.

### Nesting lists

To make a sub-list, put the new `<ul>` or `<ol>` **inside an `<li>`**, after that item's text. Browsers automatically change the bullet style for each level (• → ◦ → ▪).

You can mix types: an `<ol>` of steps can contain a `<ul>` of options.

### `<ol>` attributes

| Attribute | Example | Effect |
|-----------|---------|--------|
| `start` | `<ol start="5">` | Start counting at 5 |
| `reversed` | `<ol reversed>` | Count down (3, 2, 1) |
| `type` | `<ol type="A">` | Numbering style: `1`, `A`, `a`, `I` or `i` |
| `value` (on `<li>`) | `<li value="10">` | Jump the count to 10 from this item onward |

`reversed` is a **boolean attribute**: it doesn't need a value. Just writing it switches it on.

### Why not just type "1." or "•"?

- Screen readers announce "list, 4 items", which tells users how long the list is and lets them skip it.
- Numbers update automatically when you add or remove items.
- CSS can restyle every list on a site at once.

### Lists are used for more than lists

On real websites, lists hold:
- Navigation menus (Project 16)
- A table of contents (go back to Project 08 and convert its links to an `<ol>`!)
- Image galleries and product cards
- Comments and search results

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Put a `<p>` directly inside a `<ul>` (not inside an `<li>`) and run the [validator](https://validator.w3.org/#validate_by_input). What error appears?
2. Nest a list 4 levels deep. How do the bullets change at each level?
3. Add `value="10"` to the second `<li>` in the to-do list. What happens to the numbers after it?
4. Turn on VoiceOver (`Cmd + F5`) and listen to the shopping list. What does it announce before the items?
5. Rewrite Project 08's table of contents as an `<ol>` of links.
6. Write the steps for making your favorite drink as an `<ol>`, with a nested `<ul>` of ingredients in step 1.

---

## Check yourself

- When do you use `<ol>` and when `<ul>`?
- What is the only element allowed as a direct child of a `<ul>`?
- Where exactly does a nested list go?
- How would you make a list that counts 10, 9, 8...?
- What is a boolean attribute? Give an example.

**Next:** Project 11, Tech Glossary (description lists)
