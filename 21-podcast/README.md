# Project 21: Podcast Page

**New concept:** `<audio>`: `controls`, `<source>`, fallback content and playback attributes

Before HTML5, playing sound on a web page needed a plugin such as Flash. Now it takes a single element.

---

## The code (key parts)

```html
<audio controls preload="metadata">
  <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" type="audio/mpeg">
  <p>
    Your browser cannot play this audio.
    <a href="...t-rex-roar.mp3">Download the episode</a> instead.
  </p>
</audio>

<audio controls loop preload="none" src="...t-rex-roar.mp3"></audio>
<audio controls muted preload="none" src="...t-rex-roar.mp3"></audio>
```

See [index.html](index.html) for the full file.

---

## Theory

### Two ways to give the file

**1. A `src` attribute:** short, for a single file.

```html
<audio controls src="episode.mp3"></audio>
```

**2. `<source>` children:** for several formats. The browser plays the **first one it supports**:

```html
<audio controls>
  <source src="episode.opus" type="audio/ogg; codecs=opus">
  <source src="episode.mp3" type="audio/mpeg">
</audio>
```

Always include `type`, so the browser can skip formats it can't play **without downloading them**.

### Audio formats

| Format | MIME type | Notes |
|--------|-----------|-------|
| MP3 | `audio/mpeg` | Works everywhere. The safe default. |
| AAC / M4A | `audio/mp4` | Good quality, works everywhere |
| Opus | `audio/ogg; codecs=opus` | Smallest files for speech, very widely supported |
| WAV | `audio/wav` | Uncompressed: huge files. Avoid on the web. |

A **MIME type** is the standard label for a type of file (`audio/mpeg`, `image/webp`, `text/html`).

### Fallback content

Anything inside `<audio>` that isn't a `<source>` is **fallback content**. It only shows in browsers that don't support `<audio>` at all. A download link is the most useful fallback.

### Attributes

| Attribute | Effect |
|-----------|--------|
| `controls` | Shows the browser's play, pause, volume and seek controls. **Without it, the audio is invisible.** |
| `autoplay` | Tries to start playing on page load. Browsers **block** it unless the audio is also `muted`, and users hate surprise sound. Avoid it. |
| `loop` | Starts again from the beginning when it ends |
| `muted` | Starts with the sound off |
| `preload` | How much to download before the user presses play (see below) |

`controls`, `autoplay`, `loop` and `muted` are **boolean attributes** (Project 10).

### `preload`: saving your visitors' data

| Value | Downloads | Use when |
|-------|-----------|----------|
| `none` | Nothing until play is pressed | A page with many audio files (like a podcast list) |
| `metadata` | Only the duration and other info | Usually the best choice |
| `auto` | Possibly the whole file | The user will almost certainly play it |

It's a **hint**: browsers may choose differently.

### Accessibility: provide a transcript

Deaf and hard-of-hearing visitors can't hear audio. A **transcript** (the full text of what's said, plus important sounds in square brackets) makes the content available to them, to search engines, and to anyone who'd rather read.

---

## Run it

```bash
open index.html
```

---

## Experiments

1. Remove `controls` from episode 3. Can you still play it?
2. Add `autoplay` to episode 3 and reload. Does it play? Now add `autoplay muted`. What happens?
3. Open DevTools → **Network** and reload. Compare what downloads for `preload="metadata"` with `preload="none"`.
4. Change the `type` to `audio/ogg` (which is wrong for an MP3) and reload. What happens?
5. Record a 10-second voice note on your phone, put it in this folder, and add it as Episode 4 with a transcript.
6. Use VoiceOver (`Cmd + F5`) to operate the audio controls with only the keyboard.

---

## Check yourself

- What happens if you leave out `controls`?
- Why use `<source>` elements instead of a single `src`?
- Why should you include `type` on each `<source>`?
- Why do browsers block `autoplay` with sound?
- What should a podcast page include for deaf visitors?

**Next:** Project 22, Movie Trailer Page (`<video>` and captions)
