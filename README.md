# Sonora — Spotify-Inspired Music Streaming Web App

A responsive, modern, Spotify-inspired music streaming web application built with **HTML5**, **CSS3**, **Bootstrap 5**, **Vanilla JavaScript**, and **Font Awesome 6**. All sample audio tracks and high-resolution album/artist artwork are stored locally inside `assets/` for instant loading and seamless **GitHub Pages** deployment.

## Features

- **Premium Dark UI/UX** — Black and charcoal floating panels, emerald green accents (`#1DB954`), dynamic ambient hero gradients, frosted sticky topbar, modern typography (`Plus Jakarta Sans` + `Inter`), and smooth micro-interactions.
- **Responsive Across All Devices** — Optimized layouts for desktops, laptops, tablets, Android phones, and iPhones with a collapsible desktop sidebar, slide-over mobile drawer, mobile bottom navigation bar, and accessible player bar.
- **Full HTML5 Audio Engine** — Actual playback using locally synthesized royalty-free `.wav` music tracks across 12 distinct genres (Synthwave, Lo-Fi Chill, Tropical Indie, Deep House, Dream Pop, Chillhop, Acoustic Indie, Minimal House, Indie Folk, Ambient Electronic, Chillwave, and Nu-Jazz).
- **Interactive Bottom Music Player** — Play/Pause, Previous (restart after 3s), Next, auto-play next track, draggable seek progress bar with synchronized mobile top bar, live time & duration, Volume slider, Mute/Unmute, Shuffle, Repeat (`Off` → `All` → `One`), and Queue slide-over panel.
- **Expanded Now Playing & Visualizer Modal** — Blurred album backdrop with a smooth spectrum visualizer canvas, synced progress bar, and full playback controls.
- **Real-Time Search** — Instant filtering across songs, artists, albums, and playlists, plus colorful genre browse tiles and friendly empty states.
- **Playlists & Library Management** — Create, edit, and delete custom playlists with selectable cover art; add/remove songs via quick actions or modal; like/unlike songs; follow artists; browse Recently Played history.
- **LocalStorage Persistence** — Automatically saves liked songs, playlists, recently played history, followed artists, display name, volume, mute state, shuffle, repeat mode, and sidebar state.
- **Keyboard Shortcuts** — `Space` Play/Pause, `←` / `→` Seek ±5s, `M` Mute/Unmute, `/` Focus Search.

## Project Structure

```text
spotify-clone/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── album-acoustic.jpg
│   │   ├── album-coastal.jpg
│   │   ├── album-cosmos.jpg
│   │   ├── album-house.jpg
│   │   ├── album-jazz.jpg
│   │   ├── album-lofi.jpg
│   │   ├── album-neon.jpg
│   │   ├── artist-kael.jpg
│   │   ├── artist-maya.jpg
│   │   ├── artist-niko.jpg
│   │   └── artist-solara.jpg
│   └── songs/
│       └── (12 locally synthesized royalty-free .wav tracks)
└── README.md
```

## Running Locally

Open `index.html` directly in a modern browser, or serve the `spotify-clone/` directory with any static server (recommended for full Web Audio API spectrum analysis):

```bash
cd spotify-clone
npx serve .
```

## Deploying to GitHub Pages

1. Push the contents of `spotify-clone/` to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose your default branch (e.g. `main`) and folder (`/ (root)`).
4. Click **Save** — all asset paths are relative, so GitHub Pages works out of the box.

## Tech Stack

- HTML5
- CSS3 (CSS Grid, Flexbox, Custom Properties, Animations)
- Bootstrap 5.3
- Vanilla JavaScript (ES6+, Audio API, Web Audio API, LocalStorage)
- Font Awesome 6.5 Icons
