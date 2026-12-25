# Totally Legit Mega Giveaway (React Prank Website)

A lighthearted, clearly comedic parody prank website built with **React + Vite** — with **zero data collection** and **zero false alarms**.

## What It Does
- Lets your friend pick from absurd prizes (Invisible Lamborghini, 256 GB Extra RAM, Lifetime Supply of Air, Deluxe Digital High-Five).
- Features a playful runaway **"Claim Free Prize"** button that dodges up to 4 times with teasing messages (plus a skip link so nobody gets stuck).
- Plays a silly loading bar that pauses playfully at `99%` before revealing the joke.
- Pops confetti and shows an **Official Gotcha Report** with a reassuring note that no data was collected and nothing was downloaded.

## Privacy & Safety
- **Zero data collection:** no forms, cookies, `localStorage`, analytics, or network requests.
- **No false alarms:** no virus/hacked warnings, no real brand impersonation, no scary audio, and no browser locking.

## Structure
- `src/App.jsx` — Main stage flow (`intro` → `loading` → `reveal`)
- `src/components/IntroStage.jsx` — Prize picker & runaway button arena
- `src/components/LoadingStage.jsx` — Absurd fake progress bar
- `src/components/RevealStage.jsx` — Confetti reveal & Official Gotcha Report
- `src/components/ConfettiCanvas.jsx` — Pure canvas confetti burst
- `src/data/prankData.js` — Prizes, taunts, loading steps, and punchlines

## How to Run
```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```
