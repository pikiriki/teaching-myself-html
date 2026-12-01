# Project 29: Search & Stats Widgets

**New concept:** `<datalist>`, `<output>`, `<progress>` and `<meter>`

Four small elements that each replace a widget that used to need a JavaScript library: autocomplete suggestions, a live result, a progress bar and a gauge.

---

## The code (key parts)

```html
<input type="text" id="city" name="city" list="cities">
<datalist id="cities">
  <option value="Kolkata"></option>
  <option value="Kochi"></option>
</datalist>

<form oninput="total.value = Number(tickets.value) * 250">
  <input type="number" id="tickets" name="tickets" value="2">
  <output name="total" for="tickets">500</output>
</form>

<progress max="36" value="29">29 of 36 projects</progress>
<progress>Loading...</progress>

<meter min="0" max="100" low="70" high="90" optimum="0" value="95">95%</meter>
```

See [index.html](index.html) for the full file.

---

## Theory

### `<datalist>`: suggestions, not restrictions

```html
<input list="cities">
<datalist id="cities"> <option value="Kolkata"></option> ... </datalist>
```

- The input's `list` attribute matches the datalist's `id`.
- As the user types, matching options appear as **suggestions**.
- Unlike `<select>`, the user can **still type anything**. Suggestions are optional.
- It also works with `range` (tick marks), `color`, `date`, `email` and other types.

| You need... | Use |
|-------------|-----|
| The user must pick from a fixed list | `<select>` |
| Suggestions, but free typing is allowed | `<input>` + `<datalist>` |

### `<output>`: the result of a calculation

```html
<output name="total" for="tickets">500</output>
```

- Marks a value that's **calculated** from other inputs.
- `for` lists the `id`s of the inputs it depends on.
- Screen readers can announce changes to it automatically.

**Calculating needs JavaScript.** The `oninput` attribute on the form runs a tiny script whenever any field changes:

```html
<form oninput="total.value = Number(tickets.value) * 250">
```

Inside a form, fields can be referred to by their `name`. This is your first taste of JavaScript, which Project 33 connects properly.

### `<progress>`: how far through a task

```html
<progress max="36" value="29">29 of 36 projects</progress>
```

- For a task that **moves toward completion**: uploads, downloads, steps in a form, a course.
- `value` out of `max` (the default `max` is 1).
- **Leave out `value`** for an **indeterminate** bar (an animated "busy" bar for when you don't know how long it will take).
- The text inside is fallback content for very old browsers.

### `<meter>`: a measurement in a known range

```html
<meter min="0" max="100" low="70" high="90" optimum="0" value="95">95%</meter>
```

- For a **measurement**, not a task: disk usage, battery, password strength, a rating, a test score.
- `low`, `high` and `optimum` split the range into zones, and the **browser colours the bar**:

| Attribute | Meaning |
|-----------|---------|
| `low` | Values below this are "low" |
| `high` | Values above this are "high" |
| `optimum` | Where the **best** value is |

For **disk space**, `optimum="0"` means low is good: 45% shows green, and 95% shows red.
For **battery**, `optimum="100"` means high is good: 15% shows as a warning.

### `<progress>` or `<meter>`?

| Question | Use |
|----------|-----|
| Is something **being done** and heading to 100%? | `<progress>` |
| Is it a **reading** that can go up or down? | `<meter>` |

A file upload is progress. Battery level is a meter.

### Always add visible text too

Bars can be hard to read precisely, and colour alone is never enough (colour-blind users). Put the number in text next to each bar, as this page does, and give each one a `<label>`.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Type `Ko` in the city box. Which suggestions appear? Now type `Paris`. Is it allowed?
2. Change the number of tickets. Does the total update? Change the price to ₹300.
3. Change the disk meter's value to 75, then to 92. How does the colour change?
4. Change the battery meter's `optimum` to `0`. Why does the colour logic flip?
5. Remove `value` from the roadmap `<progress>`. What happens?
6. Add a "Password strength" meter with `low="2" high="4" optimum="5" max="5"` and try values 1, 3 and 5.

---

## Check yourself

- What's the difference between `<datalist>` and `<select>`?
- How does an input know which `<datalist>` to use?
- What does the `for` attribute on `<output>` contain?
- How do you make an indeterminate progress bar?
- Should battery level use `<progress>` or `<meter>`? Why?

**Next:** Project 30, FAQ Page (`<details>` and `<summary>`)
