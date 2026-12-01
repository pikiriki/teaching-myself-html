# Project 14: Class Timetable

**New concept:** basic tables: `<table>`, `<tr>`, `<th>` and `<td>`

Some data has **two dimensions**: rows *and* columns. A timetable is the perfect example: each cell is defined by a time (row) and a day (column). That's what tables are for.

---

## The code (key parts)

```html
<table>
  <tr>
    <th>Time</th>
    <th>Monday</th>
    <th>Tuesday</th>
  </tr>
  <tr>
    <th>9:00</th>
    <td>Maths</td>
    <td>English</td>
  </tr>
</table>
```

See [index.html](index.html) for the full file.

---

## Theory

### The four elements

| Element | Name | What it is |
|---------|------|------------|
| `<table>` | Table | The whole table |
| `<tr>` | Table **row** | One horizontal row |
| `<th>` | Table **header** cell | A label for a row or column |
| `<td>` | Table **data** cell | A normal cell holding data |

### Tables are built row by row

There's no "column" element. You build the table **one row at a time**, left to right:

```
<tr>  Time   | Monday | Tuesday    ← row 1 (all <th>)
<tr>  9:00   | Maths  | English    ← row 2 (one <th>, then <td>s)
<tr>  10:00  | Science| Maths      ← row 3
```

Columns appear because each row has its cells in the same order. **Every row should have the same number of cells.** If one is missing, the columns shift and the data ends up under the wrong heading.

### `<th>` vs `<td>`

- `<th>` cells are **headers**. Browsers show them bold and centred.
- Screen readers use them to describe each cell: on the Wednesday 11:00 cell, a screen reader can say *"Wednesday, 11:00, Computer"*. Without `<th>`, a blind user hears a stream of words with no context.

Headers can label **columns** (the days, in the top row) and **rows** (the times, in the first column), as in this timetable.

### Tables are for data, not layout

In the early 2000s, people built entire page layouts with invisible tables. **Never do this.** It confuses screen readers ("table with 3 columns, 12 rows...") and is hard to maintain. Layout is a job for CSS (Flexbox and Grid).

**The test:** would this content make sense in a spreadsheet? If yes, use a table. If no, don't.

### What can go in a cell?

`<td>` and `<th>` can contain text, links, images, inline elements, even lists. (Nesting a whole table inside a cell is technically allowed but almost always a bad idea.)

### No borders?

Tables have no borders by default, because borders are presentation, so they're a job for CSS. For now, the browser's spacing is enough to show the structure.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Delete one `<td>` from the 10:00 row. What happens to the cells after it?
2. Change the row headers (9:00, 10:00...) from `<th>` to `<td>`. What changes visually? Now think about what changes for a screen reader.
3. Turn on VoiceOver (`Cmd + F5`), move into the table, and use `Ctrl + Option + arrow keys` to move between cells. Does it read the headers?
4. Add a Saturday column. How many rows do you need to edit?
5. Make a table of your monthly expenses with columns for Item, Category and Amount.
6. Right-click the table and choose **Inspect**. Do you see a `<tbody>` you never wrote? (Project 15 explains this.)

---

## Check yourself

- What do `tr`, `th` and `td` stand for?
- Why is there no element for a column?
- Why does it matter that every row has the same number of cells?
- How do `<th>` cells help screen-reader users?
- Why shouldn't you use tables for page layout?

**Next:** Project 15, Report Card (advanced tables)
