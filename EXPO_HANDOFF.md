# Focera — Expo / iOS Handoff

Goal: turn this working web app into a native iOS app with Expo (React Native),
then publish via EAS Build + EAS Submit to TestFlight first, App Store after testing.

## What exists
- `index.html` / `styles.css` / `app.js` — full working app (also live on GitHub Pages).
- `landing.html` — marketing page. `privacy.html` — privacy policy. `support.html` — support page.
  Use these three URLs in App Store Connect (Marketing / Privacy / Support).
- `icons/icon.svg` — star logo (glossy purple-blue star with orbit ring).

## Product (do not change)
Focera: calm-down button for a loud ADHD brain. Tagline: "Music that moves with your mind."
Home asks "How does your mind feel?" with 4 modes: Calm down, Focus, Get Moving, Sleep.
No streaks, no scores, no ads, no account. SVG icons only, never emojis.
Design: soft pastel cards, gradient icon bubbles, purple #6D5DF6, cute blinking star guide.

## Features to port 1:1
1. Onboarding (3 screens, skippable, first launch only) + star guide tour.
2. 60 generated sounds in 6 categories (Calm/Focus/Sleep/Energy/Nature/Music), all layerable,
   per-sound volume, saved mixes (local storage), preset mixes, share-mix links.
3. Realistic synthesis: fire (crackles), rain (droplets), wind (gusts), nature (bird phrases),
   piano (inharmonic partials), guitar (Karplus-Strong), trumpet (formants+vibrato),
   10 unique workout beat styles (EDM/run/funk/HIIT/house/trap/DnB/boxing/pop/lofi).
   In React Native use `react-native-audio-api` (Web Audio API port) so the synthesis
   code in app.js ports almost directly. Do NOT replace with audio files.
4. Focus timer: 5/10/25/45/60, full-screen mode, ring with gold star, confetti on finish.
5. Sleep timer (15/30/45/60, fade out), dark mode, settings sheet, mini-player.
6. Background audio + lock-screen controls (expo-audio / audio session category playback).
   This is the #1 native requirement: sound must keep playing with phone locked.

## Publish checklist
- [ ] Apple Developer Program membership ($99/yr) — required before EAS Submit.
- [ ] Expo account + `eas build --platform ios` (cloud build, no Mac needed).
- [ ] Bundle ID suggestion: com.hassan.focera
- [ ] TestFlight first: test on real iPhone, lock-screen audio, silent switch.
- [ ] App Store listing: name "Focera: ADHD Focus Sounds",
      subtitle "Brown noise, rain & sleep", screenshots from the app,
      privacy: Data Not Collected. No medical claims (never "treats/cures ADHD").
- [ ] Submit for review only after TestFlight testing with real users.

## Honest timeline
Building the Expo app: 1 day. TestFlight: same day once Apple account is active.
App Store review: typically 1–3 days after submission. "Publish tomorrow" = TestFlight tomorrow.
