# Project 26: Signup Form

**New concept:** input types: `email`, `password`, `number`, `date`, `tel`, `url`, `color`, `range`, `file` and more

In Project 25 every field was `type="text"`. Changing just the `type` gives you a date picker, a colour picker, a slider, the right phone keyboard and built-in checks, all without writing any JavaScript.

---

## The code (key parts)

```html
<form action="https://httpbin.org/post" method="post" enctype="multipart/form-data">
  <input type="email"    id="email"    name="email">
  <input type="password" id="password" name="password">
  <input type="date"     id="birthday" name="birthday">
  <input type="number"   id="age"      name="age" min="13" max="120" step="1">
  <input type="tel"      id="phone"    name="phone">
  <input type="url"      id="website"  name="website">
  <input type="file"     id="photo"    name="photo" accept="image/*">
  <input type="color"    id="color"    name="color" value="#E67E22">
  <input type="range"    id="volume"   name="volume" min="0" max="10" value="5">
  <input type="hidden"   name="signup-source" value="html-roadmap">
</form>
```

See [index.html](index.html) for the full file.

---

## Theory

### Input types at a glance

| `type` | What you get | Phone keyboard | Built-in check? |
|--------|--------------|----------------|-----------------|
| `text` | Plain text box | Normal | No |
| `email` | Text box | Has `@` and `.` | Must look like an email |
| `password` | Characters hidden as ••• | Normal | No |
| `number` | Box with up/down arrows | Numbers | Must be a number |
| `tel` | Text box | Phone dial pad | **No**: phone formats differ too much |
| `url` | Text box | Has `/` and `.com` | Must start with a scheme like `https://` |
| `search` | Text box with a clear (×) button | "Search" key | No |
| `date` | Calendar picker | Date wheel | Must be a real date |
| `time` | Time picker | Time wheel | Must be a real time |
| `datetime-local` | Date and time picker | Both | Yes |
| `month` / `week` | Month or week picker | Picker | Yes (limited browser support) |
| `color` | Colour picker | Picker | Always a `#rrggbb` value |
| `range` | Slider | — | Always within `min`–`max` |
| `file` | "Choose file" button | Opens photos or files | — |
| `hidden` | **Nothing visible** | — | — |

If a browser doesn't support a type, it falls back to `text`. That's why you can use new types safely.

### Why the right type matters

1. **Better keyboards on phones.** `tel` shows a number pad, and `email` puts `@` on the main keyboard.
2. **Free validation.** The browser refuses to submit `email="hello"`. (Project 28 goes deeper.)
3. **Better pickers** for dates, times and colours.
4. **Autofill** works better when browsers know what each field is.

### Attributes for numbers, dates and ranges

| Attribute | Meaning | Example |
|-----------|---------|---------|
| `min` | Lowest allowed value | `min="13"` |
| `max` | Highest allowed value | `max="120"` |
| `step` | Allowed increments | `step="1"` (whole numbers), `step="0.01"` (money) |
| `value` | Starting value | `value="5"` |

### `number` is for quantities only

Use `type="number"` only for real numbers you'd do maths with (age, quantity). **Not** for phone numbers, PIN codes or card numbers: the up/down arrows make no sense, scrolling over the box can change the value, it accepts `e` (for scientific notation like `1e3`), and it rejects spaces, dashes and `+`. Use `tel` or `text` (with `inputmode="numeric"` for a number keyboard) for those.

### `type="file"` and `enctype`

```html
<form method="post" enctype="multipart/form-data">
  <input type="file" name="photo" accept="image/*">
```

- Files can only be sent with `method="post"` **and** `enctype="multipart/form-data"`. Without the `enctype`, only the file **name** is sent.
- `accept` limits the file picker: `image/*`, `.pdf`, `video/*`.
- Add `multiple` to allow several files.

### `type="hidden"`

Sends a value the user doesn't see, like which page the signup came from. **It's not secret.** Anyone can see and change it with View Source or DevTools. Never trust hidden values on the server.

### `password` is not secure on its own

It only hides the characters on screen. Security comes from **HTTPS** (encrypting the connection) and the server storing passwords safely.

---

## Run it

```bash
open index.html
```

Fill in the form and submit it. httpbin shows text fields under `"form"` and the photo under `"files"`.

---

## Experiments

1. Type `hello` in the email box and submit. What happens?
2. Open the page on your phone (or DevTools device mode, `Cmd + Shift + M`) and tap each field. Compare the keyboards.
3. Remove `enctype="multipart/form-data"`, pick a photo and submit. What arrives at httpbin?
4. Try typing letters into the age box. Which letter does it accept, and why? Then click the box and use the arrow keys.
5. Change the hidden field's value with DevTools before submitting. What does this tell you about trusting form data?
6. Add a `datetime-local` field for "Preferred interview slot" and a `file` field that accepts several PDFs.

---

## Check yourself

- Give 3 benefits of choosing the right input `type`.
- What happens in a browser that doesn't support a type?
- Why is `type="number"` wrong for a phone number?
- What two things does a form need to upload a file?
- Is `type="hidden"` safe for secret data? Why not?

**Next:** Project 27, Customer Survey (choices, dropdowns, text areas and fieldsets)
