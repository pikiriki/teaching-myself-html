# Project 09: Pet Photos

**New concept:** images with `<img>`: `src`, `alt`, `width` and `height`

Your pages so far have been all text. Now you'll add photos, and learn why the text you write *about* an image matters as much as the image itself.

---

## The files

```
09-pet-photos/
├── index.html
└── images/
    └── puppy.jpg
```

## The code (key parts)

```html
<img src="images/puppy.jpg"
     alt="A black Labrador puppy sitting on wooden boards, looking up at the camera"
     width="600" height="400">

<img src="https://picsum.photos/id/1025/600/400" alt="A pug wrapped in a checked blanket..." ...>

<a href="https://picsum.photos/">
  <img src="..." alt="Visit Picsum, the free photo service" ...>
</a>
```

See [index.html](index.html) for the full file.

---

## Theory

### The `<img>` element

```html
<img src="images/puppy.jpg" alt="..." width="600" height="400">
```

- It's a **void** element: no closing tag.
- It's **inline**: it sits in a line of text like a big letter.
- The image isn't *inside* the HTML file. The browser downloads it separately, using the path in `src`.

### The attributes

| Attribute | Required? | What it does |
|-----------|-----------|--------------|
| `src` | Yes | **Source**: the path or URL of the image file. Relative paths (Project 07) and absolute URLs both work. |
| `alt` | Yes | **Alternative text**: describes the image for anyone who can't see it. |
| `width` / `height` | Strongly recommended | The image's size in pixels (write numbers only, no `px`). |

### `alt` text: the most important attribute

`alt` text is used when:
- A **screen reader** reads the page to a blind user
- The image **fails to load** (slow network, broken link)
- **Search engines** try to understand the image

How to write good `alt` text:

| Situation | `alt` | Why |
|-----------|-------|-----|
| A meaningful photo | `alt="A black Labrador puppy looking up at the camera"` | Describe what matters about it |
| An image inside a link | `alt="Visit Picsum, the free photo service"` | Describe **where the link goes** |
| A purely decorative image | `alt=""` (empty, but present) | Tells screen readers to skip it |
| An image of text | The text itself | Otherwise that text is lost |

Tips:
- Don't start with "Image of..." or "Picture of...". Screen readers already say "image".
- Keep it short, usually one sentence.
- Ask yourself: "If I described this page over the phone, what would I say about this image?"

**Never leave `alt` out completely.** With no `alt` at all, many screen readers read the **file name** instead ("I-M-G underscore 4 0 3 2 dot jpeg").

### Why set `width` and `height`?

When a page loads, the text arrives first and images arrive later. Without a size, the browser doesn't know how much space to save for an image, so the text **jumps down** when the image appears. This is called **layout shift**, and it's why you sometimes click the wrong thing on a loading page.

With `width` and `height` set, the browser reserves the space in advance.

Set them to the image's **real** size, or to the same proportions (like the 600×400 and 150×100 here). Resizing for different screens is a job for CSS later, and for Project 20.

### Image formats

| Format | Best for |
|--------|----------|
| `.jpg` | Photos |
| `.png` | Graphics and screenshots, transparency |
| `.webp` / `.avif` | Modern formats: much smaller files, same quality |
| `.svg` | Logos and icons that stay sharp at any size (Project 24) |
| `.gif` | Simple animations |

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Remove `width` and `height` from the first image. In Chrome DevTools, open the **Network** tab and set throttling to "Slow 3G", then reload. Watch the text jump.
2. Remove the `alt` attribute from the broken kitten image. What appears now instead of the description?
3. Set `width="600" height="100"` on the puppy. What happens to the photo? Why is that a bad idea?
4. Turn on VoiceOver (`Cmd + F5`) and listen to how each image is announced.
5. Download a photo of your own into `images/` and add it with good alt text.
6. Find an image of your choice on picsum.photos: `https://picsum.photos/id/NUMBER/600/400`. Look at it before you write its alt text.

---

## Check yourself

- Why is `<img>` a void element?
- What are 3 situations where `alt` text is used?
- What `alt` should a decorative image have? Why not leave `alt` out?
- What should the `alt` text describe when an image is inside a link?
- What is layout shift, and which attributes prevent it?

**Next:** Project 10, Shopping & To-Do (lists)
