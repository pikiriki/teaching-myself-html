# Project 17: Blog Post

**New concept:** `<article>`, `<section>`, `<aside>` and `<address>`

Project 16 split the *page* into regions. Now you'll structure the *content inside `<main>`*: a self-contained post, its sections, a sidebar and the author's contact details.

---

## The code (structure)

```html
<main>
  <article>
    <header>
      <h1>Why Semantic HTML Matters</h1>
      <p>By ..., posted <time datetime="2026-11-28">...</time></p>
    </header>

    <section>
      <h2>Who reads your HTML?</h2> ...
    </section>

    <section>
      <h2>Comments</h2>
      <article> <header><h3>Asha</h3>...</header> ... </article>
      <article> ... </article>
    </section>

    <footer>
      <address>Email the author at <a href="mailto:...">...</a></address>
    </footer>
  </article>

  <aside>
    <h2>Related posts</h2> ...
  </aside>
</main>
```

See [index.html](index.html) for the full file.

---

## Theory

### `<article>`: content that stands on its own

Use `<article>` for content that would **make sense by itself** if you lifted it out and put it on another site:
- A blog post or news story
- A forum post or comment
- A product card
- A social-media post

**The test:** could this be shared on its own, or shown in an RSS feed? If yes, it's an article.

**Articles can nest.** A comment is its own article, and it belongs to the post, so the comment articles sit inside the post article.

### `<section>`: a themed part of something

`<section>` groups content on **one topic**, and it almost always has a **heading**.

- A chapter of an article
- The "Comments" area
- The "Features" or "Pricing" part of a landing page

**The test:** would this content appear as an entry in a table of contents? If yes, it's probably a section.

### `<article>` vs `<section>`

| Question | Answer |
|----------|--------|
| Does it make sense on its own, out of context? | `<article>` |
| Is it one part of a bigger whole, with its own heading? | `<section>` |
| Is it just a box for styling? | Neither: use `<div>` (Project 19) |

Sections can contain articles (a list of posts) and articles can contain sections (chapters of a post).

### `<header>` and `<footer>` again

In Project 16 they belonged to the whole page. They can also belong to an **article or section**:
- An article's `<header>` holds its title, author and date.
- An article's `<footer>` holds tags, author info and share links.

Only the page-level header and footer become landmarks. These inner ones don't.

### `<aside>`: related but separate

`<aside>` holds content that's **related** to the main content, but which the main content would still make sense **without**:
- A sidebar of related links
- A "Did you know?" box
- Pull quotes, glossary boxes, ads

Screen readers announce it as a **complementary** landmark.

### `<address>`: contact information

`<address>` holds **contact details** for the nearest article (or the whole page, if it's in the page footer): email, phone, social links or a postal address.

It does **not** mean "any postal address". A delivery address in an order form is just a `<p>`.

---

## Run it

```bash
open index.html
```

The homepage in Project 16 links to this post.

---

## Experiments

1. Delete the comments `<section>` heading (`<h2>Comments</h2>`) and run the [validator](https://validator.w3.org/#validate_by_input). What warning appears?
2. Turn on VoiceOver (`Cmd + F5`). Open the Landmarks menu (`Ctrl + Option + U`). Is the `<aside>` listed?
3. Imagine copying one comment `<article>` to a different website. Does it still make sense?
4. Add a "Table of contents" `<nav>` at the top of the article that links to each section (you'll need `id`s).
5. Add a third comment that replies to Asha's comment. Where should its `<article>` go?
6. Take a news site you read and sketch its structure on paper using these elements.

---

## Check yourself

- What's the test for using `<article>`?
- What should almost every `<section>` contain?
- Can an `<article>` contain another `<article>`? Give an example.
- What kind of content belongs in `<aside>`?
- Is `<address>` right for a customer's delivery address? Why not?

**Next:** Project 18, Photo Gallery (`<figure>` and `<figcaption>`)
