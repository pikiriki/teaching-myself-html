# Project 28: Strict Registration

**New concept:** built-in form validation: `required`, `pattern`, `min`/`max`, `minlength`/`maxlength`, `placeholder`, `autocomplete`, `readonly` and `disabled`

Bad data is a problem: an empty name, an email without `@`, 50 seats when there are only 4. HTML can **check the data before it's sent**, with no JavaScript at all.

---

## The code (key parts)

```html
<input type="text" id="full-name" name="name" required autocomplete="name" placeholder="e.g. Asha Roy">
<input type="text" id="username" name="username" required pattern="[a-z0-9_]{3,16}" title="...">
<input type="password" id="password" name="password" required minlength="8" autocomplete="new-password">
<input type="number" id="seats" name="seats" required min="1" max="4">
<input type="date" id="date" name="date" required min="2026-12-01" max="2026-12-31">

<select id="level" name="level" required>
  <option value="">Choose your level</option> ...
</select>

<input type="text" id="plan" name="plan" value="Free" readonly>
<input type="text" id="referral" name="referral" disabled>
<input type="checkbox" id="terms" name="terms" required>

<button type="submit" formnovalidate>Save draft (skip checks)</button>
```

See [index.html](index.html) for the full file.

---

## Theory

### How built-in validation works

When the user presses submit, the browser checks every field. If one fails, it:
1. **Stops** the submission
2. **Focuses** the first invalid field
3. Shows an **error bubble** explaining the problem

### Validation attributes

| Attribute | Rule | Works on |
|-----------|------|----------|
| `required` | Must not be empty | Almost all inputs, `<select>`, `<textarea>` |
| `minlength` / `maxlength` | Number of characters | Text, password, email, URL, `<textarea>` |
| `min` / `max` | Lowest and highest value | Number, range, date, time |
| `step` | Allowed increments | Number, range, date, time |
| `pattern` | Must match a **regular expression** | Text, password, email, URL, tel, search |
| `type` itself | `email`, `url` and so on must be in the right format | Project 26 |

Note that `maxlength` doesn't show an error: it simply **stops typing** after the limit.

### `required` on special controls

- **`<select>`**: the first option must have `value=""` for `required` to work. Then "Choose your level" counts as empty.
- **Checkbox**: must be ticked ("I agree...").
- **Radio group**: put `required` on at least one radio in the group, and one of them must be chosen.

### `pattern`: regular expressions

A **regular expression** (regex) describes a text pattern:

```
[a-z0-9_]{3,16}
└───┬───┘└─┬──┘
 allowed   between 3 and 16 of them
 characters
```

| Piece | Means |
|-------|-------|
| `[a-z]` | Any lowercase letter |
| `[0-9]` | Any digit |
| `{6}` | Exactly 6 times |
| `{3,16}` | 3 to 16 times |
| `+` | One or more |

The pattern must match the **whole** value. Use `title` to describe the rule, since some browsers show it in the error bubble. Also describe the rule **in the label**, so everyone sees it **before** typing.

### `placeholder` is not a label

`placeholder` shows grey example text inside an empty field. It **disappears as soon as you type**, it's often low-contrast, and some screen readers ignore it.

- Use it only for an **example** ("e.g. Asha Roy").
- **Never** use it instead of a `<label>`.

### `autocomplete`: help the browser fill forms

`autocomplete` tells the browser **what** a field is, so it can offer the user's saved details:

| Value | For |
|-------|-----|
| `name`, `email`, `tel` | Personal details |
| `username` | Login name |
| `new-password` | Signup: the browser offers to **generate** a strong password |
| `current-password` | Login: the browser fills in the saved password |
| `postal-code`, `street-address`, `country` | Addresses |
| `one-time-code` | SMS verification codes |
| `off` | Don't autofill |

### `readonly` vs `disabled`

| | `readonly` | `disabled` |
|---|------------|------------|
| Can the user change it? | No | No |
| Can it be focused and selected? | Yes | No |
| **Is it sent with the form?** | **Yes** | **No** |
| Looks | Normal | Greyed out |

### Skipping validation

- `formnovalidate` on a **button** skips the checks for that button only (useful for "Save draft").
- `novalidate` on the **`<form>`** turns validation off entirely (used when JavaScript handles it).

### Never trust the browser alone

Anyone can bypass client-side validation with DevTools, or by sending data directly to the server. Validation in HTML is for **user experience**. The **server must check everything again**.

---

## Run it

```bash
open index.html
```

Press **Register** with the form empty, then fix each error one at a time.

---

## Experiments

1. Try usernames `Asha`, `as` and `asha_99`. Which ones pass and why?
2. Pick 14 January 2027 for the date. Does the picker even let you?
3. Submit and look at the httpbin result. Is `plan` there? Is `referral`?
4. Click **Save draft** with an empty form. What happens?
5. In DevTools, delete the `required` attribute from the name field, then submit. What does this teach you about server-side checks?
6. Add a "Confirm email" field. Can HTML alone check that it matches the first email? (No, that needs JavaScript.)

---

## Check yourself

- What 3 things does the browser do when a field fails validation?
- What must the first `<option>` look like for `required` to work on a `<select>`?
- Write a pattern for exactly 4 digits.
- Why is `placeholder` not a replacement for `<label>`?
- Which is sent with the form: a `readonly` field or a `disabled` field?
- Why must the server validate data again?

**Next:** Project 29, Search & Stats Widgets (`<datalist>`, `<output>`, `<progress>` and `<meter>`)
