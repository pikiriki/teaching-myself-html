# Project 23: Travel Page

**New concept:** `<iframe>`: embedding other web pages (maps, videos) with `title`, `sandbox`, `allow` and `loading`

An `<iframe>` is a **window into another web page**, placed inside your page. It's how sites embed YouTube videos, Google Maps, social posts and payment forms.

---

## The code (key parts)

```html
<iframe
  src="https://www.openstreetmap.org/export/embed.html?bbox=...&amp;marker=..."
  title="Map showing the San Diego Zoo in Balboa Park"
  width="600" height="400"
  loading="lazy">
</iframe>

<iframe
  src="https://www.youtube-nocookie.com/embed/jNQXAC9IVRw"
  title="YouTube video: Me at the zoo"
  allow="encrypted-media; picture-in-picture; fullscreen"
  referrerpolicy="strict-origin-when-cross-origin"
  loading="lazy" ...>
</iframe>

<iframe src="../10-lists/index.html" title="..." sandbox></iframe>

<iframe srcdoc="&lt;h1&gt;Hello from srcdoc&lt;/h1&gt;..." title="..."></iframe>
```

See [index.html](index.html) for the full file.

---

## Theory

### What an iframe is

**iframe** = **inline frame**. It loads a **complete, separate HTML document** inside a box on your page. The embedded page:
- has its own HTML, CSS and JavaScript
- **can't** be styled by your CSS
- is (usually) from a different website

### Attributes

| Attribute | Purpose |
|-----------|---------|
| `src` | The URL of the page to embed |
| `title` | **Required for accessibility.** Screen readers announce it so users know what the frame contains before entering it. |
| `width` / `height` | The size of the frame (default 300×150) |
| `loading="lazy"` | Don't load the frame until the user scrolls near it. Embeds are heavy, so this matters. |
| `allow` | Which powerful features the frame may use: `fullscreen`, `camera`, `microphone`, `geolocation`, `autoplay`... |
| `referrerpolicy` | How much of your page's URL to tell the embedded site |
| `sandbox` | Lock the frame down (see below) |
| `srcdoc` | Write the frame's HTML **inline** instead of loading a URL |

### `&amp;` inside URLs

The map URL contains `&` characters. Inside an HTML attribute, `&` should be written as `&amp;` (Project 05). The browser converts it back to `&` before loading the URL.

### Security: `sandbox`

An embedded page could run scripts, submit forms, open pop-ups or redirect your whole page. An empty `sandbox` attribute **blocks all of that**. You then switch on only what's needed:

```html
<iframe sandbox="allow-scripts allow-forms" ...>
```

| Token | Allows |
|-------|--------|
| `allow-scripts` | JavaScript |
| `allow-forms` | Submitting forms |
| `allow-popups` | Opening new windows |
| `allow-same-origin` | Treating the content as coming from its real origin (cookies, storage) |

**Never combine** `allow-scripts` and `allow-same-origin` for content from your **own** site: the frame could then remove its own sandbox.

### Websites can refuse to be framed

Many sites (banks, Google Search, GitHub) send a header that **forbids** being shown in an iframe. This protects users from **clickjacking**: tricking someone into clicking a hidden button inside an invisible frame. That's why services like YouTube offer a special `/embed/` URL that's designed for iframes.

### Privacy

Every iframe from another company can **track** your visitors. That's why this page uses `youtube-nocookie.com`, YouTube's privacy-enhanced mode, which doesn't set tracking cookies until the user plays the video.

### Getting embed code

On YouTube: **Share → Embed**. On OpenStreetMap: **Share → HTML**. Then always check the code: add a good `title`, add `loading="lazy"`, and remove permissions you don't need.

---

## Run it

```bash
open index.html
```

The YouTube embed may refuse to play from a `file://` page. If it does, run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

---

## Experiments

1. Try to embed `https://github.com/` in an iframe. What appears? Check the DevTools **Console**.
2. Remove `fullscreen` from `allow` on the YouTube frame. Does the fullscreen button still work?
3. Remove `sandbox` from the Project 10 frame and click a link inside it. Then add `sandbox` back and try again.
4. Turn on VoiceOver (`Cmd + F5`) and navigate to each frame. Do you hear the `title`?
5. Find a place you'd like to visit on OpenStreetMap and embed its map with **Share → HTML**.
6. Write a tiny quiz page inside a `srcdoc` attribute. (It's painful, which is why `srcdoc` is used rarely!)

---

## Check yourself

- What does "iframe" stand for, and what does it load?
- Why is `title` required on every iframe?
- What does an empty `sandbox` attribute do?
- Why do some websites refuse to be shown in an iframe?
- How can embeds harm your visitors' privacy, and how does `youtube-nocookie.com` help?

**Next:** Project 24, Logo & Icons (inline SVG)
