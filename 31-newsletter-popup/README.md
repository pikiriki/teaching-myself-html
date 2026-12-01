# Project 31: Popup Newsletter

**New concept:** `popover` and `popovertarget`, `<dialog>`, `command`/`commandfor` and `<form method="dialog">`

Pop-ups, tooltips, menus and "Are you sure?" boxes used to require JavaScript and a lot of accessibility work. Modern HTML has two built-in tools for them: **popovers** and **dialogs**.

---

## The code (key parts)

```html
<!-- Popover -->
<button popovertarget="readme-tip">What is a README?</button>
<div id="readme-tip" popover>
  <p>A README is a text file that explains a project...</p>
  <button popovertarget="readme-tip" popovertargetaction="hide">Got it</button>
</div>

<!-- Modal dialog -->
<button command="show-modal" commandfor="newsletter">Join the newsletter</button>
<dialog id="newsletter">
  <form action="https://httpbin.org/post" method="post">
    <input type="email" name="email" required>
    <button type="submit">Subscribe</button>
    <button type="submit" formmethod="dialog" formnovalidate>No thanks</button>
  </form>
</dialog>

<!-- Closing a dialog with a form -->
<form method="dialog">
  <button value="cancel" autofocus>Cancel</button>
</form>
```

See [index.html](index.html) for the full file.

---

## Theory

### Popovers

Add the `popover` attribute to **any** element to turn it into a popover: hidden until it's shown, and then displayed **on top** of everything else.

```html
<button popovertarget="tip">Open</button>
<div id="tip" popover>...</div>
```

The button's `popovertarget` matches the popover's `id`.

| `popovertargetaction` | Effect |
|-----------------------|--------|
| `toggle` (default) | Open if closed, close if open |
| `show` | Only open |
| `hide` | Only close |

### `popover` vs `popover="manual"`

| | `popover` (auto) | `popover="manual"` |
|---|------------------|---------------------|
| Closes when you click outside | Yes | No |
| Closes with `Esc` | Yes | No |
| Opening another auto popover closes it | Yes | No |
| Use for | Tooltips, menus, pickers | Toasts and notifications |

The browser handles focus, the `Esc` key and layering ("top layer") for you.

### Dialogs

`<dialog>` is a dialog box. There are two kinds:

| | **Modal** | **Non-modal** |
|---|-----------|---------------|
| The rest of the page | Blocked: can't be clicked or tabbed to (it's made **inert**) | Still usable |
| Background | Dimmed (the `::backdrop`) | Normal |
| `Esc` closes it | Yes | No |
| Use for | "Are you sure?", forms that need attention | Chat widgets, side panels |

### Opening a dialog without JavaScript: invoker commands

```html
<button command="show-modal" commandfor="newsletter">Join</button>
```

- `commandfor` = the `id` of the target element.
- `command` = what to do:

| `command` | Does |
|-----------|------|
| `show-modal` | Open a `<dialog>` as a modal |
| `close` | Close a `<dialog>` |
| `toggle-popover`, `show-popover`, `hide-popover` | Control a popover |

Invoker commands are newer: they've worked in all major browsers since late 2025. In older browsers, opening a modal needs one line of JavaScript: `dialog.showModal()`.

The `open` attribute (`<dialog open>`) shows a dialog as **non-modal** when the page loads.

### Closing a dialog: `<form method="dialog">`

```html
<dialog>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="delete">Delete</button>
  </form>
</dialog>
```

A form with `method="dialog"` **doesn't send anything to a server**. Submitting it simply **closes the dialog**. The `value` of the button that was clicked is saved as the dialog's **return value**, which JavaScript can read to learn what the user chose.

`formmethod="dialog"` on a single button does the same thing for just that button, so "No thanks" closes the newsletter without submitting it (and `formnovalidate` skips the email check, from Project 28).

### Focus and accessibility

- When a modal opens, focus moves **into** it. `autofocus` chooses which element gets it. For destructive actions, focus the **safe** choice ("Cancel").
- When it closes, focus returns to the button that opened it.
- Screen readers announce "dialog". Give every dialog a heading or text that explains its purpose.

### Popover or dialog?

| You want... | Use |
|-------------|-----|
| A small floating box that's easily dismissed (tip, menu) | `popover` |
| A notification that stays | `popover="manual"` |
| To **stop** the user until they answer | Modal `<dialog>` |
| A panel that doesn't block the page | Non-modal `<dialog>` |

**Respect your users:** a newsletter pop-up that appears automatically on page load is one of the most hated patterns on the web. Show it only when the user asks.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Open the README tip, then click anywhere else on the page. Now open the "Save progress" message and click elsewhere. What's different?
2. Open the newsletter dialog and try to click or `Tab` to something behind it. Then press `Esc`.
3. In the newsletter, click **Subscribe** with an empty email, then click **No thanks**. Why do they behave differently?
4. Change `command="show-modal"` to `command="toggle-popover"` and see what happens (and why it doesn't work).
5. Move `autofocus` to the **Delete** button. Why is that more dangerous for keyboard users?
6. Turn a `<details>` from Project 30 into a popover instead. Which works better for an FAQ, and why?

---

## Check yourself

- How do you connect a button to a popover?
- What's the difference between `popover` and `popover="manual"`?
- What makes a dialog **modal**, and what happens to the page behind it?
- What does `<form method="dialog">` do instead of sending data?
- Where should focus go when a "Delete everything?" dialog opens?

**Next:** Project 32, SEO-Ready Landing Page (`<meta>` tags)
