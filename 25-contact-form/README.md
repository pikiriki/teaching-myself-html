# Project 25: Contact Form

**New concept:** form basics: `<form>`, `action`, `method`, `<label>`, `<input type="text">`, `name` and `<button>`

Until now, information has only flowed **from** the website **to** the visitor. Forms let visitors send information **back**. Every login, search, signup and checkout uses them.

---

## The code (key parts)

```html
<form action="https://httpbin.org/post" method="post">
  <label for="full-name">Your name</label>
  <input type="text" id="full-name" name="name">

  <label>
    Where did you hear about us?
    <input type="text" name="source">
  </label>

  <button type="submit">Send message</button>
  <button type="reset">Clear form</button>
</form>

<form action="https://httpbin.org/get" method="get">
  <label for="search">Search for</label>
  <input type="text" id="search" name="q">
  <button>Search</button>
</form>
```

See [index.html](index.html) for the full file.

---

## Theory

### How a form works

```
1. The user fills in the fields
2. The user presses the submit button
3. The browser collects every field as  name=value  pairs
4. It sends them to the  action  URL, using the  method
5. The server processes them and replies with a new page
```

HTML handles steps 1 to 4. Step 5 needs a **server** (a backend). Here, **httpbin.org** is a free test server that simply sends back whatever it received, so you can see exactly what your form sends.

### `<form>` attributes

| Attribute | Meaning |
|-----------|---------|
| `action` | The URL that receives the data. If missing, it's the current page. |
| `method` | **How** to send it: `get` or `post` |

### GET vs POST

| | `method="get"` | `method="post"` |
|---|----------------|-----------------|
| Where the data goes | In the **URL**: `?q=html&page=2` | In the request **body**, hidden from the URL |
| Can be bookmarked or shared | Yes | No |
| Use for | Searching and filtering: things that only **read** data | Signups, messages, payments: things that **change** data |
| Sensitive data? | **Never** (it appears in history and logs) | Yes (with HTTPS) |

Submit the search form and look at the address bar: you'll see `?q=` followed by your search.

### `name`: the most important attribute

```html
<input type="text" id="full-name" name="name">
                                    ↑
                     sent to the server as name=Asha
```

**An input without `name` is not sent at all.** `id` is for the page (labels, CSS, links). `name` is for the server.

### `<label>`: always label your inputs

There are two ways to connect a label to its input:

```html
<!-- 1. Explicit: for="..." matches the input's id -->
<label for="full-name">Your name</label>
<input type="text" id="full-name" name="name">

<!-- 2. Implicit: wrap the input inside the label -->
<label>Where did you hear about us? <input type="text" name="source"></label>
```

Why labels matter:
- **Screen readers** read the label when the input gets focus. Without one, they just say "edit text".
- **Clicking the label** focuses the input, which gives a bigger target that helps everyone, especially on phones.

The explicit method is more widely compatible with assistive technology, so prefer it.

### `<input type="text">`

- A single-line text box. It's a **void** element.
- `value="..."` sets the starting text.
- `type="text"` is the default, but write it anyway for clarity.

### `<button>`

| `type` | Does |
|--------|------|
| `submit` | Sends the form. **This is the default** inside a form. |
| `reset` | Clears every field back to its starting value. (Rarely useful: users click it by accident.) |
| `button` | Nothing. It's for JavaScript. |

Pressing **Enter** in a text field also submits the form.

**Real buttons are accessible for free:** they're reachable with Tab, they work with Enter and Space, and they're announced as "button". A `<div>` gets none of this (Project 19).

---

## Run it

```bash
open index.html
```

Fill in the form and submit it. httpbin shows the data it received, in the `"form"` section for POST and the `"args"` section for GET.

---

## Experiments

1. Remove `name="subject"` and submit. Is the subject still sent?
2. Submit the search form with `HTML & CSS` in the box. Look at the URL: how were the space and `&` encoded?
3. Change the contact form to `method="get"` and submit. Where did the data go?
4. Click the words "Your name". What happens? Now remove `for` from that label and click again.
5. Use only the keyboard: press `Tab` through the form and `Enter` to submit.
6. Turn on VoiceOver (`Cmd + F5`) and tab through. Compare what it says for a labelled and an unlabelled input.

---

## Check yourself

- What do `action` and `method` do?
- When should you use GET, and when POST?
- What happens to an input that has no `name`?
- What are the two ways to connect a `<label>` to an input?
- What's the default `type` of a `<button>` inside a form?

**Next:** Project 26, Signup Form (input types)
