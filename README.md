# Focera — ADHD Focus Sounds

**The calm-down button for a loud ADHD brain.** Three big choices — Calm down, Focus, Sleep (plus Get Moving) — and sound starts. No streaks, no scores, nothing to fall behind on.

Web version of the Focera iOS app, built to test the full experience before the native SwiftUI build. Installable to the iPhone Home Screen as a PWA.

## What's inside

- **60 sounds**, all generated live with WebAudio (no audio files, works offline):
  Calm, Focus, Sleep, Energy/workout, Nature, and Music — rain, brown noise, ocean, fireplace, singing bowl, focus pads, lo-fi chords, workout beats at 115–160 BPM, birds, piano, and more.
- **Mix anything with anything** — layer sounds, set each volume, save your own mixes (stored on-device).
- **One-tap modes** — Calm down, Focus, Get Moving, Sleep start playing instantly.
- **Preset mixes** — Study Flow, Stress-Free, Deep Work, Gym Session, Night Calm, Morning Wake-Up.
- **Focus timer** — 5/10/25/45/60 min, task label, gentle chime, optional sound fade-out at the end.
- **Dark mode**, breathing star, mini-player, lock-screen media controls, offline support via service worker.
- SVG logo and SVG icons throughout. No emojis.

## Run it

Any static host works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Add to iPhone Home Screen

1. Open the site in **Safari** on iPhone.
2. Tap **Share** → **Add to Home Screen**.
3. Name it **Focera** → **Add**. It opens full-screen like an app.

## Notes

- Sounds are synthesized, so the whole app is tiny and every mix is legal to ship — no licensing.
- Honest positioning: "designed for ADHD brains, many people find it calming." No medical claims.
- Next step: native iOS (SwiftUI) using this as the working spec.
