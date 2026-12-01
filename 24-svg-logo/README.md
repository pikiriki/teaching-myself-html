# Project 24: Logo & Icons

**New concept:** inline SVG: `<svg>`, `viewBox`, `<rect>`, `<circle>`, `<ellipse>`, `<line>`, `<polygon>`, `<path>` and `<text>`

Photos are made of pixels. Logos and icons are better drawn with **shapes**, so they stay perfectly sharp at any size. That's what SVG does, and you can write it directly in your HTML.

---

## The files

```
24-svg-logo/
├── index.html   ← shapes, icons and the logo drawn inline
└── logo.svg     ← the same logo as a separate image file
```

## The code (key parts)

```html
<svg width="200" height="210" viewBox="0 0 200 210">
  <title>Code &amp; Chai logo</title>
  <ellipse cx="100" cy="163" rx="70" ry="10" fill="#8B5E3C"/>
  <path d="M45 80 H155 V115 A55 40 0 0 1 45 115 Z" fill="#E67E22"/>
  <text x="100" y="200" text-anchor="middle" ...>Code &amp; Chai</text>
</svg>

<img src="logo.svg" alt="Code &amp; Chai" width="400" height="420">
```

See [index.html](index.html) for the full file.

---

## Theory

### Raster vs vector

| | Raster (JPG, PNG, WebP) | Vector (SVG) |
|---|-------------------------|--------------|
| Made of | A grid of coloured pixels | Shapes described by maths |
| When enlarged | Blurry and blocky | Always sharp |
| Best for | Photos | Logos, icons, diagrams, charts |
| File | Binary | **Text**: it's code you can read and write |

SVG = **Scalable Vector Graphics**.

### The coordinate system

- The origin `(0, 0)` is the **top-left** corner.
- `x` increases to the **right**.
- `y` increases **downward** (the opposite of school maths!).

### `viewBox`: the drawing's own coordinate space

```html
<svg width="400" height="420" viewBox="0 0 200 210">
```

- `viewBox="minX minY width height"` defines a 200×210 **drawing area** that all the shapes use.
- `width` and `height` set the **display size** on the page.
- The drawing **scales** to fit. Here everything is drawn twice as big, and stays sharp.

You draw once in viewBox units and display the result at any size. That's why one SVG works for a 16px icon and a 400px banner.

### The basic shapes

| Element | Attributes | Draws |
|---------|-----------|-------|
| `<rect>` | `x`, `y`, `width`, `height`, `rx` (round corners) | Rectangle |
| `<circle>` | `cx`, `cy` (centre), `r` (radius) | Circle |
| `<ellipse>` | `cx`, `cy`, `rx`, `ry` | Oval |
| `<line>` | `x1`, `y1`, `x2`, `y2` | Straight line |
| `<polyline>` | `points="x,y x,y ..."` | Connected lines (open) |
| `<polygon>` | `points="x,y x,y ..."` | Closed shape (triangles, stars) |
| `<path>` | `d="..."` | **Anything** |
| `<text>` | `x`, `y`, `text-anchor` | Text |

SVG elements with no content close themselves with `/>`, as in `<circle ... />`.

### Painting: `fill` and `stroke`

| Attribute | Meaning |
|-----------|---------|
| `fill` | Colour inside the shape (`none` = transparent) |
| `stroke` | Colour of the outline |
| `stroke-width` | Thickness of the outline |
| `stroke-linecap` | Ends of lines: `butt`, `round`, `square` |
| `stroke-dasharray` | Dashes: `"10 5"` = 10 drawn, 5 gap |

Colours use **hex codes**: `#RRGGBB`, where each pair is red, green or blue from `00` to `FF`. `#FF0000` is pure red.

### `<path>`: the pen commands

The `d` attribute is a series of **commands**, as if you were moving a pen:

| Command | Meaning | Example |
|---------|---------|---------|
| `M x y` | **Move** the pen (without drawing) | `M45 80` |
| `L x y` | Draw a **line** to | `L30 100` |
| `H x` / `V y` | **Horizontal** / **vertical** line | `H155` `V115` |
| `C x1 y1 x2 y2 x y` | **Curve** (cubic Bézier) with 2 control points | the steam and handle |
| `A rx ry rotation large sweep x y` | **Arc** (part of an ellipse) | the cup's bottom |
| `Z` | Close the shape | |

Real icons are drawn in design tools (Figma, Inkscape) that export paths. You don't need to write complex paths by hand, but now you can **read** them.

### Inline `<svg>` vs `<img src="logo.svg">`

| | Inline `<svg>` | `<img src="file.svg">` |
|---|----------------|------------------------|
| Code | In the HTML | In a separate file |
| Cached by the browser | No | Yes, so it's reused across pages |
| Can be styled by CSS and changed by JS | Yes | No |
| Accessibility | `<title>` inside the SVG | `alt` on the `<img>` |

Use `<img>` for a logo that appears on every page. Use inline SVG for icons you want to colour with CSS or animate.

### Accessibility

- Inline: put a `<title>` as the **first child** of `<svg>`. It works like `alt` text.
- Purely decorative inline icons next to text (like these list icons) can be hidden from screen readers. You'll learn how with `aria-hidden` in Project 34.

---

## Run it

```bash
open index.html
```

Zoom in to 400% (`Cmd + +`). The SVGs stay sharp. Compare that with a photo from Project 09.

---

## Experiments

1. Change the logo's `viewBox` to `0 0 100 105`. What happens? Then try `0 0 400 420`.
2. Change the cup's `fill` to your favorite colour, using a hex code.
3. Open `logo.svg` directly in the browser, then open it in VS Code. It's just text!
4. Draw a smiley face using circles and a path.
5. Make a 24×24 "close" (X) icon using two `<line>` elements.
6. Draw a house in Figma or Inkscape, export it as SVG, and open the file to read its paths.

---

## Check yourself

- Why does SVG stay sharp at any size, while JPG doesn't?
- Where is the point `(0, 0)`, and which direction is positive `y`?
- What's the difference between `viewBox` and `width`/`height`?
- What do the `M`, `L`, `C` and `Z` path commands do?
- When would you use inline SVG instead of `<img src="logo.svg">`?

**Next:** Project 25, Contact Form (form basics)
