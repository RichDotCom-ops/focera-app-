'use strict';
/* Focera — calm-down button for a loud ADHD brain.
   All 110 sounds are generated live with WebAudio: no audio files, works offline,
   every sound can layer with every other sound. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- SVG icons (no emojis) ---------- */
const ICON_PATHS = {
  wind:'<path d="M3 8h8.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M2 12.5h13a3 3 0 1 1-3 3"/><path d="M4 17h5.5a2.3 2.3 0 1 1-2.3 2.3"/><circle cx="19" cy="6" r="1" fill="currentColor" stroke="none"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>',
  moon:'<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/><path d="M18.5 4.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" fill="currentColor" stroke="none"/>',
  bolt:'<path d="M13.2 2.5 4.8 13.6h5.4L8.8 21.5l8.4-11.1h-5.4z" fill="currentColor" stroke="none"/>',
  home:'<path d="m3.5 10.8 8.5-7.3 8.5 7.3"/><path d="M5.5 9.8V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.8"/><path d="M9.8 21v-5.2a2.2 2.2 0 0 1 4.4 0V21"/>',
  music:'<path d="M9.5 18.5v-13L21 3.5v12"/><circle cx="6.5" cy="18.5" r="3" fill="currentColor" stroke="none"/><circle cx="18" cy="15.5" r="3" fill="currentColor" stroke="none"/>',
  layers:'<path d="m12 3.2 8.8 4.8L12 12.8 3.2 8z"/><path d="m4 13 8 4.4 8-4.4"/><path d="m4 17.2 8 4.4 8-4.4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.2V12l3.2 2"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  pause:'<rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  sun:'<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.8v2.2M12 19v2.2M2.8 12H5M19 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>',
  drop:'<path d="M12 3.2s6.2 6.7 6.2 11a6.2 6.2 0 1 1-12.4 0c0-4.3 6.2-11 6.2-11z"/><circle cx="9.6" cy="14.6" r="1.5" fill="currentColor" stroke="none" opacity=".55"/>',
  waves:'<path d="M2.5 8.5c2.4-2.7 4.8-2.7 7.2 0s4.8 2.7 7.2 0 3.4-2.2 4.6-.8"/><path d="M2.5 15.5c2.4-2.7 4.8-2.7 7.2 0s4.8 2.7 7.2 0 3.4-2.2 4.6-.8"/><circle cx="19.5" cy="5" r="1" fill="currentColor" stroke="none"/>',
  flame:'<path d="M12 2.8c.9 3.1-2.1 4.6-2.1 7.2a4.1 4.1 0 0 0 8.2 0c0-1.5-.5-2.6-1.1-4.1 2.1 1.3 3.6 3.8 3.6 6.7A6.6 6.6 0 0 1 12 19.4a6.6 6.6 0 0 1-6.6-6.8C5.4 8.2 10 6.1 12 2.8z"/><path d="M12 21.2a3.4 3.4 0 0 1-3.4-3.4c0-1.9 1.6-2.9 3.4-4.6 1.8 1.7 3.4 2.7 3.4 4.6A3.4 3.4 0 0 1 12 21.2z" fill="currentColor" stroke="none" opacity=".5"/>',
  leaf:'<path d="M11 20.5A7 7 0 0 1 4 13.5C4 9.5 8 5.5 13 4.5c3.8-.8 7 .2 7 .2s-.4 4.8-2 7.8c-1.6 3.1-4 8-7 8z"/><path d="M4.5 21c3.8-5.8 7.8-9.8 11.5-11.8"/>',
  bird:'<path d="M4 15.5c4.2 0 6.3-2.1 7.4-5.2L15.6 7l-1 4.2c2.1 0 4.2 1.1 5.3 3.2-2.1 0-3.2.5-4.2 1.6C14.6 19.4 10.4 21.5 6.3 20.5L4.2 22.6l1-4.2C4.1 17.9 3.6 16.8 4 15.5z"/><circle cx="14.2" cy="9.4" r=".9" fill="currentColor" stroke="none"/>',
  star:'<path d="m12 3.2 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6l-5.2 2.8 1-5.9L3.5 9.4l5.9-.8z" fill="currentColor" stroke="none"/>',
  gear:'<path d="M12 8.2A3.8 3.8 0 1 0 12 15.8 3.8 3.8 0 0 0 12 8.2z"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.7 7.7 0 0 0-2.6-1.5L14 2.5h-4L9.6 5a7.7 7.7 0 0 0-2.6 1.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.7 7.7 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.7 7.7 0 0 0 2.6-1.5l2.4 1 2-3.4z"/>',
  share:'<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 13v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
  replay:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  heart:'<path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1z" fill="currentColor" stroke="none"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  book:'<path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h13V3.5H7A2.5 2.5 0 0 0 4.5 6z"/><path d="M4.5 19.5A2.5 2.5 0 0 0 7 22h13v-5"/><path d="M15.5 8.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none"/>',
  dumbbell:'<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
  check:'<path d="m5 13 4 4L19 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  expand:'<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/>',
  crown:'<path d="m3 8.5 4.7 3.6L12 5.5l4.3 6.6L21 8.5 19.5 18h-15z"/><path d="M5.5 21h13"/>'
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.music}</svg>`;

/* ---------- 60 generated sounds ----------
   type: noise | rain | crackle | chirp | pad | arp | beat | bowl | drone */
const N = (id,name,cat,ic,type,params,desc) => ({id,name,cat,icon:ic,type,params,desc});
const SOUNDS = [
  // Calm
  N('calm-rain','Stress-Free Rain','Calm','drop','rain',{freq:1400},'Soft rain, nothing else to decide'),
  N('ocean-breath','Ocean Breath','Calm','waves','noise',{kind:'pink',filter:'lowpass',freq:700,lfo:0.09,lfoDepth:0.5},'Slow waves that breathe with you'),
  N('soft-wind','Soft Wind','Calm','wind','wind',{freq:480},'Real gusts, gentle air moving past'),
  N('fireplace','Fireplace','Calm','flame','fire',{freq:420},'Real crackling fire, cozy room'),
  N('singing-bowl','Singing Bowl','Calm','sparkle','bowl',{freq:174},'Slow bowl tones, long decay'),
  N('calm-pad','Calm Pad','Calm','heart','pad',{root:174.61,slow:0.0625},'Warm chords on a breathing cycle'),
  N('gentle-stream','Gentle Stream','Calm','waves','noise',{kind:'white',filter:'bandpass',freq:900,q:0.5},'Small water over stones'),
  N('warm-blanket','Warm Blanket','Calm','moon','noise',{kind:'brown',filter:'lowpass',freq:320},'Deep, muffled, safe'),
  N('slow-breathing','Slow Breathing','Calm','wind','pad',{root:146.83,slow:0.0625,noise:0.25},'Pad + air, 8-second cycle'),
  N('forest-calm','Forest Calm','Calm','leaf','chirp',{base:2400,rate:0.25,noise:0.18},'Distant birds, soft leaves'),
  // Focus
  N('brown-noise','Brown Noise','Focus','waves','noise',{kind:'brown',filter:'lowpass',freq:900},'The classic ADHD focus bed'),
  N('white-noise','White Noise','Focus','waves','noise',{kind:'white',filter:'lowpass',freq:6000},'Bright, even, masking'),
  N('pink-noise','Pink Noise','Focus','waves','noise',{kind:'pink',filter:'lowpass',freq:3000},'Softer than white, balanced'),
  N('focus-pad','Focus Pad','Focus','target','pad',{root:130.81,slow:0.05},'Steady warm chords for work'),
  N('lofi-chords','Lo-Fi Piano','Focus','music','piano',{root:261.63,slow:0.8},'Dusty slow piano chords'),
  N('deep-work','Deep Work Drone','Focus','target','drone',{freq:98},'Low steady drone, zero surprises'),
  N('rain-window','Rain on Window','Focus','drop','rain',{freq:900},'Rain from inside a warm room'),
  N('soft-percussion','Soft Percussion','Focus','music','beat',{bpm:72,energy:0.25,style:'soft'},'Barely-there pulse to pace you'),
  N('study-arp','Study Arp','Focus','book','arp',{notes:[329.63,392,493.88,587.33],step:0.9,wave:'sine'},'Gentle repeating pattern'),
  N('library-room','Library Room','Focus','book','noise',{kind:'brown',filter:'lowpass',freq:450},'Quiet room tone'),
  // Sleep
  N('sleep-rain','Sleep Rain','Sleep','drop','rain',{freq:800},'Darker rain for night'),
  N('deep-brown','Deep Brown','Sleep','moon','noise',{kind:'brown',filter:'lowpass',freq:260},'Very deep, very quiet'),
  N('night-ocean','Night Ocean','Sleep','waves','noise',{kind:'pink',filter:'lowpass',freq:520,lfo:0.07,lfoDepth:0.55},'Slow night waves'),
  N('moon-pad','Moon Pad','Sleep','moon','pad',{root:110,slow:0.045},'Low sleepy chords'),
  N('dream-drone','Dream Drone','Sleep','star','drone',{freq:82.41},'Sub-soft dream hum'),
  N('soft-thunder','Soft Thunder','Sleep','waves','noise',{kind:'brown',filter:'lowpass',freq:180,lfo:0.04,lfoDepth:0.7},'Far-away rumble'),
  N('sleepy-piano','Sleepy Piano','Sleep','music','piano',{root:261.63,slow:1},'Slow real piano notes, lots of space'),
  N('cozy-hum','Cozy Hum','Sleep','heart','drone',{freq:65.41},'Warm low hum'),
  N('starlight-pad','Starlight Pad','Sleep','star','pad',{root:220,slow:0.04},'High, airy, far away'),
  N('gentle-fan','Gentle Fan','Sleep','wind','noise',{kind:'white',filter:'bandpass',freq:420,q:0.4},'Bedroom fan, steady'),
  // Energy / workout
  N('workout-128','Workout 128','Energy','dumbbell','beat',{bpm:128,energy:1,style:'edm'},'EDM drop energy — kick, claps, big chords'),
  N('run-140','Run 140','Energy','bolt','beat',{bpm:140,energy:1,style:'run'},'Pulsing bass locked to your stride'),
  N('power-walk','Power Walk 115','Energy','bolt','beat',{bpm:115,energy:0.8,style:'funk'},'Funky bass and shakers, strut pace'),
  N('hiit-150','HIIT 150','Energy','dumbbell','beat',{bpm:150,energy:1.1,style:'hiit'},'Aggressive double-kick interval drive'),
  N('dance-pulse','Dance Pulse 124','Energy','music','beat',{bpm:124,energy:0.95,style:'house'},'House piano chords, offbeat hats'),
  N('gym-bass','Gym Bass','Energy','dumbbell','beat',{bpm:132,energy:1,bassHeavy:1,style:'trap'},'Heavy 808s and rolling hats for lifting'),
  N('morning-energy','Morning Energy','Energy','sun','arp',{notes:[440,523.25,659.25,783.99],step:0.42,wave:'triangle'},'Bright wake-up pattern'),
  N('sprint-beat','Sprint Beat 160','Energy','bolt','beat',{bpm:160,energy:1.1,style:'dnb'},'Fast breakbeat, sprint fuel'),
  N('boxing-rhythm','Boxing Rhythm','Energy','dumbbell','beat',{bpm:120,energy:0.9,style:'boxing'},'Jab, cross, hook — punch combos'),
  N('cardio-chords','Cardio Chords','Energy','heart','beat',{bpm:126,energy:0.85,chords:1,style:'pop'},'Bright pop chords that lift you'),
  // Nature
  N('forest-birds','Forest Birds','Nature','bird','chirp',{base:2900,rate:0.5,noise:0.12},'Morning forest'),
  N('morning-birds','Morning Birds','Nature','sun','chirp',{base:3400,rate:0.7,noise:0.08},'Bright dawn chorus'),
  N('river','River','Nature','waves','noise',{kind:'white',filter:'bandpass',freq:1100,q:0.4},'Moving water'),
  N('waterfall','Waterfall','Nature','waves','noise',{kind:'white',filter:'lowpass',freq:2400},'Big soft roar'),
  N('thunderstorm','Thunderstorm','Nature','drop','rain',{freq:1100,thunder:1},'Rain with distant thunder'),
  N('beach-waves','Beach Waves','Nature','waves','noise',{kind:'pink',filter:'lowpass',freq:900,lfo:0.11,lfoDepth:0.5},'Waves on sand'),
  N('mountain-wind','Mountain Wind','Nature','wind','wind',{freq:720,whistle:1},'High open air, soft whistle'),
  N('leaves','Leaves','Nature','leaf','wind',{freq:2600,leaves:1},'Wind moving through trees'),
  N('campfire','Campfire','Nature','flame','fire',{freq:560,outdoor:1},'Outdoor fire, night air, big crackles'),
  N('rainforest','Rainforest','Nature','leaf','chirp',{base:2100,rate:0.4,noise:0.3},'Rain + distant calls'),
  // Music
  N('soft-piano','Soft Piano','Music','music','piano',{root:329.63},'Real felt-piano chords and melody'),
  N('dreamy-arp','Dreamy Arp','Music','sparkle','arp',{notes:[523.25,659.25,783.99,1046.5],step:0.7,wave:'sine'},'Floating high pattern'),
  N('chill-chords','Chill Chords','Music','music','pad',{root:196,slow:0.07},'Relaxed chord wash'),
  N('ambient-pluck','Acoustic Guitar','Music','music','guitar',{root:220},'Fingerpicked acoustic guitar'),
  N('music-box','Music Box','Music','star','arp',{notes:[1046.5,1318.5,1568,1318.5],step:0.95,wave:'sine',soft:1},'Tiny bell melody'),
  N('warm-synth','Warm Synth Pad','Music','heart','pad',{root:164.81,slow:0.06},'Analog warmth'),
  N('lofi-beat','Lo-Fi Beat','Music','music','beat',{bpm:82,energy:0.45,chords:1,style:'lofi'},'Dusty slow groove, soft chords'),
  N('celestial-pad','Celestial Pad','Music','sparkle','pad',{root:261.63,slow:0.035},'Heavenly slow chords'),
  N('happy-plucks','Happy Plucks','Music','sun','arp',{notes:[523.25,587.33,659.25,783.99],step:0.55,wave:'triangle'},'Light and cheerful'),
  N('night-jazz','Warm Trumpet','Music','moon','trumpet',{root:233.08},'Soft late-night trumpet phrases'),
  // --- 50 more (round 2) ---
  // Calm +
  N('cat-purr','Cat Purr','Calm','heart','purr',{freq:50,rate:22},'A cat purring on your chest'),
  N('wind-chimes','Wind Chimes','Calm','sparkle','chimes',{},'Sporadic soft chimes in a breeze'),
  N('tea-steam','Tea Steam','Calm','heart','noise',{kind:'white',filter:'bandpass',freq:3400,q:0.6},'Quiet steam from a fresh cup'),
  N('tent-rain','Rain on Tent','Calm','drop','rain',{freq:720},'Rain drumming a canvas tent'),
  N('underwater','Underwater','Calm','waves','noise',{kind:'pink',filter:'lowpass',freq:300,lfo:0.05,lfoDepth:0.8},'Deep muffled water world'),
  N('whale-song','Whale Song','Calm','waves','chirp',{base:460,rate:0.14,noise:0.04},'Slow distant whale calls'),
  N('tibetan-bells','Tibetan Bells','Calm','sparkle','bowl',{freq:392},'Slow temple bell tones'),
  N('slow-heartbeat','Slow Heartbeat','Calm','heart','heartbeat',{cycle:1.3},'A calm resting heartbeat'),
  N('hammock-breeze','Hammock Breeze','Calm','wind','wind',{freq:880},'Lazy afternoon air'),
  // Focus +
  N('coffee-shop','Coffee Shop','Focus','music','noise',{kind:'pink',filter:'bandpass',freq:850,q:0.3},'Warm cafe murmur, no words'),
  N('train-ride','Train Ride','Focus','bolt','noise',{kind:'brown',filter:'lowpass',freq:480,lfo:0.5,lfoDepth:0.3},'Gentle rolling train sway'),
  N('airplane-cabin','Airplane Cabin','Focus','wind','noise',{kind:'white',filter:'bandpass',freq:300,q:0.5},'Steady cabin hum at altitude'),
  N('keyboard-typing','Keyboard Typing','Focus','book','crackle',{kind:'white',filter:'highpass',freq:1600},'Soft clicks that keep you typing'),
  N('aquarium','Aquarium Bubbles','Focus','drop','noise',{kind:'pink',filter:'bandpass',freq:750,q:0.8,lfo:0.8,lfoDepth:0.6},'Bubbly tank water'),
  N('city-rain','City Rain','Focus','drop','rain',{freq:1250},'Rain over streets and rooftops'),
  N('vinyl-crackle','Vinyl Crackle','Focus','music','crackle',{kind:'brown',filter:'lowpass',freq:1300},'Warm record pops and dust'),
  N('space-drone','Deep Space Drone','Focus','sparkle','drone',{freq:55,noise:0.08},'Vast empty-space hum'),
  // Sleep +
  N('night-crickets','Night Crickets','Sleep','moon','chirp',{base:4300,rate:0.9,noise:0.05},'Summer night crickets'),
  N('distant-owl','Distant Owl','Sleep','moon','chirp',{base:340,rate:0.12,noise:0.03},'A far-off owl, now and then'),
  N('snowfall','Snowfall','Sleep','wind','noise',{kind:'white',filter:'lowpass',freq:750,lfo:0.03,lfoDepth:0.4},'Near-silent falling snow'),
  N('midnight-train','Midnight Train','Sleep','moon','noise',{kind:'brown',filter:'lowpass',freq:280,lfo:0.25,lfoDepth:0.5},'A train passing far away at night'),
  N('lullaby-box','Lullaby Music Box','Sleep','star','arp',{notes:[1318.5,1568,1975.5,1568],step:1.25,wave:'sine',soft:1},'Tiny slow lullaby bells'),
  N('ocean-cave','Ocean Cave','Sleep','waves','noise',{kind:'pink',filter:'lowpass',freq:380,lfo:0.06,lfoDepth:0.85},'Waves swelling inside a cave'),
  N('ember-fire','Ember Fire','Sleep','flame','fire',{freq:360},'Low dying embers, soft pops'),
  N('breathing-guide','Breathing Guide','Sleep','heart','pad',{root:98,slow:0.12},'Swells like slow breathing'),
  N('rainy-cabin','Rainy Cabin','Sleep','drop','rain',{freq:580},'Rain on a cabin roof, cozy inside'),
  N('moonlight-piano','Moonlight Piano','Sleep','music','piano',{root:196,slow:1.2},'Very slow low piano'),
  // Energy +
  N('jump-rope','Jump Rope 132','Energy','bolt','beat',{bpm:132,energy:0.9,style:'pop'},'Bouncy pop beat for rope work'),
  N('cycling-145','Cycling Sprint 145','Energy','bolt','beat',{bpm:145,energy:1,style:'dnb'},'Fast breakbeat pedalling drive'),
  N('stair-climb','Stair Climb 118','Energy','dumbbell','beat',{bpm:118,energy:0.9,style:'boxing'},'Punchy combo rhythm, step by step'),
  N('zumba-130','Zumba Beat 130','Energy','music','beat',{bpm:130,energy:1,style:'edm'},'Big-room dance energy'),
  N('battle-drums','Battle Drums 100','Energy','dumbbell','beat',{bpm:100,energy:1.1,style:'hiit'},'Slow heavy war-drum drive'),
  N('sunrise-run','Sunrise Run 128','Energy','sun','beat',{bpm:128,energy:0.95,style:'run'},'Steady stride bass at dawn pace'),
  N('core-crusher','Core Crusher 140','Energy','dumbbell','beat',{bpm:140,energy:1,style:'trap'},'Hard 808s for floor work'),
  N('dance-cardio','Dance Cardio 120','Energy','heart','beat',{bpm:120,energy:0.85,chords:1,style:'pop'},'Feel-good pop chords to move to'),
  // Nature +
  N('desert-wind','Desert Wind','Nature','wind','wind',{freq:460},'Dry wind over open sand'),
  N('jungle-rain','Jungle Rain','Nature','leaf','chirp',{base:1750,rate:0.3,noise:0.35},'Dense jungle rain and calls'),
  N('creek-bubbles','Creek Bubbles','Nature','waves','noise',{kind:'white',filter:'bandpass',freq:1650,q:1,lfo:0.6,lfoDepth:0.5},'A little creek over stones'),
  N('seagulls','Seagulls','Nature','bird','chirp',{base:1350,rate:0.35,noise:0.16},'Gulls crying over the shore'),
  N('autumn-forest','Autumn Forest','Nature','leaf','wind',{freq:1750,leaves:1},'Dry leaves in October wind'),
  N('cave-drips','Cave Drips','Nature','drop','crackle',{kind:'white',filter:'bandpass',freq:950,q:2},'Single drips echoing in a cave'),
  N('meadow-stream','Meadow Stream','Nature','waves','noise',{kind:'white',filter:'bandpass',freq:900,q:0.6,lfo:0.2,lfoDepth:0.35},'Sunny stream through grass'),
  // Music +
  N('harp-gliss','Harp Gliss','Music','sparkle','arp',{notes:[523.25,587.33,659.25,783.99,880,1046.5],step:0.5,wave:'sine',soft:1},'Cascading harp notes'),
  N('cello-drone','Cello Drone','Music','music','drone',{freq:65.41},'One deep cello-like tone'),
  N('jazz-brushes','Jazz Brushes','Music','moon','beat',{bpm:95,energy:0.4,chords:1,style:'lofi'},'Slow brushed groove, late night'),
  N('church-organ','Church Organ','Music','sparkle','pad',{root:87.31,slow:0.03},'Deep still organ chords'),
  N('kalimba','Kalimba','Music','sun','arp',{notes:[523.25,659.25,783.99,1046.5,783.99],step:0.8,wave:'triangle',soft:1},'Warm thumb-piano melody'),
  N('vinyl-piano','Vinyl Piano','Music','music','piano',{root:220,slow:0.9},'Low dusty piano, record feel'),
  N('string-pad','String Pad','Music','heart','pad',{root:146.83,slow:0.05},'Slow string ensemble wash'),
  N('muted-trumpet','Muted Trumpet','Music','moon','trumpet',{root:174.61},'Even softer, deeper trumpet'),
];
const byId = Object.fromEntries(SOUNDS.map(s => [s.id, s]));
const CATS = ['All','Calm','Focus','Sleep','Energy','Nature','Music'];

const MODES = [
  {id:'calm', name:'Calm down', sub:'Slow your mind', icon:'wind', bg:'#cfc9ec', color:'#211d19', grad:'rgba(255,255,255,.8)',
   mix:[['calm-rain',0.7],['calm-pad',0.45]]},
  {id:'focus', name:'Focus', sub:'One thing at a time', icon:'target', bg:'#f5d67a', color:'#211d19', grad:'rgba(255,255,255,.8)',
   mix:[['brown-noise',0.75],['focus-pad',0.4]]},
  {id:'moving', name:'Get Moving', sub:'Energy to move your body', icon:'bolt', bg:'#b3c69c', color:'#211d19', grad:'rgba(255,255,255,.8)',
   mix:[['workout-128',0.9]]},
  {id:'sleep', name:'Sleep', sub:'Wind down gently', icon:'moon', bg:'#f6ddd2', color:'#211d19', grad:'rgba(255,255,255,.8)',
   mix:[['sleep-rain',0.65],['moon-pad',0.4]]},
];
const PRESETS = [
  {name:'Study Flow', desc:'Brown noise + rain + soft piano', mix:[['brown-noise',0.7],['rain-window',0.35],['soft-piano',0.3]]},
  {name:'Stress-Free', desc:'Rain + ocean breath + calm pad', mix:[['calm-rain',0.6],['ocean-breath',0.45],['calm-pad',0.4]]},
  {name:'Deep Work', desc:'Brown noise + deep drone', mix:[['brown-noise',0.65],['deep-work',0.4]]},
  {name:'Gym Session', desc:'Workout beat + gym bass', mix:[['workout-128',0.85],['gym-bass',0.5]]},
  {name:'Night Calm', desc:'Sleep rain + moon pad', mix:[['sleep-rain',0.6],['moon-pad',0.45],['night-ocean',0.3]]},
  {name:'Morning Wake-Up', desc:'Morning energy + birds', mix:[['morning-energy',0.6],['morning-birds',0.35]]},
];

/* ---------- Audio engine ---------- */
let ctx = null, master = null, reverbSend = null, noiseBuffers = {};
let mediaEl = null;
function ensureCtx(){
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e) {}
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 6;
  master = ctx.createGain(); master.gain.value = 1;
  master.connect(comp); comp.connect(ctx.destination);
  // Generated room reverb: makes piano/guitar/trumpet/nature feel real.
  const irLen = Math.floor(ctx.sampleRate * 2.4);
  const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++){
    const d = ir.getChannelData(ch);
    for (let i = 0; i < irLen; i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/irLen, 2.6);
  }
  const verb = ctx.createConvolver(); verb.buffer = ir;
  const wet = ctx.createGain(); wet.gain.value = 0.22;
  reverbSend = ctx.createGain(); reverbSend.gain.value = 1;
  reverbSend.connect(verb); verb.connect(wet); wet.connect(comp);
  const len = ctx.sampleRate * 4;
  const white = ctx.createBuffer(1, len, ctx.sampleRate);
  const wd = white.getChannelData(0);
  for (let i=0;i<len;i++) wd[i] = Math.random()*2-1;
  const brown = ctx.createBuffer(1, len, ctx.sampleRate);
  const bd = brown.getChannelData(0); let last = 0;
  for (let i=0;i<len;i++){ const w = Math.random()*2-1; last = (last + 0.02*w) / 1.02; bd[i] = last * 3.2; }
  const pink = ctx.createBuffer(1, len, ctx.sampleRate);
  const pd = pink.getChannelData(0); let b0=0,b1=0,b2=0;
  for (let i=0;i<len;i++){ const w = Math.random()*2-1;
    b0 = 0.997*b0 + 0.029*w; b1 = 0.985*b1 + 0.032*w; b2 = 0.95*b2 + 0.048*w;
    pd[i] = (b0+b1+b2+w*0.05) * 2.4; }
  noiseBuffers = {white, brown, pink};
  return ctx;
}
function unlockAudio(){
  ensureCtx();
  if (ctx.state === 'suspended') ctx.resume();
  // iOS: route through media playback so the silent switch doesn't mute WebAudio.
  try {
    if (!mediaEl){
      const sr = 8000, len = sr, buf = new Int16Array(len);
      const wav = new DataView(new ArrayBuffer(44 + len*2));
      const wstr = (o,s) => { for (let i=0;i<s.length;i++) wav.setUint8(o+i, s.charCodeAt(i)); };
      wstr(0,'RIFF'); wav.setUint32(4, 36+len*2, true); wstr(8,'WAVEfmt ');
      wav.setUint32(16,16,true); wav.setUint16(20,1,true); wav.setUint16(22,1,true);
      wav.setUint32(24,sr,true); wav.setUint32(28,sr*2,true); wav.setUint16(32,2,true); wav.setUint16(34,16,true);
      wstr(36,'data'); wav.setUint32(40,len*2,true);
      mediaEl = new Audio(URL.createObjectURL(new Blob([wav.buffer], {type:'audio/wav'})));
      mediaEl.loop = true; mediaEl.volume = 0.01; mediaEl.setAttribute('playsinline','');
    }
    const pr = mediaEl.play(); if (pr) pr.catch(() => {});
  } catch(e) {}
  // silent buffer kick inside the user gesture
  try {
    const s = ctx.createBufferSource();
    s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    s.connect(ctx.destination); s.start(0);
  } catch(e) {}
}
class Layer {
  constructor(sound, volume){
    ensureCtx();
    this.sound = sound; this.volume = volume;
    this.gain = ctx.createGain(); this.gain.gain.value = 0;
    this.gain.connect(master);
    if (reverbSend) this.gain.connect(reverbSend);
    this.nodes = []; this.timers = []; this.stopped = false;
    this.build();
    this.gain.gain.linearRampToValueAtTime(volume * 0.9, ctx.currentTime + 1.2);
  }
  setVolume(v){ this.volume = v; if(!this.stopped) this.gain.gain.linearRampToValueAtTime(v*0.9, ctx.currentTime + 0.15); }
  stop(fade=0.8){
    this.stopped = true;
    this.timers.forEach(t => { clearInterval(t); clearTimeout(t); });
    this.gain.gain.cancelScheduledValues(ctx.currentTime);
    this.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + fade);
    const nodes = this.nodes;
    setTimeout(() => nodes.forEach(n => { try{n.stop && n.stop();}catch(e){} try{n.disconnect();}catch(e){} }), fade*1000 + 100);
  }
  noiseSource(kind){ const s = ctx.createBufferSource(); s.buffer = noiseBuffers[kind] || noiseBuffers.white; s.loop = true; this.nodes.push(s); return s; }
  filter(type, freq, q=0.7){ const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; this.nodes.push(f); return f; }
  lfo(rate, depth, target, base){
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = rate; g.gain.value = depth;
    o.connect(g); g.connect(target); o.start(); this.nodes.push(o, g);
  }
  build(){
    const p = this.sound.params, type = this.sound.type;
    if (type === 'rain') this.rain(p);
    if (type === 'fire') this.fire(p);
    if (type === 'wind') this.wind(p);
    if (type === 'piano') this.piano(p);
    if (type === 'guitar') this.guitar(p);
    if (type === 'trumpet') this.trumpet(p);
    if (type === 'noise' || type === 'crackle'){
      const kind = type === 'rain' ? 'white' : (p.kind || 'pink');
      const src = this.noiseSource(kind);
      const f = this.filter(p.filter || 'lowpass', p.freq || 900, p.q || 0.7);
      const g = ctx.createGain(); g.gain.value = type === 'crackle' ? 0.35 : 1;
      src.connect(f); f.connect(g); g.connect(this.gain); src.start();
      if (p.lfo) this.lfo(p.lfo, (p.lfoDepth||0.4) * 0.6, g.gain, 1), g.gain.value = 1 - (p.lfoDepth||0.4)*0.3;
      if (type === 'crackle') this.crackles();
    }
    if (type === 'pad' || type === 'drone'){
      const root = p.root || p.freq || 174;
      const ratios = type === 'drone' ? [1, 2, 3] : [1, 1.5, 2, 2.5];
      const f = this.filter('lowpass', 900);
      const g = ctx.createGain(); g.gain.value = type === 'drone' ? 0.5 : 0.34;
      f.connect(g); g.connect(this.gain);
      ratios.forEach((r,i) => {
        const o = ctx.createOscillator(); o.type = i ? 'triangle' : 'sine';
        o.frequency.value = root * r; o.detune.value = (i-1) * 4;
        const og = ctx.createGain(); og.gain.value = 1 / (i+1.4);
        o.connect(og); og.connect(f); o.start(); this.nodes.push(o, og);
      });
      this.lfo(p.slow || 0.05, 0.14, g.gain, g.gain.value);
      if (p.noise){
        const src = this.noiseSource('pink');
        const nf = this.filter('bandpass', 600, 0.5);
        const ng = ctx.createGain(); ng.gain.value = p.noise;
        src.connect(nf); nf.connect(ng); ng.connect(this.gain); src.start();
        this.lfo(0.0625, p.noise*0.6, ng.gain, p.noise);
      }
    }
    if (type === 'arp'){
      let i = 0;
      const play = () => { if (this.stopped) return;
        this.pluck(p.notes[i % p.notes.length], p.wave || 'sine', p.soft ? 0.16 : 0.22, 2.4);
        i++;
      };
      play();
      this.timers.push(setInterval(play, (p.step || 1) * 1000));
    }
    if (type === 'purr'){
      const g = ctx.createGain(); g.gain.value = 0.5; g.connect(this.gain);
      [1, 2].forEach((r, i) => { const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.value = (p.freq || 50) * r; const og = ctx.createGain(); og.gain.value = i ? 0.25 : 0.8;
        o.connect(og); og.connect(g); o.start(); this.nodes.push(o, og); });
      this.lfo(p.rate || 22, 0.3, g.gain, 0.5);
    }
    if (type === 'chimes'){
      const notes = p.notes || [1567.98, 1760, 2093, 2349.32, 2637.02];
      const strike = () => { if (this.stopped) return;
        const n = notes[Math.floor(Math.random() * notes.length)];
        this.pluck(n, 'sine', 0.11, 6); this.pluck(n * 2.76, 'sine', 0.03, 3);
        this.timers.push(setTimeout(strike, 1400 + Math.random() * 2800));
      };
      strike();
    }
    if (type === 'heartbeat'){
      const thump = (t0, amp) => { const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(64, t0);
        o.frequency.exponentialRampToValueAtTime(38, t0 + 0.16);
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(amp, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + 0.3); };
      const cycle = () => { if (this.stopped) return; const t = ctx.currentTime + 0.05;
        thump(t, 0.85); thump(t + 0.3, 0.5); };
      cycle();
      this.timers.push(setInterval(cycle, (p.cycle || 1.15) * 1000));
    }
    if (type === 'bowl'){
      const strike = () => { if (this.stopped) return;
        [1, 2.76, 5.4].forEach((r, idx) => this.pluck(p.freq * r, 'sine', 0.28/(idx+1), 7));
      };
      strike();
      this.timers.push(setInterval(strike, 9000));
    }
    if (type === 'chirp'){
      if (p.noise){
        const src = this.noiseSource('pink');
        const f = this.filter('bandpass', 800, 0.4);
        const g = ctx.createGain(); g.gain.value = p.noise;
        src.connect(f); f.connect(g); g.connect(this.gain); src.start();
        const leaves = this.noiseSource('white');
        const lf = this.filter('highpass', 3200);
        const lg = ctx.createGain(); lg.gain.value = p.noise * 0.35;
        leaves.connect(lf); lf.connect(lg); lg.connect(this.gain); leaves.start();
        this.lfo(0.11, p.noise * 0.22, lg.gain, lg.gain.value);
      }
      const syllable = (t0, f0, dur, amp, pan) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        const bend = 1.15 + Math.random() * 0.45;
        o.frequency.setValueAtTime(f0, t0);
        o.frequency.exponentialRampToValueAtTime(f0 * bend, t0 + dur * 0.45);
        o.frequency.exponentialRampToValueAtTime(f0 * (0.9 + Math.random()*0.15), t0 + dur);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(amp, t0 + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        let out = g;
        if (ctx.createStereoPanner){ const pn = ctx.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn; }
        o.connect(g); out.connect(this.gain); o.start(t0); o.stop(t0 + dur + 0.05);
      };
      const phrase = () => { if (this.stopped) return;
        const f0 = p.base * (0.8 + Math.random() * 0.55);
        const pan = Math.random() * 1.4 - 0.7;
        const n = 2 + Math.floor(Math.random() * 4);
        let at = ctx.currentTime + 0.05;
        for (let i = 0; i < n; i++){
          const dur = 0.09 + Math.random() * 0.16;
          syllable(at, f0 * (1 + (Math.random()-0.5)*0.12), dur, 0.045 + Math.random()*0.04, pan);
          at += dur + 0.05 + Math.random() * 0.12;
        }
        this.timers.push(setTimeout(phrase, 700 + Math.random() * 3200 / (p.rate || 0.4)));
      };
      phrase();
    }
    if (type === 'beat') this.beat(p);
  }

  /* --- Realistic custom sounds --- */
  noiseLayer(kind, type, freq, q, gainVal){
    const src = this.noiseSource(kind);
    const f = this.filter(type, freq, q);
    const g = ctx.createGain(); g.gain.value = gainVal;
    src.connect(f); f.connect(g); g.connect(this.gain); src.start();
    return {src, f, g};
  }
  tick(freq, q, amp, dur, pan){
    const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); const t0 = ctx.currentTime;
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let out = g;
    if (ctx.createStereoPanner && pan != null){
      const pn = ctx.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn;
    }
    src.connect(f); f.connect(g); out.connect(this.gain);
    src.start(t0, Math.random() * 3); src.stop(t0 + dur + 0.05);
  }
  rain(p){
    const base = p.freq || 1100;
    this.noiseLayer('pink', 'lowpass', base, 0.5, 0.85);              // body of the rain
    const patter = this.noiseLayer('white', 'bandpass', 2600, 0.35, 0.20); // high patter
    this.lfo(0.07, 0.07, patter.g.gain, 0.20);
    const drop = () => { if (this.stopped) return;
      this.tick(2200 + Math.random() * 3200, 6, 0.012 + Math.random() * 0.03,
                0.03 + Math.random() * 0.05, Math.random() * 1.6 - 0.8);
      this.timers.push(setTimeout(drop, 25 + Math.random() * 160));
    };
    drop();
    if (p.thunder) this.droplets(true);
  }
  fire(p){
    const rumble = this.noiseLayer('brown', 'lowpass', p.freq || 460, 0.6, 0.75);
    const hiss = this.noiseLayer('pink', 'bandpass', 1100, 0.4, 0.10);
    const flicker = () => { if (this.stopped) return;
      const t0 = ctx.currentTime;
      hiss.g.gain.linearRampToValueAtTime(0.05 + Math.random() * 0.11, t0 + 0.25);
      rumble.g.gain.linearRampToValueAtTime(0.6 + Math.random() * 0.3, t0 + 0.4);
      this.timers.push(setTimeout(flicker, 220 + Math.random() * 500));
    };
    flicker();
    const pop = () => { if (this.stopped) return;
      const big = Math.random() < (p.outdoor ? 0.22 : 0.14);
      const n = big ? 3 + Math.floor(Math.random() * 5) : 1;
      for (let i = 0; i < n; i++){
        setTimeout(() => { if (!this.stopped)
          this.tick(700 + Math.random() * 2600, 1.6, (big ? 0.30 : 0.13) * (0.5 + Math.random()),
                    0.03 + Math.random() * 0.09, Math.random() * 1.2 - 0.6);
        }, i * (25 + Math.random() * 70));
      }
      if (Math.random() < 0.10)  // low wood thump
        this.tick(180 + Math.random() * 160, 1.2, 0.22, 0.16, 0);
      this.timers.push(setTimeout(pop, 45 + Math.random() * (p.outdoor ? 420 : 560)));
    };
    pop();
  }
  wind(p){
    const base = p.freq || 520;
    if (p.leaves){
      const l = this.noiseLayer('white', 'highpass', 2400, 0.5, 0.30);
      this.lfo(0.09, 0.17, l.g.gain, 0.30);
      this.lfo(0.23, 0.08, l.g.gain, 0.30);
      return;
    }
    const body = this.noiseLayer('pink', 'bandpass', base, 0.55, 0.85);
    this.lfo(0.045, base * 0.55, body.f.frequency, base);   // sweeping gusts
    this.lfo(0.06, 0.34, body.g.gain, 0.85);
    this.lfo(0.17, 0.13, body.g.gain, 0.85);
    if (p.whistle){
      const w = this.noiseLayer('pink', 'bandpass', 1150, 14, 0.045);
      this.lfo(0.08, 420, w.f.frequency, 1150);
      this.lfo(0.05, 0.03, w.g.gain, 0.045);
    }
  }
  pianoNote(freq, amp, delay = 0){
    const t0 = ctx.currentTime + delay;
    const out = ctx.createGain(); out.gain.value = 1;
    const body = ctx.createBiquadFilter(); body.type = 'lowpass'; body.frequency.value = 3800;
    out.connect(body); body.connect(this.gain);
    const B = 0.00045;  // string inharmonicity: what makes it sound like piano
    for (let n = 1; n <= 7; n++){
      const f = freq * n * Math.sqrt(1 + B * n * n);
      if (f > 12000) break;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const a = amp / Math.pow(n, 1.55);
      const dec = Math.max(0.5, 4.6 / n);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(a, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(a * 0.32, t0 + 0.28);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dec);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dec + 0.1);
    }
    // hammer/felt transient
    const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
    const hf = ctx.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 1600;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(amp * 0.20, t0);
    hg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    src.connect(hf); hf.connect(hg); hg.connect(out);
    src.start(t0, Math.random() * 2); src.stop(t0 + 0.08);
  }
  piano(p){
    const root = p.root || 329.63, slow = p.slow || 1;
    // Am – F – C – G, gentle arpeggio with human timing
    const chords = [[1,1.189,1.498],[0.891,1.122,1.335],[1.335,1.682,2],[0.749,0.944,1.122]];
    let bar = 0;
    const playBar = () => { if (this.stopped) return;
      const ch = chords[bar % chords.length]; bar++;
      const beat = 1.15 * slow;
      this.pianoNote(root * ch[0] / 2, 0.20);                              // bass
      ch.forEach((r, i) => this.pianoNote(root * r, 0.115,
        beat * (i + 1) + (Math.random() - 0.5) * 0.05));                   // arpeggio
      if (Math.random() < 0.65)
        this.pianoNote(root * ch[2] * 2, 0.085, beat * 4 + (Math.random() - 0.5) * 0.06); // melody sparkle
      this.timers.push(setTimeout(playBar, beat * 5 * 1000));
    };
    playBar();
  }
  guitarNote(freq, amp, delay = 0){
    // Karplus-Strong plucked string, rendered into a buffer.
    const sr = ctx.sampleRate, dur = 2.6, len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const N = Math.max(2, Math.round(sr / freq));
    for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1;
    const damp = freq < 220 ? 0.9965 : 0.9945;
    for (let i = N; i < len; i++)
      d[i] = damp * 0.5 * (d[i - N] + d[i - N + 1 < len ? i - N + 1 : i - N]);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3400;
    const g = ctx.createGain(); g.gain.value = amp;
    src.connect(f); f.connect(g); g.connect(this.gain);
    src.start(ctx.currentTime + delay);
  }
  guitar(p){
    const root = p.root || 220;
    const chords = [[1,1.189,1.498,2],[0.891,1.122,1.335,1.782],[1.335,1.682,2,2.67],[0.749,0.944,1.122,1.498]];
    const pattern = [0, 2, 1, 3, 2, 1, 2, 3];
    let bar = 0;
    const playBar = () => { if (this.stopped) return;
      const ch = chords[bar % chords.length]; bar++;
      const step = 0.46;
      pattern.forEach((idx, i) => {
        const f = root * ch[idx] * (idx === 0 ? 0.5 : 1);
        this.guitarNote(f, idx === 0 ? 0.42 : 0.30 - idx * 0.03,
          i * step + (Math.random() - 0.5) * 0.018);
      });
      this.timers.push(setTimeout(playBar, step * pattern.length * 1000 + 240));
    };
    playBar();
  }
  trumpetNote(freq, amp, dur, delay = 0){
    const t0 = ctx.currentTime + delay;
    const out = ctx.createGain(); out.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.8;
    lp.frequency.setValueAtTime(freq * 2.2, t0);
    lp.frequency.linearRampToValueAtTime(freq * 5.5, t0 + 0.22);   // brass opens up
    lp.frequency.linearRampToValueAtTime(freq * 3.4, t0 + dur);
    const f1 = ctx.createBiquadFilter(); f1.type = 'peaking'; f1.frequency.value = 1250; f1.Q.value = 1.1; f1.gain.value = 5;
    const f2 = ctx.createBiquadFilter(); f2.type = 'peaking'; f2.frequency.value = 2500; f2.Q.value = 1.4; f2.gain.value = 3;
    lp.connect(f1); f1.connect(f2); f2.connect(out); out.connect(this.gain);
    const saw = ctx.createOscillator(); saw.type = 'sawtooth'; saw.frequency.value = freq;
    const vib = ctx.createOscillator(); vib.frequency.value = 5.4;
    const vibG = ctx.createGain();
    vibG.gain.setValueAtTime(0, t0);
    vibG.gain.linearRampToValueAtTime(freq * 0.007, t0 + Math.min(0.7, dur * 0.6));
    vib.connect(vibG); vibG.connect(saw.frequency);
    saw.connect(lp);
    // breath noise
    const src = ctx.createBufferSource(); src.buffer = noiseBuffers.pink; src.loop = true;
    const bf = ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 1800; bf.Q.value = 0.6;
    const bg = ctx.createGain(); bg.gain.value = amp * 0.10;
    src.connect(bf); bf.connect(bg); bg.connect(out);
    out.gain.linearRampToValueAtTime(amp, t0 + 0.14);
    out.gain.setValueAtTime(amp, t0 + Math.max(0.14, dur - 0.28));
    out.gain.linearRampToValueAtTime(0, t0 + dur);
    saw.start(t0); saw.stop(t0 + dur + 0.1);
    vib.start(t0); vib.stop(t0 + dur + 0.1);
    src.start(t0); src.stop(t0 + dur + 0.1);
  }
  trumpet(p){
    const root = p.root || 233.08;
    const scale = [1, 1.122, 1.26, 1.498, 1.682, 2, 1.682, 1.498];
    let i = 0;
    const phrase = () => { if (this.stopped) return;
      const notes = 3 + Math.floor(Math.random() * 3);
      let at = 0;
      for (let n = 0; n < notes; n++){
        const dur = 0.9 + Math.random() * 1.1;
        this.trumpetNote(root * scale[i % scale.length], 0.16, dur, at);
        i += [1, 1, 2, -1][Math.floor(Math.random() * 4)];
        if (i < 0) i = 2;
        at += dur + 0.12;
      }
      this.timers.push(setTimeout(phrase, (at + 1.6 + Math.random() * 1.8) * 1000));
    };
    phrase();
  }
  droplets(thunder){
    const drop = () => { if (this.stopped) return;
      this.pluck(900 + Math.random()*1400, 'sine', 0.025, 0.18);
      this.timers.push(setTimeout(drop, 120 + Math.random()*700));
    };
    drop();
    if (thunder){
      const rumble = () => { if (this.stopped) return;
        const src = this.noiseSource('brown');
        const f = this.filter('lowpass', 140);
        const g = ctx.createGain(); const t0 = ctx.currentTime;
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.7, t0 + 1.2);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 5);
        src.connect(f); f.connect(g); g.connect(this.gain);
        src.start(t0); src.stop(t0 + 5.2);
        this.timers.push(setTimeout(rumble, 9000 + Math.random()*14000));
      };
      this.timers.push(setTimeout(rumble, 3500));
    }
  }
  crackles(){
    const pop = () => { if (this.stopped) return;
      const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
      const f = this.filter('bandpass', 1200 + Math.random()*2200, 2);
      const g = ctx.createGain(); const t0 = ctx.currentTime;
      g.gain.setValueAtTime(0.12 + Math.random()*0.25, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05 + Math.random()*0.08);
      src.connect(f); f.connect(g); g.connect(this.gain);
      src.start(t0, Math.random()*3); src.stop(t0 + 0.2);
      this.timers.push(setTimeout(pop, 60 + Math.random()*650));
    };
    pop();
  }
  pluck(freq, wave, amp, decay){
    const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime;
    o.type = wave; o.frequency.value = freq;
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + decay + 0.1);
  }
  kick(t0, amp){
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(130, t0);
    o.frequency.exponentialRampToValueAtTime(45, t0 + 0.12);
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
    o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + 0.3);
  }
  hat(t0, amp){
    const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
    src.connect(f); f.connect(g); g.connect(this.gain);
    src.start(t0, Math.random()*2); src.stop(t0 + 0.08);
  }
  clap(t0, amp){
    for (let i = 0; i < 3; i++){
      const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 1.4;
      const g = ctx.createGain(); const at = t0 + i * 0.018;
      g.gain.setValueAtTime(amp, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + (i === 2 ? 0.22 : 0.05));
      src.connect(f); f.connect(g); g.connect(this.gain);
      src.start(at, Math.random() * 2); src.stop(at + 0.3);
    }
  }
  snare(t0, amp){
    const src = ctx.createBufferSource(); src.buffer = noiseBuffers.white;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
    src.connect(f); f.connect(g); g.connect(this.gain);
    src.start(t0, Math.random() * 2); src.stop(t0 + 0.2);
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.frequency.value = 190;
    og.gain.setValueAtTime(amp * 0.6, t0);
    og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
    o.connect(og); og.connect(this.gain); o.start(t0); o.stop(t0 + 0.1);
  }
  bassNote(t0, freq, amp, dur, wave = 'sawtooth', cutoff = 700){
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = wave; o.frequency.value = freq;
    f.type = 'lowpass'; f.Q.value = 4;
    f.frequency.setValueAtTime(cutoff, t0);
    f.frequency.exponentialRampToValueAtTime(Math.max(120, cutoff * 0.35), t0 + dur);
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(f); f.connect(g); g.connect(this.gain);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  stab(t0, freqs, amp, dur, wave = 'sawtooth'){
    freqs.forEach(fr => [-6, 6].forEach(det => {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = wave; o.frequency.value = fr; o.detune.value = det;
      f.type = 'lowpass'; f.frequency.value = 2600;
      g.gain.setValueAtTime(amp / freqs.length, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(f); f.connect(g); g.connect(this.gain);
      o.start(t0); o.stop(t0 + dur + 0.05);
    }));
  }
  beat(p){
    const spb = 60 / p.bpm / 2;               // 8th-note steps, 16 per bar
    const e = p.energy || 1, style = p.style || 'edm';
    const roots = [55, 43.65, 65.41, 49];    // Am F C G
    const chords = [[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];
    const arpNotes = [440,523.25,659.25,880,659.25,523.25,587.33,783.99];
    let step = 0, nextTime = ctx.currentTime + 0.06;
    const schedule = () => { if (this.stopped) return;
      if (nextTime < ctx.currentTime - 0.3) nextTime = ctx.currentTime + 0.06;
      while (nextTime < ctx.currentTime + 0.25){
        const t0 = nextTime, s = step % 16, bar = Math.floor(step / 16) % 4;
        const root = roots[bar], chord = chords[bar];
        const quarter = s % 4 === 0, offbeat = s % 4 === 2;
        if (style === 'edm'){
          if (quarter) this.kick(t0, 0.85 * e);
          if (s === 4 || s === 12) this.clap(t0, 0.30 * e);
          if (offbeat) this.hat(t0, 0.20 * e);
          if (s % 2 === 0) this.bassNote(t0, root * 2, 0.20 * e, spb * 0.9, 'sawtooth', 900);
          if (s === 0 || s === 6 || s === 10) this.stab(t0, chord.map(f => f * 2), 0.16 * e, spb * 1.6);
        } else if (style === 'run'){
          if (quarter) this.kick(t0, 0.7 * e);
          if (s % 2 === 0) this.hat(t0, 0.13 * e); else this.hat(t0, 0.07 * e);
          this.bassNote(t0, root * 2, 0.16 * e, spb * 0.8, 'square', 600);   // stride pulse
          if (s % 4 === 0) this.stab(t0, [arpNotes[(step >> 2) % 8]], 0.10 * e, spb * 2, 'triangle');
        } else if (style === 'funk'){
          if (s === 0 || s === 7 || s === 10) this.kick(t0, 0.65 * e);
          if (s === 4 || s === 12) this.snare(t0, 0.28 * e);
          this.hat(t0, (s % 2 ? 0.16 : 0.09) * e);
          const funkLine = [1,0,1,0, 1.5,0,1,0, 1,0,1.189,0, 1.498,0,1.189,0];
          if (funkLine[s]) this.bassNote(t0, root * 2 * funkLine[s], 0.30 * e, spb * 0.85, 'triangle', 1100);
          if (s === 6 || s === 14) this.stab(t0, chord, 0.10 * e, spb * 0.7, 'triangle');
        } else if (style === 'hiit'){
          if (s % 2 === 0) this.kick(t0, 0.9 * e);
          if (s === 14) this.kick(t0 + spb / 2, 0.7 * e);
          if (s === 4 || s === 12) this.clap(t0, 0.34 * e);
          this.hat(t0 + spb / 2, 0.14 * e);
          if (s % 4 === 2) this.bassNote(t0, root, 0.34 * e, spb * 1.7, 'sawtooth', 500);
        } else if (style === 'house'){
          if (quarter) this.kick(t0, 0.78 * e);
          if (offbeat) this.hat(t0, 0.24 * e);
          if (s === 4 || s === 12) this.clap(t0, 0.22 * e);
          if (s === 0 || s === 3 || s === 6 || s === 10 || s === 12)
            chord.forEach(f => this.pianoNote(f * 2, 0.055 * e, t0 - ctx.currentTime));
          if (s % 2 === 0) this.bassNote(t0, root * 2, 0.15 * e, spb * 0.8, 'sine', 500);
        } else if (style === 'trap'){
          if (s === 0 || s === 10) this.bassNote(t0, root, 0.55 * e, spb * 5, 'sine', 220);  // 808
          if (s === 8) this.snare(t0, 0.32 * e);
          this.hat(t0, 0.11 * e);
          if (s === 14) for (let i = 0; i < 4; i++) this.hat(t0 + i * spb / 4, 0.10 * e);      // hat roll
          if (s === 0) this.stab(t0, chord, 0.07 * e, spb * 7, 'triangle');
        } else if (style === 'dnb'){
          if (s === 0 || s === 10) this.kick(t0, 0.8 * e);
          if (s === 4 || s === 12) this.snare(t0, 0.36 * e);
          this.hat(t0, (s % 2 ? 0.17 : 0.10) * e);
          if (s % 8 === 0) this.bassNote(t0, root, 0.36 * e, spb * 6, 'sawtooth', 420);
        } else if (style === 'boxing'){
          if (s === 0 || s === 3 || s === 6) this.kick(t0, 0.85 * e);          // jab jab cross
          if (s === 10) this.snare(t0, 0.4 * e);                               // hook
          if (s === 12) this.clap(t0, 0.3 * e);
          if (s % 4 === 0) this.hat(t0, 0.12 * e);
          if (s === 0) this.bassNote(t0, root, 0.3 * e, spb * 3, 'sine', 300);
        } else if (style === 'pop'){
          if (quarter) this.kick(t0, 0.68 * e);
          if (s === 4 || s === 12) this.clap(t0, 0.26 * e);
          if (s % 2 === 0) this.hat(t0, 0.10 * e);
          if (s === 0 || s === 8) this.stab(t0, chord.map(f => f * 2), 0.15 * e, spb * 3.4, 'triangle');
          this.stab(t0, [chord[s % 3] * 4], 0.06 * e, spb * 0.9, 'sine');
          if (s % 4 === 0) this.bassNote(t0, root * 2, 0.18 * e, spb * 1.8, 'triangle', 700);
        } else if (style === 'lofi'){
          if (s === 0 || s === 10) this.kick(t0, 0.5 * e + 0.1);
          if (s === 4 || s === 12) this.snare(t0, 0.20);
          if (s % 2 === 0) this.hat(t0, 0.07);
          if (s === 0) chord.forEach(f => this.pianoNote(f, 0.07, t0 - ctx.currentTime));
          if (s === 0) this.bassNote(t0, root * 2, 0.16, spb * 6, 'sine', 400);
        } else { // soft
          if (quarter) this.kick(t0, 0.35);
          if (offbeat) this.hat(t0, 0.05);
        }
        nextTime += spb; step++;
      }
    };
    schedule();
    this.timers.push(setInterval(schedule, 90));
  }
}

/* ---------- State ---------- */
const state = {
  layers: new Map(),       // soundId -> Layer
  volumes: {},             // soundId -> 0..1 (remembered)
  paused: false,
  nowName: '',
  saved: JSON.parse(localStorage.getItem('focera-saved') || '[]'),
  start: null,             // user's chosen start: {type:'sound',id} | {type:'mix',name,mix}
  last: null,              // most recently played mix snapshot {name, mix}
  cat: 'All', query: '', view: 'home',
};
try { state.volumes = JSON.parse(localStorage.getItem('focera-volumes') || '{}'); } catch(e) {}
try { state.start = JSON.parse(localStorage.getItem('focera-start') || 'null'); } catch(e) {}
try { state.last = JSON.parse(localStorage.getItem('focera-last') || 'null'); } catch(e) {}
const volOf = id => state.volumes[id] ?? 0.7;
function persistVolumes(){ localStorage.setItem('focera-volumes', JSON.stringify(state.volumes)); }
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.add('hidden'), 2600);
}
function activeIds(){ return [...state.layers.keys()]; }

function playSound(id, volume){
  unlockAudio();
  if (state.layers.has(id)) { if (volume != null) setLayerVolume(id, volume); return; }
  const v = volume ?? volOf(id);
  state.volumes[id] = v;
  state.layers.set(id, new Layer(byId[id], v));
  state.paused = false;
  try {
    state.last = {name: state.layers.size === 1 ? byId[id].name : 'Your mix',
      mix: [...state.layers.keys()].map(k => [k, volOf(k)])};
    localStorage.setItem('focera-last', JSON.stringify(state.last));
  } catch(e) {}
  if (master && ctx && master.gain.value < 0.5){ master.gain.cancelScheduledValues(ctx.currentTime); master.gain.value = 1; }
  refresh();
}
function stopSound(id){
  const l = state.layers.get(id); if (!l) return;
  l.stop(); state.layers.delete(id); refresh();
}
function toggleSound(id){ state.layers.has(id) ? stopSound(id) : playSound(id); }
function setLayerVolume(id, v){
  state.volumes[id] = v; persistVolumes();
  const l = state.layers.get(id); if (l) l.setVolume(v);
  $$(`[data-vol="${id}"]`).forEach(el => { if (el.type === 'range') el.value = Math.round(v*100); });
  $$(`[data-volpct="${id}"]`).forEach(el => el.textContent = Math.round(v*100) + '%');
}
function playMix(mix, name){
  unlockAudio();
  const wanted = new Set(mix.map(m => m[0]));
  [...state.layers.keys()].forEach(id => { if (!wanted.has(id)) { state.layers.get(id).stop(); state.layers.delete(id); } });
  mix.forEach(([id, v]) => {
    state.volumes[id] = v;
    if (state.layers.has(id)) state.layers.get(id).setVolume(v);
    else state.layers.set(id, new Layer(byId[id], v));
  });
  state.paused = false; state.nowName = name || '';
  try {
    state.last = {name: name || '', mix: mix.filter(([id]) => byId[id]).map(([id, v]) => [id, v])};
    localStorage.setItem('focera-last', JSON.stringify(state.last));
  } catch(e) {}
  persistVolumes(); refresh();
}
function stopAll(){
  if (mediaEl) mediaEl.pause();
  state.layers.forEach(l => l.stop(0.5));
  state.layers.clear(); state.paused = false; state.nowName = '';
  if (master && ctx){ master.gain.cancelScheduledValues(ctx.currentTime); master.gain.value = 1; }
  refresh();
}
function togglePauseAll(){
  if (!state.layers.size) return;
  unlockAudio();
  if (!ctx) return;
  if (state.paused){
    state.paused = false;
    if (ctx.state !== 'running') ctx.resume();
    if (master){ master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.3); }
    if (mediaEl){ const pr = mediaEl.play(); if (pr) pr.catch(() => {}); }
  } else {
    state.paused = true;
    if (master){ master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25); }
    if (mediaEl) mediaEl.pause();
  }
  refresh();
}

/* ---------- Rendering ---------- */
const CAT_GRAD = {Calm:'#cfc9ec',Focus:'#f5d67a',Sleep:'#f6ddd2',Energy:'#f2b880',Nature:'#b3c69c',Music:'#b9cfe0'};
const CAT_BG = {Calm:'var(--purple-soft)', Focus:'var(--blue-soft)', Sleep:'var(--purple-soft)',
  Energy:'var(--amber-soft)', Nature:'var(--green-soft)', Music:'var(--pink-soft)'};
const CAT_COLOR = {Calm:'#a9743f', Focus:'#7a5230', Sleep:'#5d4037', Energy:'#b97f26', Nature:'#7a6c35', Music:'#9a6a30'};

function renderModes(){
  $('#modeGrid').innerHTML = MODES.map(m => `
    <button type="button" class="mode-card" data-mode="${m.id}" style="background:${m.bg}">
      <span class="ic" style="background:${m.grad};color:${m.color}">${icon(m.icon)}</span>
      <span><b>${m.name}</b><span class="sub">${m.sub}</span></span>
      <span class="chev">${icon('chev')}</span>
    </button>`).join('');
  $$('#modeGrid [data-mode]').forEach(b => b.onclick = () => {
    const m = MODES.find(x => x.id === b.dataset.mode);
    playMix(m.mix, m.name);
    showView('player');
  });
}
/* ---------- Your start (personal start sound/mix) ---------- */
function startChoice(){
  const st = state.start;
  if (st && st.type === 'sound' && byId[st.id]){
    const s = byId[st.id];
    return {label: s.name, sub: 'Your start sound', mix: [[st.id, volOf(st.id)]], icon: s.icon, bg: CAT_GRAD[s.cat], picked: true};
  }
  if (st && st.type === 'mix' && Array.isArray(st.mix)){
    const mix = st.mix.filter(([id]) => byId[id]);
    if (mix.length) return {label: st.name || 'Your mix', sub: 'Your start mix · ' + mix.map(([id]) => byId[id].name).join(' + '), mix, icon: 'layers', bg: '#cfc9ec', picked: true};
  }
  if (state.last && Array.isArray(state.last.mix)){
    const mix = state.last.mix.filter(([id]) => byId[id]);
    if (mix.length) return {label: state.last.name || 'Your last mix', sub: 'Last played · ' + mix.map(([id]) => byId[id].name).join(' + '), mix, icon: 'replay', bg: '#b9cfe0', picked: false};
  }
  return null;
}
function setStart(choice){
  state.start = choice;
  try {
    if (choice) localStorage.setItem('focera-start', JSON.stringify(choice));
    else localStorage.removeItem('focera-start');
  } catch(e) {}
  renderStart();
}
function renderStart(){
  const el = $('#startCard'); if (!el) return;
  const c = startChoice();
  if (!c){
    el.innerHTML = `<button type="button" class="start-card invite" id="startPick">
      <span class="ic" style="background:#b9cfe0;color:#211d19">${icon('sparkle')}</span>
      <span class="start-txt"><span class="start-eyebrow">Your start</span><b>Pick your start sound</b><span class="sub">Choose the sound or mix that starts your day</span></span>
      <span class="start-chev">${icon('chev')}</span>
    </button>`;
    el.querySelector('#startPick').onclick = openStartPicker;
    return;
  }
  el.innerHTML = `<div class="start-card" style="background:${c.bg}">
    <span class="ic">${icon(c.icon)}</span>
    <span class="start-txt"><span class="start-eyebrow">Your start</span><b>${escapeHtml(c.label)}</b><span class="sub">${escapeHtml(c.sub)}</span>
    <button type="button" class="start-change" id="startChange">Change</button></span>
    <button type="button" class="start-play" id="startPlay" aria-label="Play ${escapeHtml(c.label)}">${icon('play')}</button>
  </div>`;
  el.querySelector('#startPlay').onclick = () => { playMix(c.mix, c.label); showView('player'); };
  el.querySelector('#startChange').onclick = openStartPicker;
}
function openStartPicker(){
  const old = $('#startSheet'); if (old) old.remove();
  const cur = state.start;
  const isCurSound = id => !!(cur && cur.type === 'sound' && cur.id === id);
  const isCurMix = name => !!(cur && cur.type === 'mix' && cur.name === name);
  const sheet = document.createElement('div');
  sheet.id = 'startSheet'; sheet.className = 'sheet-backdrop';
  sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="Choose your start sound">
    <div class="sheet-title">My start sound</div>
    <p class="muted center small" style="margin:6px 0 10px">The big play button on Home plays this — your choice, every time.</p>
    <div class="start-scroll">
    ${state.saved.length ? `<div class="start-group-title">Your saved mixes</div>` + state.saved.map((m, i) => `
      <button type="button" class="set-row set-btn start-opt" data-start-mix="${i}">
        <span class="set-ic" style="background:#cfc9ec;color:#211d19">${icon('heart')}</span>
        <span class="set-txt"><b>${escapeHtml(m.name)}</b><span>${m.mix.map(x => byId[x[0]]?.name).filter(Boolean).join(' + ')}</span></span>
        ${isCurMix(m.name) ? `<span class="start-cur">${icon('check')}</span>` : ''}
      </button>`).join('') : ''}
    <div class="start-group-title">Sounds</div>
    ${SOUNDS.map(s => `
      <button type="button" class="set-row set-btn start-opt" data-start-sound="${s.id}">
        <span class="set-ic" style="background:${CAT_GRAD[s.cat]};color:#211d19">${icon(s.icon)}</span>
        <span class="set-txt"><b>${s.name}</b><span>${s.cat} · ${s.desc}</span></span>
        ${isCurSound(s.id) ? `<span class="start-cur">${icon('check')}</span>` : ''}
      </button>`).join('')}
    </div>
    ${cur ? '<button type="button" class="sheet-btn danger" id="startClear">Clear my start (use last played)</button>' : ''}
    <button type="button" class="sheet-btn cancel" id="startClose">Done</button>
  </div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.sheet').scrollTop = 0;
  sheet.querySelectorAll('[data-start-sound]').forEach(b => b.onclick = () => {
    setStart({type: 'sound', id: b.dataset.startSound});
    sheet.remove(); toast('Start sound: ' + byId[b.dataset.startSound].name);
  });
  sheet.querySelectorAll('[data-start-mix]').forEach(b => b.onclick = () => {
    const m = state.saved[+b.dataset.startMix];
    setStart({type: 'mix', name: m.name, mix: m.mix.map(([id, v]) => [id, v])});
    sheet.remove(); toast('Start mix: ' + m.name);
  });
  const clear = sheet.querySelector('#startClear');
  if (clear) clear.onclick = () => { setStart(null); sheet.remove(); toast('Start cleared — Home shows your last played'); };
  sheet.querySelector('#startClose').onclick = () => sheet.remove();
  sheet.onclick = e => { if (e.target === sheet) sheet.remove(); };
}
/* ---------- Focera Premium (display-only — payments launch with the iPhone app) ---------- */
function renderPremiumCard(){
  const el = $('#premiumCard'); if (!el) return;
  el.innerHTML = `<button type="button" class="start-card prem-card" id="premCardBtn">
    <span class="ic">${icon('crown')}</span>
    <span class="start-txt"><span class="start-eyebrow">Focera Premium</span><b>Every sound, every mix</b><span class="sub">All 110 sounds, unlimited mixes, both timers</span></span>
    <span class="prem-see">See plans</span>
  </button>`;
  el.querySelector('#premCardBtn').onclick = openPremium;
}
function openPremium(){
  const old = $('#premiumSheet'); if (old) old.remove();
  const sheet = document.createElement('div');
  sheet.id = 'premiumSheet'; sheet.className = 'sheet-backdrop';
  sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="Focera Premium">
    <div class="prem-head">
      <span class="prem-crown">${icon('crown')}</span>
      <div class="sheet-title">Focera Premium</div>
    </div>
    <div class="prem-scroll">
      <h3 class="prem-headline">Everything, unlocked.</h3>
      <p class="prem-sub">Every sound, every mix, no limits. Cancel anytime.</p>
      <div class="prem-free">
        <b>Free, forever</b>
        <p>Calm Down mode and a starter set of sounds — no card, no catch.</p>
      </div>
      <div class="prem-plus">
        <b>Premium adds</b>
        <div class="prem-li">${icon('check')}<span>All 110 sounds</span></div>
        <div class="prem-li">${icon('check')}<span>Unlimited saved mixes</span></div>
        <div class="prem-li">${icon('check')}<span>Share-my-mix links</span></div>
        <div class="prem-li">${icon('check')}<span>Focus timer + sleep timer with fade</span></div>
      </div>
      <div class="prem-plans">
        <div class="prem-plan" style="background:#b9cfe0">
          <div class="prem-plan-top"><b>Monthly</b></div>
          <div class="prem-price">$4.99<span> /mo</span></div>
          <p class="prem-note">Billed monthly. Cancel anytime.</p>
          <button type="button" class="prem-btn" data-prem-soon>Coming soon</button>
        </div>
        <div class="prem-plan best" style="background:#cfc9ec">
          <span class="prem-tag">Best value</span>
          <div class="prem-plan-top"><b>Yearly</b></div>
          <div class="prem-price">$29.99<span> /yr</span></div>
          <p class="prem-note">~$2.50 a month, billed once a year.</p>
          <button type="button" class="prem-btn" data-prem-soon>Coming soon</button>
        </div>
        <div class="prem-plan" style="background:#f5d67a">
          <div class="prem-plan-top"><b>Lifetime</b></div>
          <div class="prem-price">$79.99</div>
          <p class="prem-note">One payment, yours forever.</p>
          <button type="button" class="prem-btn" data-prem-soon>Coming soon</button>
        </div>
      </div>
      <p class="prem-foot">No streaks. No scores. Just sound.</p>
      <p class="muted center small" style="margin:4px 0 2px">Prices in USD. Premium launches with the iPhone app.</p>
    </div>
    <button type="button" class="sheet-btn cancel" id="premClose">Done</button>
  </div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.sheet').scrollTop = 0;
  sheet.querySelectorAll('[data-prem-soon]').forEach(b => b.onclick = () =>
    toast('Premium launches with the iPhone app — coming soon'));
  sheet.querySelector('#premClose').onclick = () => sheet.remove();
  sheet.onclick = e => { if (e.target === sheet) sheet.remove(); };
}
function soundRow(s){
  const on = state.layers.has(s.id);
  return `<div class="row sound-row ${on ? 'active' : ''}" data-row="${s.id}" role="button" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${s.name}">
    <span class="ic" style="background:${CAT_GRAD[s.cat]};color:#211d19">${icon(s.icon)}</span>
    <span><b>${s.name}</b><span class="desc">${s.desc}</span></span>
    <span class="spacer"></span>
    <button type="button" class="flip-toggle ${on ? 'on' : ''}" data-flip="${s.id}" aria-label="${on ? 'Remove ' + s.name : 'Add ' + s.name}" title="${on ? 'Remove' : 'Add'}">${icon(on ? 'close' : 'check')}</button>
  </div>`;
}
function renderSounds(){
  $('#catChips').innerHTML = CATS.map(c =>
    `<button class="chip ${state.cat === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  $$('#catChips [data-cat]').forEach(b => b.onclick = () => { state.cat = b.dataset.cat; renderSounds(); });
  const list = SOUNDS.filter(s =>
    (state.cat === 'All' || s.cat === state.cat) &&
    (s.name + ' ' + s.cat + ' ' + s.desc).toLowerCase().includes(state.query));
  $('#soundList').innerHTML = list.length ? list.map(soundRow).join('')
    : '<div class="empty">No sounds match. Try “rain” or “workout”.</div>';
  $$('#soundList [data-row]').forEach(r => r.onclick = () => toggleSound(r.dataset.row));
  $$('#soundList [data-flip]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleSound(b.dataset.flip); });
}
function bindSoundRows(root){
  root.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => toggleSound(b.dataset.toggle));
  root.querySelectorAll('[data-vol]').forEach(r => r.oninput = () => setLayerVolume(r.dataset.vol, r.value/100));
}
function mixRow([id, v], savedIdx){
  const s = byId[id]; if (!s) return '';
  return `<div class="row sound-row active mix-row">
    <span class="ic" style="background:${CAT_GRAD[s.cat]};color:#211d19">${icon(s.icon)}</span>
    <span><b>${s.name}</b><span class="desc">${s.cat}</span></span>
    <span class="spacer"></span>
    <button type="button" class="row-play" data-toggle="${id}" aria-label="Stop ${s.name}">${icon('pause')}</button>
    <span class="vol-row">
      <input type="range" min="0" max="100" value="${Math.round(v*100)}" data-vol="${id}" aria-label="${s.name} volume">
      <span class="vol-pct" data-volpct="${id}">${Math.round(v*100)}%</span>
    </span>
  </div>`;
}
function renderMixes(){
  const ids = activeIds();
  $('#currentMix').innerHTML = ids.length
    ? ids.map(id => mixRow([id, volOf(id)])).join('')
    : '<div class="empty">Nothing playing yet. Tap a mode on Home, or add sounds from the Sounds tab — they all layer together.</div>';
  bindSoundRows($('#currentMix'));
  $('#savedMixes').innerHTML = state.saved.length ? state.saved.map((m, i) => `
    <div class="row">
      <span class="ic" style="background:var(--purple-soft);color:#8a5a2b">${icon('heart')}</span>
      <span><b>${escapeHtml(m.name)}</b><span class="desc">${m.mix.map(x => byId[x[0]]?.name).filter(Boolean).join(' + ')}</span></span>
      <span class="spacer"></span>
      <button type="button" class="row-play" data-saved="${i}" aria-label="Play ${escapeHtml(m.name)}">${icon('play')}</button>
      <button type="button" class="del-btn" data-del="${i}" aria-label="Delete ${escapeHtml(m.name)}">${icon('trash')}</button>
    </div>`).join('')
    : '<div class="empty">No saved mixes yet. Build one above and save it — it stays on this device.</div>';
  $$('#savedMixes [data-saved]').forEach(b => b.onclick = () => {
    const m = state.saved[+b.dataset.saved]; playMix(m.mix, m.name); showView('player');
  });
  $$('#savedMixes [data-del]').forEach(b => b.onclick = () => {
    state.saved.splice(+b.dataset.del, 1);
    localStorage.setItem('focera-saved', JSON.stringify(state.saved));
    renderMixes(); toast('Mix deleted');
  });
  $('#presetMixes').innerHTML = PRESETS.map((m, i) => `
    <div class="row">
      <span class="ic" style="background:var(--amber-soft);color:#8a5a2b">${icon('sparkle')}</span>
      <span><b>${m.name}</b><span class="desc">${m.desc}</span></span>
      <span class="spacer"></span>
      <button class="row-play off" data-preset="${i}" aria-label="Play ${m.name}">${icon('play')}</button>
    </div>`).join('');
  $$('#presetMixes [data-preset]').forEach(b => b.onclick = () => {
    const m = PRESETS[+b.dataset.preset]; playMix(m.mix, m.name); showView('player');
  });
  const cont = [...state.saved.slice(0,2).map(m => ({name:m.name, mix:m.mix})),
                {name:'Study Flow', mix:PRESETS[0].mix}];
  $('#continueList').innerHTML = cont.map((m, i) => `
    <div class="row">
      <span class="ic" style="background:var(--purple-soft);color:#8a5a2b">${icon('music')}</span>
      <span><b>${escapeHtml(m.name)}</b><span class="desc">${m.mix.map(x => byId[x[0]]?.name).filter(Boolean).join(' + ')}</span></span>
      <span class="spacer"></span>
      <button type="button" class="row-play" data-cont="${i}" aria-label="Play ${escapeHtml(m.name)}">${icon('play')}</button>
    </div>`).join('');
  $$('#continueList [data-cont]').forEach(b => b.onclick = () => {
    const m = cont[+b.dataset.cont]; playMix(m.mix, m.name); showView('player');
  });
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function refresh(){
  renderSounds(); renderMixes(); renderStart(); renderPremiumCard();
  const ids = activeIds(), playing = ids.length && !state.paused;
  const showMini = !!ids.length && state.view !== 'player';
  $('#miniPlayer').classList.toggle('hidden', !showMini);
  document.body.classList.toggle('has-mini', showMini);
  if (ids.length){
    const names = ids.map(id => byId[id].name).join(' + ');
    $('#nowTitle').textContent = state.nowName || 'Your mix';
    $('#nowSub').textContent = names;
    $('#miniTitle').textContent = state.nowName || 'Your mix';
    $('#miniSub').textContent = names;
  }
  $('#nowPlayPause').innerHTML = icon(playing ? 'pause' : 'play');
  $('#miniPlayPause').innerHTML = icon(playing ? 'pause' : 'play');
  $('#miniStop').innerHTML = icon('stop');
  if ('mediaSession' in navigator && ids.length){
    navigator.mediaSession.metadata = new MediaMetadata({
      title: state.nowName || 'Focera mix',
      artist: ids.map(id => byId[id].name).join(' + '),
      album: 'Focera',
      artwork: [{src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml'}]
    });
    navigator.mediaSession.setActionHandler('play', () => { if (state.paused) togglePauseAll(); });
    navigator.mediaSession.setActionHandler('pause', () => { if (!state.paused) togglePauseAll(); });
    navigator.mediaSession.setActionHandler('stop', stopAll);
  }
}

function refreshMini(){
  const ids = activeIds();
  const showMini = !!ids.length && state.view !== 'player';
  $('#miniPlayer').classList.toggle('hidden', !showMini);
  document.body.classList.toggle('has-mini', showMini);
}
/* ---------- Star guide tour ---------- */
const TOUR = [
  {view:'home', title:"Hi Hassan, I'm your guide", text:"I'll show you around Focera. It takes 20 seconds. Tap Next when you're ready."},
  {view:'home', title:'Home — how does your mind feel?', text:'Tap Calm down, Focus, Get Moving, or Sleep. One tap and the sound starts. That is the whole idea.'},
  {view:'sounds', title:'Sounds — layer anything', text:'110 sounds: rain, fire, wind, piano, guitar, trumpet. Tap to add, tap again to remove. They all play together.'},
  {view:'mixes', title:'Mix — make it yours', text:'Adjust each volume here, save your mix with a name, and share it with a friend as a link.'},
  {view:'timer', title:'Timer — one small step', text:'Pick minutes, write your task, press Start. It goes full screen, and confetti when you finish.'},
  {view:'home', title:'Settings live top-right', text:'The gear on Home has dark mode and more. And tap me anytime you need help. You got this.'},
];
function startTour(){
  let i = 0;
  const old = $('#tourSheet'); if (old) old.remove();
  const sheet = document.createElement('div');
  sheet.id = 'tourSheet'; sheet.className = 'tour-backdrop';
  document.body.appendChild(sheet);
  const render = () => {
    const step = TOUR[i];
    showView(step.view);
    sheet.innerHTML = `<div class="tour-card" role="dialog" aria-label="Star guide">
      <div class="tour-head"><img src="icons/icon.svg" alt="" class="tour-star">
        <div class="tour-title">${step.title}</div></div>
      <p class="tour-text">${step.text}</p>
      <div class="tour-dots">${TOUR.map((_, j) => `<span class="${j === i ? 'active' : ''}"></span>`).join('')}</div>
      <button type="button" class="sheet-btn" id="tourNext">${i >= TOUR.length - 1 ? 'Got it' : 'Next'}</button>
      ${i < TOUR.length - 1 ? '<button type="button" class="sheet-btn cancel" id="tourSkip">Skip tour</button>' : ''}
    </div>`;
    sheet.querySelector('#tourNext').onclick = () => {
      if (i >= TOUR.length - 1) { sheet.remove(); showView('home'); toast('Anytime you need me, tap the logo'); return; }
      i++; render();
    };
    const skip = sheet.querySelector('#tourSkip');
    if (skip) skip.onclick = () => sheet.remove();
  };
  render();
}
/* ---------- Settings ---------- */
function openSettings(){
  const old = $('#settingsSheet'); if (old) old.remove();
  const dark = document.body.classList.contains('dark');
  const sheet = document.createElement('div');
  sheet.id = 'settingsSheet'; sheet.className = 'sheet-backdrop';
  sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="Settings">
    <div class="sheet-title">Settings</div>
    <label class="set-row">
      <span class="set-ic" style="background:#f6ddd2;color:#211d19">${icon('moon')}</span>
      <span class="set-txt"><b>Dark mode</b><span>Easy on the eyes at night</span></span>
      <span class="ios-switch"><input type="checkbox" id="setDark" ${dark ? 'checked' : ''}><span class="track"><span class="thumb"></span></span></span>
    </label>
    <button type="button" class="set-row set-btn" id="setPremium">
      <span class="set-ic" style="background:#f5d67a;color:#211d19">${icon('crown')}</span>
      <span class="set-txt"><b>Focera Premium</b><span>Every sound, every mix — see plans</span></span>
      <span class="set-chev">${icon('chev')}</span>
    </button>
    <button type="button" class="set-row set-btn" id="setStart">
      <span class="set-ic" style="background:#b9cfe0;color:#211d19">${icon('play')}</span>
      <span class="set-txt"><b>My start sound</b><span>${startChoice() && state.start ? 'Start: ' + escapeHtml(startChoice().label) : 'Pick what the Home play button starts'}</span></span>
      <span class="set-chev">${icon('chev')}</span>
    </button>
    <button type="button" class="set-row set-btn" id="setReplay">
      <span class="set-ic" style="background:#cfc9ec;color:#211d19">${icon('replay')}</span>
      <span class="set-txt"><b>Replay welcome screens</b><span>See the intro and tour again</span></span>
      <span class="set-chev">${icon('chev')}</span>
    </button>
    <button type="button" class="set-row set-btn" id="setTour">
      <span class="set-ic" style="background:#f5d67a;color:#211d19">${icon('sparkle')}</span>
      <span class="set-txt"><b>Help — show me around</b><span>A 20-second tour of the app</span></span>
      <span class="set-chev">${icon('chev')}</span>
    </button>
    <button type="button" class="set-row set-btn" id="setShare">
      <span class="set-ic" style="background:#b9cfe0;color:#211d19">${icon('share')}</span>
      <span class="set-txt"><b>Share Focera</b><span>Send it to a friend who needs calm</span></span>
      <span class="set-chev">${icon('chev')}</span>
    </button>
    <p class="muted center small" style="margin:16px 0 4px">Focera — music that moves with your mind.<br>110 sounds, made for ADHD brains. No streaks, no scores.</p>
    <button type="button" class="sheet-btn cancel" id="setClose">Done</button>
  </div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.sheet').scrollTop = 0;
  sheet.querySelector('#setPremium').onclick = () => { sheet.remove(); openPremium(); };
  sheet.querySelector('#setStart').onclick = () => { sheet.remove(); openStartPicker(); };
  sheet.querySelector('#setDark').onchange = e => {
    document.body.classList.toggle('dark', e.target.checked);
    localStorage.setItem('focera-theme', e.target.checked ? 'dark' : 'light');
  };
  sheet.querySelector('#setReplay').onclick = () => {
    sheet.remove();
    localStorage.removeItem('focera-onboarded');
    const ob = $('#onboarding'); ob.classList.remove('hidden');
    $('#obPages').scrollTo({left: 0});
  };
  sheet.querySelector('#setTour').onclick = () => { sheet.remove(); startTour(); };
  sheet.querySelector('#setShare').onclick = async () => {
    const url = location.origin + location.pathname;
    try { if (navigator.share) await navigator.share({title:'Focera', text:'Focera — calm down, focus, sleep. Made for ADHD brains.', url});
      else throw 0; }
    catch(e){ if (!e || e.name !== 'AbortError'){ try{ await navigator.clipboard.writeText(url); toast('Focera link copied'); }catch(e2){} } }
  };
  sheet.querySelector('#setClose').onclick = () => sheet.remove();
  sheet.onclick = e => { if (e.target === sheet) sheet.remove(); };
}
/* ---------- Onboarding + share ---------- */
let obPiano = null;
function startObPiano(){
  if (obPiano) return;
  unlockAudio();
  try { obPiano = new Layer(byId['soft-piano'], 0.22); } catch (e) { obPiano = null; }
}
function stopObPiano(){ if (obPiano){ obPiano.stop(0.9); obPiano = null; } }
function initOnboarding(){
  $$('[data-ob-icon]').forEach(el => el.innerHTML = icon(el.dataset.obIcon));
  const ob = $('#onboarding'), pages = $('#obPages'), dots = $$('#obDots span'), next = $('#obNext');
  ob.addEventListener('pointerdown', startObPiano);
  const done = () => { localStorage.setItem('focera-onboarded','1'); ob.classList.add('hidden'); stopObPiano(); };
  $('#obSkip').onclick = done;
  const pageIdx = () => Math.round(pages.scrollLeft / pages.clientWidth);
  pages.onscroll = () => {
    const i = pageIdx();
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
    next.textContent = i >= 2 ? 'Get started' : 'Next';
  };
  next.onclick = () => {
    const i = pageIdx();
    if (i >= 2) return done();
    pages.scrollTo({left: pages.clientWidth * (i + 1), behavior: 'smooth'});
  };
  if (!localStorage.getItem('focera-onboarded')) ob.classList.remove('hidden');
}
function mixLink(){
  const ids = activeIds();
  if (!ids.length) return null;
  const name = encodeURIComponent(state.nowName || 'My Mix');
  const parts = ids.map(id => id + '.' + Math.round(volOf(id) * 100)).join(',');
  return location.origin + location.pathname + '#mix=' + name + ':' + parts;
}
async function shareMix(){
  const url = mixLink();
  if (!url) { toast('Play some sounds first, then share your mix'); return; }
  const text = 'My Focera mix: ' + (state.nowName || 'My Mix');
  try {
    if (navigator.share) { await navigator.share({title: 'Focera', text, url}); return; }
    throw new Error('no share');
  } catch(e) {
    if (e && e.name === 'AbortError') return;
    try { await navigator.clipboard.writeText(url); toast('Mix link copied — send it to a friend'); }
    catch(e2) { toast(url); }
  }
}
function openSharedMix(){
  const m = location.hash.match(/^#mix=([^:]+):(.+)$/);
  if (!m) return;
  const name = decodeURIComponent(m[1]);
  const mix = m[2].split(',').map(part => {
    const [id, v] = part.split('.');
    return byId[id] ? [id, Math.min(1, Math.max(0.05, (+v || 70) / 100))] : null;
  }).filter(Boolean);
  if (!mix.length) return;
  history.replaceState(null, '', location.pathname);
  localStorage.setItem('focera-onboarded','1');
  $('#onboarding').classList.add('hidden');
  const sheet = document.createElement('div');
  sheet.className = 'sheet-backdrop';
  sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="Shared mix">
    <div class="sheet-title">Someone shared a mix with you</div>
    <p class="muted center"><b>${name.replace(/</g,'&lt;')}</b><br>${mix.map(x => byId[x[0]].name).join(' + ')}</p>
    <button type="button" class="sheet-btn" id="sharedPlay">Play this mix</button>
    <button type="button" class="sheet-btn cancel" id="sharedSkip">Not now</button>
  </div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.sheet').scrollTop = 0;
  sheet.querySelector('#sharedPlay').onclick = () => { sheet.remove(); playMix(mix, name); showView('player'); };
  sheet.querySelector('#sharedSkip').onclick = () => sheet.remove();
}
/* ---------- Sleep timer ---------- */
let sleepTimer = null;
function openSleepTimer(){
  const old = $('#sleepSheet'); if (old) old.remove();
  const sheet = document.createElement('div');
  sheet.id = 'sleepSheet'; sheet.className = 'sheet-backdrop';
  sheet.innerHTML = `<div class="sheet" role="dialog" aria-label="Sleep timer">
    <div class="sheet-title">Sleep timer</div>
    <p class="muted center">Sound fades out gently, then stops.</p>
    ${[15,30,45,60].map(m => `<button type="button" class="sheet-btn" data-sleep="${m}">${m} minutes</button>`).join('')}
    ${sleepTimer ? '<button type="button" class="sheet-btn danger" data-sleep="0">Turn off sleep timer</button>' : ''}
    <button type="button" class="sheet-btn cancel" data-sleep="-1">Cancel</button>
  </div>`;
  document.body.appendChild(sheet);
  sheet.querySelector('.sheet').scrollTop = 0;
  sheet.onclick = e => {
    const b = e.target.closest('[data-sleep]');
    if (!b && e.target !== sheet) return;
    sheet.remove();
    if (!b) return;
    const mins = +b.dataset.sleep;
    if (mins < 0) return;
    clearTimeout(sleepTimer); sleepTimer = null;
    if (mins === 0) { toast('Sleep timer off'); return; }
    toast('Sleep timer: ' + mins + ' minutes');
    sleepTimer = setTimeout(() => {
      if (master) master.gain.linearRampToValueAtTime(0, ctx.currentTime + 20);
      setTimeout(() => { stopAll(); if (master) master.gain.value = 1; sleepTimer = null; }, 20500);
    }, mins * 60000);
  };
}
/* ---------- Timer ---------- */
const timer = { total: 25*60, left: 25*60, endAt: null, tick: null, running: false };
function fmt(s){ s = Math.max(0, Math.ceil(s)); return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); }
function renderTimer(){
  $('#timerText').textContent = fmt(timer.left);
  const ft = $('#timerTextFull'); if (ft) ft.textContent = fmt(timer.left);
  const fr = $('#ringFgFull');
  if (fr) fr.style.strokeDashoffset = String(779 * (timer.total ? timer.left/timer.total : 1));
  const fb = $('#timerBtnFull');
  if (fb) fb.textContent = timer.running ? 'Pause' : (timer.left < timer.total && timer.left > 0 ? 'Resume' : 'Start');
  // little star rides around the ring as time passes
  const prog = timer.total ? 1 - timer.left / timer.total : 0;
  [['#ringStar', 124], ['#ringStarFull', 124]].forEach(([sel]) => {
    const el = $(sel); if (!el) return;
    const wrap = el.parentElement, r = wrap.clientWidth * (124/280);
    const a = -Math.PI/2 + prog * Math.PI * 2;
    el.style.transform = `translate(${Math.cos(a)*r}px, ${Math.sin(a)*r}px) rotate(${prog*360}deg)`;
  });
  const taskEl = $('#timerFullTask');
  if (taskEl) taskEl.textContent = $('#taskInput').value.trim() || 'Focus';
  const frac = timer.total ? timer.left / timer.total : 0;
  $('#ringFg').style.strokeDashoffset = String(779 * frac);
  $('#timerBtn').textContent = timer.running ? 'Pause' : (timer.left < timer.total && timer.left > 0 ? 'Resume' : 'Start');
  const task = $('#taskInput').value.trim();
  $('#timerSub').innerHTML = timer.running
    ? (task ? escapeHtml(task) : 'One small step<br>at a time')
    : 'One small step<br>at a time';
}
function chime(){
  unlockAudio();
  [523.25, 659.25, 783.99].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + i*0.35;
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.8);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 2);
  });
}
function confetti(){
  const colors = ['#cfc9ec','#f5d67a','#b3c69c','#f6ddd2','#211d19','#b9cfe0'];
  for (let i = 0; i < 70; i++){
    const c = document.createElement('span'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = (Math.random() * 0.7) + 's';
    c.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3600);
  }
}
function timerDone(){
  timer.running = false; timer.left = 0; clearInterval(timer.tick);
  renderTimer(); chime(); confetti();
  toast('Done. Nice work — that counted.');
  if ($('#fadeToggle').checked && state.layers.size && master){
    master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 6);
    setTimeout(() => { stopAll(); if (master) master.gain.value = 1; }, 6500);
  }
  if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
}
function toggleTimer(){
  if (timer.running){
    timer.left = Math.max(0, (timer.endAt - Date.now())/1000);
    timer.running = false; clearInterval(timer.tick); renderTimer(); return;
  }
  if (timer.left <= 0) timer.left = timer.total;
  timer.endAt = Date.now() + timer.left*1000;
  timer.running = true;
  clearInterval(timer.tick);
  timer.tick = setInterval(() => {
    timer.left = (timer.endAt - Date.now())/1000;
    if (timer.left <= 0){ timerDone(); return; }
    renderTimer();
  }, 250);
  renderTimer();
}
function renderTimerPresets(){
  $('#timerPresets').innerHTML = [5,10,25,45,60].map(m =>
    `<button class="chip ${timer.total === m*60 ? 'active' : ''}" data-min="${m}">${m} min</button>`).join('');
  $$('#timerPresets [data-min]').forEach(b => b.onclick = () => {
    timer.total = timer.left = (+b.dataset.min) * 60;
    timer.running = false; clearInterval(timer.tick);
    renderTimerPresets(); renderTimer();
  });
}

function openTimerFull(){
  $('#timerFull').classList.remove('hidden');
  renderTimer();
  try { const el = $('#timerFull'); if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); } catch(e) {}
}
function closeTimerFull(){
  $('#timerFull').classList.add('hidden');
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch(e) {}
}
/* ---------- Shell / wiring ---------- */
function showView(name){
  state.view = name;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
  window.scrollTo({top: 0});
  refreshMini();
  if (name === 'timer') requestAnimationFrame(renderTimer);
}
function init(){
  const h = new Date().getHours();
  $('#greeting').innerHTML = (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + ',<br>Hassan';
  const tabs = [['home','Home'],['music','Sounds'],['layers','Mix'],['clock','Timer']];
  $$('.tab').forEach((t, i) => { t.innerHTML = icon(tabs[i][0]) + '<span>' + tabs[i][1] + '</span>'; t.onclick = () => showView(t.dataset.view); });
  const dark = localStorage.getItem('focera-theme') === 'dark' ||
    (!localStorage.getItem('focera-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  document.body.classList.toggle('dark', dark);
  const setNightIcon = () => $('#nightBtn').innerHTML = icon(document.body.classList.contains('dark') ? 'sun' : 'moon');
  setNightIcon();
  $('#nightBtn').onclick = () => {
    const dark = document.body.classList.toggle('dark');
    localStorage.setItem('focera-theme', dark ? 'dark' : 'light');
    setNightIcon();
    toast(dark ? 'Night mode on' : 'Night mode off');
  };
  $('#themeBtn').innerHTML = icon('gear');
  $$('.set-gear').forEach(b => { b.innerHTML = icon('gear'); b.onclick = openSettings; });
  $('#themeBtn').setAttribute('aria-label','Settings');
  $('#themeBtn').onclick = openSettings;
  $('#nowAdjust').onclick = () => showView('mixes');
  $('#nowTimer').onclick = openSleepTimer;
  $('#playerBack').innerHTML = icon('back');
  $('#playerBack').onclick = () => showView('home');
  $('#nowSave').innerHTML = icon('heart') + '<span>Save mix</span>';
  $('#nowSave').onclick = () => { showView('mixes'); toast('Name your mix and tap Save'); const i = $('#mixName'); if (i) i.focus(); };
  $('#nowSetStart').innerHTML = icon('sparkle') + '<span>Set as my start</span>';
  $('#nowSetStart').onclick = () => {
    const ids = activeIds();
    if (!ids.length){ toast('Play something first, then set it as your start'); return; }
    if (ids.length === 1) setStart({type: 'sound', id: ids[0]});
    else setStart({type: 'mix', name: state.nowName || 'Your mix', mix: ids.map(id => [id, volOf(id)])});
    toast('Set as your start — find it on Home');
  };
  $('#playerStop').onclick = () => { stopAll(); toast('Stopped'); };
  $('#nowPlayPause').onclick = togglePauseAll;
  $('#miniPlayPause').onclick = togglePauseAll;
  $('#miniStop').onclick = () => { stopAll(); toast('Stopped'); };
  $('#miniPlayer').onclick = e => { if (e.target.closest('button')) return; showView('player'); };
  $('#timerBtn').onclick = () => { const was = timer.running; toggleTimer(); if (!was && timer.running) openTimerFull(); };
  $('#timerExit').innerHTML = icon('close');
  $('#timerExit').onclick = closeTimerFull;
  $('#timerBtnFull').onclick = toggleTimer;
  $('#timerResetFull').onclick = () => { timer.running = false; clearInterval(timer.tick); timer.left = timer.total; renderTimer(); };
  $('#timerReset').onclick = () => {
    timer.running = false; clearInterval(timer.tick); timer.left = timer.total; renderTimer();
  };
  $('#taskInput').oninput = renderTimer;
  $('#taskIc').innerHTML = icon('book');
  document.querySelector('.task-chev').innerHTML = icon('chev');
  $('#search').oninput = e => { state.query = e.target.value.trim().toLowerCase(); renderSounds(); };
  $('#saveMix').onclick = () => {
    const ids = activeIds();
    if (!ids.length){ toast('Add a sound first, then save'); return; }
    const name = $('#mixName').value.trim() || 'My mix';
    state.saved.unshift({name, mix: ids.map(id => [id, volOf(id)])});
    localStorage.setItem('focera-saved', JSON.stringify(state.saved));
    $('#mixName').value = '';
    renderMixes(); toast('Saved "' + name + '"');
  };
  // breathing cue synced to 8s star animation
  setInterval(() => {
    const c = $('#breatheCue'); if (!c) return;
    c.textContent = (Date.now() % 8000) < 4000 ? 'Breathe in…' : '…breathe out';
  }, 500);
  renderModes(); renderTimerPresets(); renderTimer(); refresh();
  initOnboarding(); openSharedMix();
  $('#shareMix').innerHTML = icon('share') + '<span>Share my mix</span>';
  $('#shareMix').onclick = shareMix;
  $('#nowShare').innerHTML = icon('share') + '<span>Share</span>';
  $('#nowShare').onclick = shareMix;
  // Cute star: tap for a bounce, sparkles, and encouragement.
  const cues = ['You got this, Hassan.','One small step at a time.','Breathe in… breathe out.','No pressure. Just begin.','Your brain is doing great.','Tap me again, I dare you.'];
  let cueIdx = 0;
  $$('.cute-star').forEach(star => star.onclick = () => {
    star.classList.remove('pop'); void star.offsetWidth; star.classList.add('pop');
    if (navigator.vibrate) navigator.vibrate(18);
    const wrap = star.parentElement, colors = ['#eec27a','#c99a5e','#a9743f','#d9a05b','#8a5a2b'];
    for (let i = 0; i < 12; i++){
      const s = document.createElement('span'); s.className = 'sparkle';
      const a = (i / 12) * Math.PI * 2, d = 56 + Math.random() * 44;
      s.style.left = '50%'; s.style.top = '16%';
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      wrap.appendChild(s); setTimeout(() => s.remove(), 850);
    }
    const cue = cues[cueIdx++ % cues.length];
    const cueEl = $('#timerCue'); if (cueEl) cueEl.textContent = cue;
    if (!$('#timerFull').classList.contains('hidden')) toast(cue);
  });
  setTimeout(() => { const s = $('#splash'); if (s) s.remove(); }, 2300);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
document.addEventListener('DOMContentLoaded', init);
