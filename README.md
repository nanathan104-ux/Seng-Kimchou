# Romantic Christmas Surprise Website ❤️

A premium, interactive romantic Christmas surprise website built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

Experience flow:
**Welcome Screen → Surprise Alert Popup → Animated Gift Box → Romantic Love Letter → Photo Memories Gallery → Final Love Message** (with persistent Christmas music, falling snow, and floating hearts throughout).

---

## 1. How to Run the Project

```bash
cd my-react-app
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173` or `http://localhost:5174`).

To build for production:

```bash
npm run build
npm run preview
```

---

## 2. How to Change the Love Message

Open `src/components/LoveLetter.jsx` and edit the `LETTER_LINES` array:

```js
const LETTER_LINES = [
  'My Love,',
  'Write your own heartfelt paragraphs here...',
]
```

You can also customize:
- **Welcome screen text**: `src/components/Welcome.jsx`
- **Surprise popup text**: `src/components/SurpriseModal.jsx`
- **Final surprise message**: `src/components/FinalSurprise.jsx`

---

## 3. How to Add Your Own Photos

1. Copy your photos into `public/images/` (for example: `photo-1.jpg`, `photo-2.jpg`, etc.).
2. Open `src/components/Gallery.jsx` and update the `MEMORIES` array:

```js
const MEMORIES = [
  {
    id: 1,
    src: '/images/photo-1.jpg',
    title: 'Our First Christmas',
    caption: 'Your romantic caption here.',
  },
  // ...
]
```

If an image is missing or fails to load, the gallery displays a graceful placeholder card automatically.

---

## 4. How to Add Christmas Music

1. Place your favorite romantic MP3 song in:

```
public/music/christmas.mp3
```

2. Click the **Play** button on the floating Music Player in the bottom corner.
   - Music never autoplays before user interaction.
   - Music continues playing as you scroll between sections.
   - If `public/music/christmas.mp3` is not present yet, the player gracefully plays a gentle synthesized music-box chime melody without throwing errors.

---

## 5. How to Change Colors and Styling

This project uses **Tailwind CSS v4** exclusively (configured in `vite.config.js` with `@tailwindcss/vite` and `@import "tailwindcss";` in `src/index.css`).

Palette used across components:
- Deep Burgundy: `#180D16`
- Dark Wine: `#30121F`
- Christmas Red: `#C62828`
- Romantic Pink: `#F8BBD0`
- Soft Pink: `#FFB6C1`
- Luxury Gold: `#FFD700`
- White: `#FFFFFF`

To customize any color, update the arbitrary Tailwind classes (e.g., `bg-[#180D16]`, `text-[#FFD700]`) directly inside the component files in `src/components/`.

---

## 6. Project Structure

```text
public/
  images/
    memory-1.svg ... memory-6.svg
  music/
    christmas.mp3   (add your own MP3 here)
src/
  components/
    Welcome.jsx
    SurpriseModal.jsx
    GiftBox.jsx
    LoveLetter.jsx
    Gallery.jsx
    MusicPlayer.jsx
    Snowfall.jsx
    FloatingHearts.jsx
    HeartBurst.jsx
    FinalSurprise.jsx
  App.jsx
  index.css
  main.jsx
README.md
```
