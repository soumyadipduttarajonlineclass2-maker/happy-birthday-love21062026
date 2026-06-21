# Happy Birthday, My Love 💌

A private, single-page romantic birthday website. Pure HTML, CSS and
JavaScript — no build tools, no backend, no frameworks. Built to be
hosted for free on GitHub Pages.

## Folder structure

```
.
├── index.html              All 12 sections of the site
├── style.css                Theme variables + all styling
├── script.js                 All interactivity (no dependencies)
├── assets/
│   ├── images/                Photos, timeline pictures, the handwritten
│   │                          note, video posters, favicon
│   │                          (currently placeholder SVGs — replace them)
│   ├── videos/                Your video files go here (see README.txt inside)
│   └── music/                 Your background music file goes here (see README.txt inside)
```

## 1. Deploying to GitHub Pages

1. Create a new **private or public** GitHub repository (private is
   recommended since this is personal).
2. Upload everything in this folder to the repository root — `index.html`,
   `style.css`, `script.js`, and the whole `assets/` folder.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Choose the `main` branch and the `/ (root)` folder, then **Save**.
6. After a minute or two, GitHub will give you a URL like
   `https://your-username.github.io/your-repo-name/`. That's your live site.

> Note: if the repository is **private**, GitHub Pages requires a paid
> plan to publish it. Free GitHub Pages hosting requires a **public**
> repository — keep that in mind if privacy matters, and consider not
> sharing the link publicly instead, or using a "secret" unlisted URL.

No `.nojekyll` setup, build step, or server is required — this is a
fully static site.

## 2. Replacing placeholder content with your own

Everything you need to change is marked with a comment in `index.html`
or `script.js`. Search for `EDIT ME` in `script.js` and `PLACEHOLDER`
in `index.html` to jump straight to each spot. Here's the full list:

### Photos (Gallery — 30 images)
- Add your photos to `assets/images/`, ideally named `memory-01.jpg`
  through `memory-30.jpg` (or any names you like).
- In `script.js`, find the `SECTION: PHOTO GALLERY` block and change
  the line that builds the `src` path:
  ```js
  const src = `assets/images/memory-${num}.svg`; // change .svg to .jpg, or change the whole pattern
  ```
- Update the `galleryAlts` array if you want custom alt text per photo.

### Our Story Timeline photos
- In `index.html`, inside `<section id="story">`, each `.timeline-card`
  has an `<img>` tag. Replace `assets/images/timeline-01.svg` (etc.)
  with your own photo, and edit the date/title/description text.

### Videos
- Add your video files to `assets/videos/` named `video-1.mp4`,
  `video-2.mp4`, `video-3.mp4` (or update the filenames).
- Add a thumbnail/poster image for each to `assets/images/`
  (replacing `video-poster-1.svg`, etc.)
- In `index.html`, inside `<section id="videos">`, update each
  `.video-card`'s `data-video="..."` attribute, the poster `<img src>`,
  and the caption text.

### Spotify playlist
- Open your playlist in Spotify → **Share → Embed playlist**.
- Copy the `src` URL from the generated `<iframe>` code (it looks like
  `https://open.spotify.com/embed/playlist/PLAYLIST_ID?utm_source=generator`).
- In `index.html`, find `<section id="playlist">` and replace the
  `src` of the existing `<iframe>` with yours.

### Handwritten love note (now supports multiple pages)
- Take a clear photo or scan of each page of your handwritten note and
  save them as `assets/images/love-note-1.jpg`, `love-note-2.jpg`,
  `love-note-3.jpg` (or similar).
- In `script.js`, find the `NOTE_PAGES` array (search
  `SECTION: HIDDEN LOVE NOTE`) and update each `src` path to match
  your files:
  ```js
  const NOTE_PAGES = [
    { src: 'assets/images/love-note-1.jpg', alt: 'Handwritten letter, page 1' },
    { src: 'assets/images/love-note-2.jpg', alt: 'Handwritten letter, page 2' },
    { src: 'assets/images/love-note-3.jpg', alt: 'Handwritten letter, page 3' }
  ];
  ```
- Have more or fewer than 3 pages? Just add or remove entries in that
  array — the "Read the Letter" button, page counter, and prev/next
  navigation all adjust automatically. Also update the button label
  in `index.html` (search for `Read the Letter`) if your page count
  changes from 3.
- Tapping the envelope's paper peek (or the "Read the Letter" button
  that appears once it's open) opens all pages in a full-screen viewer
  with previous/next arrows — so all of your pages are easy to read
  on any screen size, including mobile.

### Birthday letter text
- In `script.js`, find the `LETTER_TEXT` variable (search
  `SECTION: BIRTHDAY LETTER`) and replace it with your own letter.
  Use a blank line between paragraphs — the typewriter effect respects
  line breaks automatically.

### Countdown date
- In `script.js`, find `COUNTDOWN_TARGET` (search
  `SECTION: COUNTDOWN`) and set it to the date and time you'll next
  be together:
  ```js
  const COUNTDOWN_TARGET = new Date('2026-08-15T18:00:00');
  ```

### Memory jar messages
- In `script.js`, find the `JAR_MESSAGES` array (search
  `SECTION: MEMORY JAR`) and add, remove, or rewrite any of the
  strings — there's no limit on how many you include.

### Reasons I love you (flip cards)
- In `script.js`, find the `REASONS` array (search
  `SECTION: 20 REASONS`) and edit the 20 strings. You can add or
  remove entries; the grid adjusts automatically.

### Final surprise + collage photos
- In `script.js`, find `floatIndices` (floating background photos)
  and `collageIndices` (the final collage grid) inside the
  `SECTION: FINAL SURPRISE` and `SECTION: FINAL HEART BUTTON` blocks.
  Each is a list of numbers referring to `memory-01.svg` through
  `memory-30.svg` — change the numbers to point at your favorite shots.

### Background music
- Add an MP3 file to `assets/music/background-music.mp3`.
- That's it — the music note button (top right of every page) is
  already wired up to play/pause it. It starts paused by default,
  since browsers block autoplaying sound, and it's nicer for your
  partner to choose the moment anyway.

### Favicon
- Replace `assets/images/favicon.svg` with your own icon if you'd
  like something more personal than the default heart.

## 3. Browser support & accessibility notes

- Built mobile-first; tested layouts down to ~320px wide.
- Honors `prefers-reduced-motion` — animations shorten automatically
  for visitors who have that setting enabled.
- Keyboard accessible: every interactive element (flip cards, gallery,
  video cards, lightbox, modal) can be reached and activated with
  `Tab` + `Enter`/`Space`, and the lightbox/video modal close with `Esc`.
- Includes a skip-to-content link and visible focus outlines.

Enjoy — and happy birthday to whoever this is for. 🤍
