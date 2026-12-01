# Project 01: Hello Page

**New concept:** the document skeleton

Every HTML page in the world is built on the same skeleton. Learn it once and you'll type it thousands of times.

---

## The code

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First Web Page</title>
  </head>
  <body>
    Hello, world! This is my very first web page.
  </body>
</html>
```

---

## Theory

### Elements, tags and attributes

An **element** usually has three parts:

```
<p>   Some content   </p>
 ↑                     ↑
opening tag          closing tag (has a /)
```

An **attribute** is extra information inside the opening tag, written as `name="value"`:

```html
<html lang="en">
```

A **void element** has no content and no closing tag, for example `<meta>`.

Elements **nest** inside each other like boxes, and this forms a tree:

```
html
├── head
│   ├── meta
│   └── title
└── body
    └── "Hello, world!..."
```

### Line by line

| Code | What it does |
|------|--------------|
| `<!DOCTYPE html>` | It isn't a tag. It tells the browser "this is modern HTML5." Without it, the browser switches to **quirks mode**, which emulates 1990s browser bugs. It must be the first line. |
| `<html lang="en">` | The **root** element, which holds everything else. `lang` tells screen readers, search engines and translation tools which language the page is in (`en`, `bn`, `hi` and so on). |
| `<head>` | Information **about** the page. Nothing in it appears on the page itself. Think of it as the label on a parcel, not the contents. |
| `<meta charset="UTF-8">` | Tells the browser how to read the characters in the file. UTF-8 supports every language and emoji (অ, हि, é, 😀). Without it, text can come out garbled, like `Ã©`. |
| `<title>` | The text shown in **the browser tab**, in **bookmarks** and as the headline in **Google search results**. Each page has exactly one. |
| `<body>` | Everything the visitor **sees**: text, images, links, videos. Each page has exactly one. |

### Key rules

- `<html>` has exactly two children: `<head>` and `<body>`, in that order.
- Close tags in reverse order of opening: `<a><b></b></a>` is correct; `<a><b></a></b>` is wrong.
- Browsers are forgiving. They silently "fix" broken HTML, which **hides your mistakes**. That's why you check your pages with a validator.

---

## Run it

```bash
open index.html
```

Look at the **browser tab** to see your `<title>`.

---

## Experiments

1. Change the `<title>` text, save and refresh. Watch the tab change.
2. Delete the `<title>` line. What does the tab show now?
3. Move the body text inside `<head>`. Does it still appear? Why?
4. Remove `<meta charset="UTF-8">` and add `অ é 😀` to the body. Does it still display correctly? (Results vary by browser.)
5. Right-click the page and choose **View Page Source** to see exactly what the browser received.
6. Right-click and choose **Inspect** to see the browser's fixed-up version. This tree is called the **DOM**.
7. Paste your code into the [W3C Validator](https://validator.w3.org/#validate_by_input) and get 0 errors.

---

## Check yourself

- What does `<!DOCTYPE html>` do, and what happens without it?
- What's the difference between `<head>` and `<body>`?
- Name 3 places where the `<title>` text appears.
- What is an attribute? Give one example from this file.
- Why doesn't `<meta>` have a closing tag?

**Next:** Project 02, About Me (headings and paragraphs)
