# Project 15: Report Card

**New concept:** advanced tables: `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `colspan`, `rowspan` and `scope`

Real-world tables have titles, grouped headers, merged cells and totals rows. This project covers all of them.

---

## The code (key parts)

```html
<table>
  <caption>Term results for Class 10, 2026</caption>

  <thead>
    <tr>
      <th scope="col" rowspan="2">Subject</th>
      <th scope="colgroup" colspan="2">Term 1</th>
      ...
    </tr>
    <tr>
      <th scope="col">Theory</th>
      ...
    </tr>
  </thead>

  <tbody>
    <tr>
      <th scope="row">Maths</th>
      <td colspan="2">75</td>
      ...
    </tr>
  </tbody>

  <tfoot>
    <tr>
      <th scope="row" colspan="5">Grand total</th>
      <td>557</td>
    </tr>
  </tfoot>
</table>
```

See [index.html](index.html) for the full file.

---

## Theory

### `<caption>`: the table's title

- It must be the **first** child of `<table>`.
- Screen readers announce it when a user enters the table, so they know what the table is about before hearing any data.
- It's better than a heading above the table, because it's connected to the table itself.

### Table sections: `<thead>`, `<tbody>`, `<tfoot>`

| Section | Contains |
|---------|----------|
| `<thead>` | The header row(s) |
| `<tbody>` | The main data rows |
| `<tfoot>` | Summary rows (totals, averages) |

Why use them?
- They describe the **structure** clearly.
- When printing a long table, browsers can repeat the `<thead>` at the top of every page.
- CSS and JavaScript can target each section separately (for example, sorting only the body rows).

If you don't write `<tbody>`, the browser adds one for you. You saw that in Project 14's experiment 6.

### Merging cells: `colspan` and `rowspan`

| Attribute | Merges cells... | Example |
|-----------|-----------------|---------|
| `colspan="2"` | **Across** 2 columns (wider) | "Term 1" sits above both Theory and Practical |
| `rowspan="2"` | **Down** 2 rows (taller) | "Subject" spans both header rows |

**The counting rule:** a merged cell takes up the space of several cells, so you write **fewer** cells in the affected rows.

Look at the header rows. The table has 6 columns:

```
Row 1:  Subject(rowspan 2) | Term 1 (colspan 2) | Term 2 (colspan 2) | Total(rowspan 2)
Row 2:  [taken by Subject] | Theory | Practical | Theory | Practical  | [taken by Total]
```

Row 2 only has **4** cells written, because "Subject" and "Total" reach down into it.

**Tip:** sketch complex tables on paper as a grid first, then write them row by row.

### `scope`: whose header is this?

`scope` tells screen readers which cells a header labels:

| Value | The header labels... |
|-------|----------------------|
| `scope="col"` | The cells **below** it (its column) |
| `scope="row"` | The cells **to its right** (its row) |
| `scope="colgroup"` | A **group** of columns (like "Term 1") |
| `scope="rowgroup"` | A group of rows |

For a simple table, browsers usually guess correctly. For a table with merged or grouped headers like this one, `scope` removes the guesswork. On the "70" cell, a screen reader can now say *"Science, Term 2, Theory, 70"*.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Remove `rowspan="2"` from "Subject". What happens to the second header row?
2. Add an extra `<td>` to the Maths row. Where does it go? Now remove `colspan` from one Maths cell instead.
3. Move `<tfoot>` so it comes before `<tbody>` in the code. Where does it appear on the page? (Both orders are allowed.)
4. Use VoiceOver (`Cmd + F5`) to move to the cell "65" with `Ctrl + Option + arrow keys`. What does it announce?
5. Add a "Grade" column with `rowspan` so that one grade covers two subjects.
6. Print the page (`Cmd + P`). Where is the caption?

---

## Check yourself

- Where must `<caption>` go, and why is it better than a heading?
- What are the three table sections, and what goes in each?
- A cell has `colspan="3"`. How many fewer cells do you write in that row?
- What's the difference between `scope="col"` and `scope="row"`?
- When is `scope` most useful?

**Next:** Project 16, Blog Homepage (page landmarks)
