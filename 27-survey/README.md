# Project 27: Customer Survey

**New concept:** choice controls and grouping: `radio`, `checkbox`, `<select>`/`<option>`/`<optgroup>`, `<textarea>` and `<fieldset>`/`<legend>`

Project 26's inputs collected things people **type**. Surveys mostly ask people to **choose**: one option, several options, or an item from a list. They also need longer answers and a way to group related questions.

---

## The code (key parts)

```html
<fieldset>
  <legend>How often do you read the blog?</legend>
  <input type="radio" id="freq-daily"  name="frequency" value="daily">
  <label for="freq-daily">Every day</label>
  <input type="radio" id="freq-weekly" name="frequency" value="weekly" checked>
  <label for="freq-weekly">Every week</label>
</fieldset>

<input type="checkbox" id="topic-html" name="topics" value="html" checked>
<label for="topic-html">HTML</label>

<select id="country" name="country">
  <option value="">Choose a country</option>
  <optgroup label="Asia">
    <option value="in" selected>India</option>
  </optgroup>
</select>

<textarea id="comments" name="comments" rows="5" cols="40">I would love a post about...</textarea>
```

See [index.html](index.html) for the full file.

---

## Theory

### Radio buttons: choose exactly **one**

```html
<input type="radio" name="frequency" value="daily">
<input type="radio" name="frequency" value="weekly">
```

- Radios with the **same `name`** form a group. Picking one un-picks the others.
- `value` is what gets **sent** (`frequency=weekly`). The label is what users **see**.
- `checked` picks one by default.
- **Arrow keys** move between options in a group, and `Tab` moves to the next group.
- Once a radio is chosen, the user can't un-choose all of them. Add a "Prefer not to say" option if needed.

Named after old car radios, where pushing one station button popped the others out.

### Checkboxes: choose **any number**

```html
<input type="checkbox" name="topics" value="html">
<input type="checkbox" name="topics" value="css">
```

- Each checkbox is independent.
- Only **checked** boxes are sent. Unchecked ones send nothing at all.
- Boxes with the same `name` send several pairs: `topics=html&topics=css`.
- A single checkbox is perfect for yes/no questions ("Send me the newsletter").

### Radio or checkbox?

| Question type | Control |
|---------------|---------|
| Pick exactly one of a few options | Radio buttons |
| Pick any number | Checkboxes |
| Yes or no / agree | One checkbox |
| Pick one of **many** options (more than about 7) | `<select>` |

### `<select>`: dropdown lists

```html
<select name="country">
  <option value="">Choose a country</option>
  <optgroup label="Asia">
    <option value="in" selected>India</option>
  </optgroup>
</select>
```

| Element / attribute | Purpose |
|---------------------|---------|
| `<option value="in">India</option>` | One choice. `value` is sent, the text is shown. |
| `selected` | The option chosen by default |
| `<optgroup label="Asia">` | A labelled group of options (the label can't be chosen) |
| `multiple` | Allow several choices (hard to use: users must know to hold Cmd/Ctrl) |
| `size="3"` | Show 3 rows at once instead of a dropdown |

An empty first option (`value=""`) acts as a prompt, and Project 28 can make it required.

### `<textarea>`: multi-line text

```html
<textarea name="comments" rows="5" cols="40">Starting text</textarea>
```

- Unlike `<input>`, it has a **closing tag**. The starting text goes **between** the tags, not in a `value` attribute.
- `rows` and `cols` set the starting size (in lines and characters).
- Whitespace inside it is kept exactly, like `<pre>`, so don't indent the content.

### `<fieldset>` and `<legend>`: grouping questions

```html
<fieldset>
  <legend>How often do you read the blog?</legend>
  ...radio buttons...
</fieldset>
```

- `<fieldset>` groups related controls. Browsers draw a box around it.
- `<legend>` is the group's caption, and must be its first child.
- **Screen readers announce the legend** with each option: "How often do you read the blog? Every day, radio button, 1 of 3". Without it, a user hears only "Every day", with no question.

**Every group of radio buttons should be in a `<fieldset>` with a `<legend>`.**

---

## Run it

```bash
open index.html
```

Submit the survey and look at the `"form"` section that httpbin returns. Notice which fields are missing.

---

## Experiments

1. Give one radio button a different `name`. What changes?
2. Remove all the `value` attributes from the checkboxes and submit. What's sent instead?
3. Check no topics and submit. Does `topics` appear in the data at all?
4. Use only the keyboard: `Tab` into the radio group and use the arrow keys. Then press `Space` on a checkbox.
5. Turn on VoiceOver (`Cmd + F5`) and move to a radio button. Is the legend read? Remove the `<fieldset>` and try again.
6. Add a question "Rate this blog from 1 to 5" using radio buttons inside a fieldset.

---

## Check yourself

- How does the browser know which radio buttons belong together?
- What gets sent for an unchecked checkbox?
- When should you use `<select>` instead of radio buttons?
- Where does the starting text of a `<textarea>` go?
- Why does a group of radio buttons need a `<fieldset>` and `<legend>`?

**Next:** Project 28, Strict Registration (built-in validation)
