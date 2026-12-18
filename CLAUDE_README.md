# CLAUDE_README — Focera, the complete app briefing

**Read this whole file before writing any code.** It describes what Focera is,
how it looks, how it behaves, and the rules you must not break. A working web
version of the entire app already exists in this repo (`index.html`, `app.js`,
`styles.css`) and is live at https://richdotcom-ops.github.io/focera-app-/ —
open it, use every screen, and match it. Your job (see `EXPO_HANDOFF.md`) is to
rebuild it 1:1 as a native iOS app with Expo/React Native.

---

## 1. What Focera is

Focera is a calming/focus **sound app designed for people with ADHD**. The
user's brain feels loud, racing, stuck, or tired; Focera asks one question —
**"How does your mind feel?"** — and one tap starts the right mix of sounds.

- Tagline: **"Music that moves with your mind."**
- Positioning: **"The calm-down button for a loud ADHD brain."**
- Promise: **"Three taps to a quieter brain."**
- Four modes: **Calm down** (slow your mind), **Focus** (one thing at a time),
  **Get Moving** (energy to move your body), **Sleep** (wind down gently).
- 60 sounds, all generated live with WebAudio synthesis (no audio files, no
  licences). Users layer/mix any sounds together, control each volume, save
  their own mixes, share mixes by link, and use a focus timer + sleep timer.

### Product rules — NEVER break these

1. **No streaks, no scores, no stats, no percentages, no guilt.** Nothing that
   makes a user feel behind. This is the whole point of the app.
2. **Few choices, one clear primary action per screen.** If a screen feels
   busy, remove something.
3. **Nothing plays by itself.** Sound starts only after a user tap (the one
   exception: a very soft piano under the welcome screens, which starts on the
   user's first tap there and stops when they finish).
4. **SVG icons only — never emojis** anywhere in the UI.
5. **Honest health language.** Say "designed for ADHD brains" / "many people
   find it calming." NEVER "treats," "cures," "clinically proven," or medical
   claims of any kind.
6. **Calm Down stays free forever.** No ads, no accounts, no sign-up, no
   tracking/analytics. All user data (mixes, settings) stays on-device.
7. A big, obvious **Stop** must always be reachable while sound plays.

## 2. The logo

- File: `icons/icon.svg` (also `logo.svg` in the handoff folder).
- It is a **gold sound-ripple**: a solid gold dot with two concentric sound-wave
  arcs on each side, on a **deep chocolate** rounded square. It means "sound
  spreading calm." There is NO star in the logo — the star was removed on
  purpose; do not bring it back.
- The same ripple artwork (large, softly "breathing" — slow scale animation,
  ~8s cycle synced to the "breathe in… breathe out" cue) is the hero artwork on
  the Now Playing screen.

## 3. Design system (match this exactly)

Coffee/brown palette — the whole app, light and dark, uses ONLY these colors.
No purple, no blue, no pink anywhere (they are leftovers from an old design).

| Token | Hex | Use |
|---|---|---|
| Cream background | `#f6efe3` | App background (light) |
| Card | `#fffdf8` | Cards, rows, sheets |
| Chocolate primary | `#7a5230` | Primary buttons, active states |
| Gradient primary | `#a9743f → #7a5230 → #5d4037` | Primary buttons, play button |
| Gold accent | `#d9a05b` / `#eec27a` | Logo, timer ring, highlights |
| Espresso ink | `#2e1f14` | Headings/text (light) |
| Muted text | `#9c7f63` | Secondary text |
| Border/line | `#e9dcc4` | Hairlines, card borders |
| Dark background | `#171009 → #241a12` | App background (dark) |
| Dark card | `#2e2119` | Cards (dark) |
| Dark ink | `#f5ead9` | Text (dark) |

Mode/category tile gradients (all brown family): Calm `#c99a5e→#a9743f`,
Focus `#b08954→#8a5a2b`, Energy `#d9a05b→#b57e35`, Sleep `#8a6a4a→#6b4a2f`,
Nature `#a98d5f→#87703f`, Music `#c08552→#96683a`.

Shape & feel:
- One radius scale: cards 24px, tiles/buttons 18px, pills 14px/full.
- One soft layered shadow under cards; thin 1px borders.
- White cards on the cream background; rounded-square icon tiles with white
  SVG glyphs; gradients ONLY on icon tiles and primary actions.
- iOS-native feel: large titles, grouped inset lists, sheets that slide up,
  a proper iOS-style switch for toggles, bottom tab bar with a soft pill
  highlight on the active tab.
- Splash/opening screen: deep chocolate background, ripple logo, "Focera" in
  white, "Music that moves with your mind" in white underneath.
- Right-sized UI: this app was repeatedly corrected for oversized buttons and
  text. Keep tap targets ≥44pt but visually compact, like Apple's own apps.

## 4. Screens (screenshots in `design/` of the handoff folder)

1. **Splash** — chocolate screen, ripple logo, name, tagline; fades out, never
   blocks taps.
2. **Welcome/onboarding** (first launch, replayable from Settings) — 3 swipeable
   pages, Skip, dots, Next/Get started. A soft, low piano (the Soft Piano
   sound at ~22% volume) starts on the first tap and stops when finished.
3. **Home** — "How does your mind feel?", the 4 mode cards (one tap = plays
   immediately and opens the player), a Continue list (recent/saved), a moon/sun
   night-mode button, and a settings gear. 
4. **Now Playing** — back button, "Now Playing", Stop; ripple hero artwork
   (breathing), mix name, the sounds in the mix, "breathe in… / breathe out"
   cue, Adjust mix, big play/pause, Sleep timer (15/30/45/60, fades out over
   20s), Save mix, Share.
5. **Sounds** — search bar (live filter), category chips (All, Calm, Focus,
   Sleep, Energy, Nature, Music), 60 sound rows; tap to add/remove from the
   live mix, active rows show a pause button.
6. **Mix** — current mix rows with per-sound volume sliders + % labels, name
   field + Save mix button, saved mixes (play/delete), preset mixes, Share my
   mix (link encodes sounds+volumes in the URL hash).
7. **Timer (Focus)** — gold progress ring that FILLS as time passes, floating
   gold dots, a gold dot that rides the ring, 5/10/25/45/60 min chips, task
   input, Start/Pause, Reset, "fade sound out when timer ends" toggle,
   encouraging line "One sound, one step. You got this." Starting opens a
   full-screen timer. Finishing: confetti (brown/gold only) + a soft chime.
   NO mascot inside the ring.
8. **Settings** (gear icon — present on EVERY screen: Home, Sounds, Mix,
   Timer, and Now Playing) — icon-tile rows: Dark mode (iOS switch), Replay
   welcome screens, Help — show me around (the guided tour), Share Focera,
   About. 
9. **Guided tour** — started from Settings → Help; steps through Home, Sounds,
   Mix, Timer with a small sheet, Next/Skip, progress dots. (There is NO
   floating help button — it covered content; keep help inside Settings.)
10. **Mini-player** — above the tab bar whenever sound plays: logo, mix name,
    pause/play, stop. Tapping it opens Now Playing.
11. **Shared-mix landing** — opening a `#mix=Name:id.vol,id.vol` link shows
    "Someone shared a mix with you" with a one-tap play.

Dark mode: deep espresso brown version of everything above; toggle on Home
and in Settings; persisted; respects system preference on first launch.

## 5. The 60 sounds (10 per category — all synthesized, see §6)

- **Calm:** Stress-Free Rain, Ocean Breath, Soft Wind, Fireplace, Singing Bowl,
  Calm Pad, Gentle Stream, Warm Blanket, Slow Breathing, Forest Calm
- **Focus:** Brown Noise, White Noise, Pink Noise, Focus Pad, Lo-Fi Piano,
  Deep Work Drone, Rain on Window, Soft Percussion, Study Arp, Library Room
- **Sleep:** Sleep Rain, Deep Brown, Night Ocean, Moon Pad, Dream Drone,
  Soft Thunder, Sleepy Piano, Cozy Hum, Starlight Pad, Gentle Fan
- **Energy** (each a DIFFERENT genre — never the same beat at another speed;
  Am–F–C–G rising progression): Workout 128 (EDM), Run 140, Power Walk 115
  (funk), HIIT 150, Dance Pulse 124 (house), Gym Bass (trap 808s),
  Morning Energy, Sprint Beat 160 (drum & bass), Boxing Rhythm (combo
  pattern), Cardio Chords (pop)
- **Nature:** Forest Birds, Morning Birds, River, Waterfall, Thunderstorm,
  Beach Waves, Mountain Wind, Leaves, Campfire, Rainforest
- **Music:** Soft Piano, Dreamy Arp, Chill Chords, Acoustic Guitar, Music Box,
  Warm Synth Pad, Lo-Fi Beat, Celestial Pad, Happy Plucks, Warm Trumpet

Preset mixes: Study Flow, Stress-Free, Deep Work, Gym Session, Night Calm,
Morning Wake-Up. Mode mappings are in `app.js` (`MODES`, `PRESETS`).

## 6. How the audio works (port this, don't replace it)

Everything is procedural WebAudio in `app.js` — steal the techniques:
master gain → compressor → destination, plus a generated stereo reverb send.
Noise buffers (white/pink/brown) are generated. Fire = brown-noise rumble +
flicker + random crackle pops. Rain = layered noise body + patter + stereo
droplet ticks. Birds = little 2–5 syllable pitch-bent phrases in stereo.
Piano = inharmonic partials + hammer transient, humanized timing. Guitar =
Karplus-Strong plucks. Trumpet = saw + opening lowpass + formants + delayed
vibrato + breath noise. Beats = scheduled kick/hats/bass per genre.
**Do NOT swap in audio files or a generic library** — the generated sound IS
the product. In React Native, use `react-native-audio-api` (WebAudio-compatible)
so the synthesis ports directly. Native must-haves the web version can't do:
**background audio + lock-screen controls** (Media Session/Now Playing info) —
this is the #1 reason for going native. Pause is implemented by fading the
master gain, NOT by suspending the AudioContext (iOS refuses to resume
reliably) — keep that approach.

Known web bugs that were fixed the hard way — don't reintroduce them:
every control must actually be wired (search, save, stop, play/pause were all
found dead at different times); stale-cache blank buttons (use network-first
caching in web; n/a natively); the help button covering content.

## 7. Links & store info

- Live web app: https://richdotcom-ops.github.io/focera-app-/
- Marketing URL: https://richdotcom-ops.github.io/focera-app-/landing.html
- Privacy Policy: https://richdotcom-ops.github.io/focera-app-/privacy.html
  (no data collected — the app must stay that way)
- Support: https://richdotcom-ops.github.io/focera-app-/support.html
- Figma mockup (older purple version — design reference only, colors are
  outdated): https://www.figma.com/design/U7z1lDiEolE4nHBzUp2BVE
- Suggested bundle ID: `com.hassan.focera`; listing name "Focera: ADHD Focus
  Sounds", subtitle "Brown noise, rain & sleep". Build with EAS, TestFlight
  first. Full publishing checklist: `EXPO_HANDOFF.md`.
