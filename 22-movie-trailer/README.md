# Project 22: Movie Trailer Page

**New concept:** `<video>`, `poster` and `<track>` for captions and subtitles (WebVTT)

`<video>` works almost exactly like `<audio>` (Project 21). What's new is the **poster** image, and **captions** so deaf viewers and anyone watching with the sound off can follow along.

---

## The files

```
22-movie-trailer/
├── index.html
├── poster.jpg          ← the image shown before playing
├── captions-en.vtt     ← English captions
└── subtitles-bn.vtt    ← Bengali subtitles
```

## The code (key parts)

```html
<video controls width="640" height="360" preload="metadata" poster="poster.jpg">
  <source src=".../flower.webm" type="video/webm">
  <source src=".../flower.mp4" type="video/mp4">
  <track src="captions-en.vtt" kind="captions" srclang="en" label="English" default>
  <track src="subtitles-bn.vtt" kind="subtitles" srclang="bn" label="বাংলা">
  <p>Your browser cannot play this video. <a href="...">Download the trailer</a>.</p>
</video>

<video autoplay muted loop playsinline width="320" height="180">...</video>
```

A caption file ([captions-en.vtt](captions-en.vtt)):

```
WEBVTT

00:00:00.000 --> 00:00:02.500
[Silence]
A closed red flower bud.

00:00:02.500 --> 00:00:05.000
The red petals slowly open.
```

---

## Theory

### What's the same as `<audio>`

`controls`, `<source>` with `type`, fallback content, `preload`, `loop`, `muted` and `autoplay` all work exactly as in Project 21.

### What's new

| Attribute | Effect |
|-----------|--------|
| `width` / `height` | Reserve space and prevent layout shift (like `<img>`) |
| `poster` | Image shown **before** the video plays. Without it, the browser shows the first frame, which is often black. |
| `playsinline` | On iPhones, play inside the page instead of going full screen |

### Video formats

| Format | MIME type | Notes |
|--------|-----------|-------|
| MP4 (H.264) | `video/mp4` | Works everywhere. The safe fallback. |
| WebM (VP9 / AV1) | `video/webm` | Smaller files, supported by all modern browsers |

Put the smaller, modern format **first** and MP4 **last** as the fallback.

### `<track>`: timed text

```html
<track src="captions-en.vtt" kind="captions" srclang="en" label="English" default>
```

| Attribute | Meaning |
|-----------|---------|
| `src` | The `.vtt` file |
| `kind` | What type of text it is (see below) |
| `srclang` | The language code of the text |
| `label` | The name shown in the CC menu |
| `default` | Turn this track on automatically |

`<track>` elements go **after** the `<source>` elements.

### Captions vs subtitles

| `kind` | For | Includes |
|--------|-----|----------|
| `captions` | Deaf and hard-of-hearing viewers | Dialogue **plus** important sounds: `[Silence]`, `[door slams]`, `[music]` |
| `subtitles` | People who can hear but don't understand the language | Dialogue only, translated |
| `descriptions` | Blind viewers | Text descriptions of what happens on screen |
| `chapters` | Navigation | Chapter titles |

### The WebVTT format

A `.vtt` file is plain text:

```
WEBVTT                                   ← required first line

00:00:00.000 --> 00:00:02.500            ← start --> end (hours:minutes:seconds.milliseconds)
A closed red flower bud.                 ← text shown during that time
                                         ← blank line between cues
00:00:02.500 --> 00:00:05.000
The red petals slowly open.
```

Each block is a **cue**.

### Autoplay rules

Browsers only allow `autoplay` when the video is **`muted`**. That's why background videos always use `autoplay muted loop playsinline`. Remember that some people find moving backgrounds distracting or even nauseating. (CSS can respect their "reduce motion" setting later.)

---

## Run it

Caption files **don't load** from a `file://` page, because the browser blocks them for security. Start a small local web server instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press `Ctrl + C` in the terminal to stop the server.

---

## Experiments

1. Open the page with `open index.html` instead. Do the captions appear? Check the DevTools **Console** for the error.
2. Remove `poster` and reload. What shows before you press play?
3. Use the CC button to switch between English and Bengali. Which one shows `[Silence]`, and why?
4. Change a cue's timing in `captions-en.vtt` and reload. (You may need a hard reload: `Cmd + Shift + R`.)
5. Remove `muted` from the background video. Does it still autoplay?
6. Record a short phone video and add your own captions file with 3 cues.

---

## Check yourself

- What does `poster` do? What happens without it?
- What's the difference between captions and subtitles?
- What must be the first line of a `.vtt` file?
- Why don't captions load when you open the file directly?
- What 4 attributes does a background video usually need?

**Next:** Project 23, Travel Page (`<iframe>`)
