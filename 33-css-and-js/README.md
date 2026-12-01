# Project 33: Connecting CSS & JS

**New concept:** loading CSS and JavaScript: `<link rel="stylesheet">`, `<style>`, the `style` attribute, `<script>`, `defer`, `async`, `type="module"` and `<noscript>`

HTML is the **structure**, CSS is the **presentation** and JavaScript is the **behaviour**. You don't need to know CSS or JS yet to learn *how HTML connects to them*, and getting the connection wrong is a classic source of bugs and slow pages.

---

## The files

```
33-css-and-js/
├── index.html
├── style.css      ← external stylesheet
├── main.js        ← script loaded with defer
├── analytics.js   ← script loaded with async
└── module.js      ← script loaded as a module
```

## The code (the `<head>`)

```html
<link rel="stylesheet" href="style.css">

<style>
  .highlight { background: #FFF3CD; padding: 0.5rem; }
</style>

<script>
  console.log("1. Inline script in <head>: the button exists?", ...);
</script>

<script src="main.js" defer></script>
<script src="analytics.js" async></script>
<script src="module.js" type="module"></script>
```

And in the body:

```html
<p style="color: #C0392B; font-weight: bold;">...</p>
<noscript><p>JavaScript is turned off...</p></noscript>
```

See [index.html](index.html) for the full file.

---

## Theory

### Three ways to add CSS

| Method | Code | Use for |
|--------|------|---------|
| **External stylesheet** | `<link rel="stylesheet" href="style.css">` in `<head>` | **Almost always.** One file styles every page, and the browser caches it. |
| `<style>` element | `<style> ... </style>` in `<head>` | Small, page-specific styles, or critical CSS for speed |
| `style` attribute | `<p style="color: red">` | Rarely: quick tests, or values set by JavaScript. It's hard to maintain and overrides everything else. |

**CSS goes in the `<head>`**, so the page is styled before it's shown. Otherwise visitors see a flash of unstyled content.

### Adding JavaScript: `<script>`

```html
<script src="main.js"></script>        <!-- external file -->
<script> console.log("hi"); </script>  <!-- inline code -->
```

`<script>` **always** needs a closing tag, even when it uses `src` and is empty.

### The big problem: blocking

By default, when the browser meets a `<script>`, it:
1. **Stops** building the page
2. Downloads the script
3. Runs it
4. Only then continues with the HTML

This causes two problems:
- **Slow pages:** nothing below the script appears until it finishes.
- **Bugs:** a script in `<head>` runs **before** the `<body>` exists, so it can't find the elements. You'll see this in console message 1: `false`.

### The solutions: `defer`, `async` and `module`

```
Normal:   HTML ███████▌ (stop) ⬇download ▶run ▌██████ continue
defer:    HTML ████████████████████████ ▶run       (download in parallel)
async:    HTML ██████████▌▶run▌████████████        (runs the moment it's ready)
```

| Attribute | Downloads | Runs | Order between scripts | Use for |
|-----------|-----------|------|-----------------------|---------|
| (none) | Blocks the page | Immediately | In order | Rarely needed now |
| `defer` | In parallel | **After the HTML is fully parsed** | **In order** | **Your main scripts.** The default choice. |
| `async` | In parallel | As soon as it's downloaded | **Unpredictable** | Independent scripts: analytics, ads |
| `type="module"` | In parallel | Deferred automatically | In order | Modern JavaScript that uses `import`/`export` |

**Rule of thumb:** put scripts in `<head>` with `defer` (or use `type="module"`).

(The old solution was to put `<script>` at the very end of `<body>`. It works, but `defer` starts the download earlier.)

### `<noscript>`

Content inside `<noscript>` shows **only when JavaScript is turned off** or fails to load. Use it to explain what won't work.

**Better still:** build pages that work without JavaScript first (like the forms, details and popovers you've learned) and use JavaScript to **enhance** them. This is called **progressive enhancement**.

### `class` and `id` as hooks

Now you can see why `class` and `id` matter:
- CSS selects `.highlight` (a class) and `header` (an element).
- JavaScript finds `#greet-button` (an id) with `document.querySelector()`.

---

## Run it

Module scripts are blocked on `file://` pages, so use a local server:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 and open the Console (`Cmd + Option + J`). Press `Ctrl + C` in the terminal to stop the server.

---

## Experiments

1. Read the numbered Console messages. Why does message 1 say `false` and message 3 say `true`?
2. Remove `defer` from `main.js` and reload. What error appears, and does the button still work?
3. Change the `href` of the stylesheet to `styles.css` (which doesn't exist). What does the page look like? Check the Network tab.
4. Add `style="color: green"` to an `<h2>`. Which wins, the stylesheet or the attribute?
5. Turn off JavaScript (DevTools → `Cmd + Shift + P` → type "Disable JavaScript") and reload. What appears?
6. Link `style.css` to Project 16's blog homepage using a relative path (`../33-css-and-js/style.css`). Watch your plain HTML page transform.

---

## Check yourself

- What are the 3 ways to add CSS, and which should you use most?
- Why must `<script src="...">` have a closing tag?
- What goes wrong when a normal script in `<head>` tries to find an element?
- What's the difference between `defer` and `async`?
- What is progressive enhancement?

**Next:** Project 34, Accessible Page Audit
