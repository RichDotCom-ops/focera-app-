'use strict';
/* Focera — calm-down button for a loud ADHD brain.
   All 60 sounds are generated live with WebAudio: no audio files, works offline,
   every sound can layer with every other sound. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- SVG icons (no emojis) ---------- */
const ICON_PATHS = {
  wind:'<path d="M3 8h9a3 3 0 1 0-3-3"/><path d="M2 12h13a3 3 0 1 1-3 3"/><path d="M3 16h6a2.5 2.5 0 1 1-2.5 2.5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  pause:'<rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  drop:'<path d="M12 3s6 6.6 6 11a6 6 0 1 1-12 0c0-4.4 6-11 6-11z"/>',
  waves:'<path d="M2 8c2.5-2.6 5-2.6 7.5 0S14.5 10.6 17 8s3.6-2.2 5-.6"/><path d="M2 15c2.5-2.6 5-2.6 7.5 0s5 2.6 7.5 0 3.6-2.2 5-.6"/>',
  flame:'<path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1-4 2 1.2 3.5 3.6 3.5 6.5A6.5 6.5 0 0 1 12 19a6.5 6.5 0 0 1-6.5-6.5C5.5 8 10 6 12 3z"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 8-9 4-.8 8 0 8 0s-.5 5-2 8c-1.6 3.2-4 8-7 8z"/><path d="M4 21c4-6 8-10 12-12"/>',
  bird:'<path d="M4 15c4 0 6-2 7-5l4-3-1 4c2 0 4 1 5 3-2 0-3 .5-4 1.5C14 19 10 21 6 20l-2 2 1-4c-1-.5-1.5-1.5-1-3z"/><circle cx="14" cy="9" r=".8" fill="currentColor"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  heart:'<path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  dumbbell:'<path d="M7 8v8M4 10v4M17 8v8M20 10v4M7 12h10"/>',
  check:'<path d="m5 13 4 4L19 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  expand:'<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/>'
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.music}</svg>`;

/* ---------- 60 generated sounds ----------
   type: noise | rain | crackle | chirp | pad | arp | beat | bowl | drone */
const N = (id,name,cat,ic,type,params,desc) => ({id,name,cat,icon:ic,type,params,desc});
const SOUNDS = [
  // Calm
  N('calm-rain','Stress-Free Rain','Calm','drop','rain',{freq:1400},'Soft rain, nothing else to decide'),
  N('ocean-breath','Ocean Breath','Calm','waves','noise',{kind:'pink',filter:'lowpass',freq:700,lfo:0.09,lfoDepth:0.5},'Slow waves that breathe with you'),
  N('soft-wind','Soft Wind','Calm','wind','noise',{kind:'pink',filter:'bandpass',freq:500,q:0.6,lfo:0.05,lfoDepth:0.4},'Gentle air moving past'),
  N('fireplace','Fireplace','Calm','flame','crackle',{freq:500},'Warm crackles, cozy room'),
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
  N('lofi-chords','Lo-Fi Chords','Focus','music','arp',{notes:[261.63,329.63,392,493.88],step:1.6,wave:'triangle',soft:1},'Slow jazzy chord tones'),
  N('deep-work','Deep Work Drone','Focus','target','drone',{freq:98},'Low steady drone, zero surprises'),
  N('rain-window','Rain on Window','Focus','drop','rain',{freq:900},'Rain from inside a warm room'),
  N('soft-percussion','Soft Percussion','Focus','music','beat',{bpm:72,energy:0.25},'Barely-there pulse to pace you'),
  N('study-arp','Study Arp','Focus','book','arp',{notes:[329.63,392,493.88,587.33],step:0.9,wave:'sine'},'Gentle repeating pattern'),
  N('library-room','Library Room','Focus','book','noise',{kind:'brown',filter:'lowpass',freq:450},'Quiet room tone'),
  // Sleep
  N('sleep-rain','Sleep Rain','Sleep','drop','rain',{freq:800},'Darker rain for night'),
  N('deep-brown','Deep Brown','Sleep','moon','noise',{kind:'brown',filter:'lowpass',freq:260},'Very deep, very quiet'),
  N('night-ocean','Night Ocean','Sleep','waves','noise',{kind:'pink',filter:'lowpass',freq:520,lfo:0.07,lfoDepth:0.55},'Slow night waves'),
  N('moon-pad','Moon Pad','Sleep','moon','pad',{root:110,slow:0.045},'Low sleepy chords'),
  N('dream-drone','Dream Drone','Sleep','star','drone',{freq:82.41},'Sub-soft dream hum'),
  N('soft-thunder','Soft Thunder','Sleep','waves','noise',{kind:'brown',filter:'lowpass',freq:180,lfo:0.04,lfoDepth:0.7},'Far-away rumble'),
  N('sleepy-piano','Sleepy Piano','Sleep','music','arp',{notes:[261.63,329.63,392,329.63],step:2.2,wave:'triangle',soft:1},'Slow single notes'),
  N('cozy-hum','Cozy Hum','Sleep','heart','drone',{freq:65.41},'Warm low hum'),
  N('starlight-pad','Starlight Pad','Sleep','star','pad',{root:220,slow:0.04},'High, airy, far away'),
  N('gentle-fan','Gentle Fan','Sleep','wind','noise',{kind:'white',filter:'bandpass',freq:420,q:0.4},'Bedroom fan, steady'),
  // Energy / workout
  N('workout-128','Workout 128','Energy','dumbbell','beat',{bpm:128,energy:1},'Kick, hats, bass — move'),
  N('run-140','Run 140','Energy','bolt','beat',{bpm:140,energy:1},'Running pace pulse'),
  N('power-walk','Power Walk 115','Energy','bolt','beat',{bpm:115,energy:0.8},'Brisk walking beat'),
  N('hiit-150','HIIT 150','Energy','dumbbell','beat',{bpm:150,energy:1.1},'Maximum drive'),
  N('dance-pulse','Dance Pulse 124','Energy','music','beat',{bpm:124,energy:0.95},'Four-on-the-floor groove'),
  N('gym-bass','Gym Bass','Energy','dumbbell','beat',{bpm:132,energy:1,bassHeavy:1},'Heavy low end for lifting'),
  N('morning-energy','Morning Energy','Energy','sun','arp',{notes:[440,523.25,659.25,783.99],step:0.42,wave:'triangle'},'Bright wake-up pattern'),
  N('sprint-beat','Sprint Beat 160','Energy','bolt','beat',{bpm:160,energy:1.1},'All-out intervals'),
  N('boxing-rhythm','Boxing Rhythm','Energy','dumbbell','beat',{bpm:120,energy:0.9},'Punch-the-beat timing'),
  N('cardio-chords','Cardio Chords','Energy','heart','beat',{bpm:126,energy:0.85,chords:1},'Beat plus bright chords'),
  // Nature
  N('forest-birds','Forest Birds','Nature','bird','chirp',{base:2900,rate:0.5,noise:0.12},'Morning forest'),
  N('morning-birds','Morning Birds','Nature','sun','chirp',{base:3400,rate:0.7,noise:0.08},'Bright dawn chorus'),
  N('river','River','Nature','waves','noise',{kind:'white',filter:'bandpass',freq:1100,q:0.4},'Moving water'),
  N('waterfall','Waterfall','Nature','waves','noise',{kind:'white',filter:'lowpass',freq:2400},'Big soft roar'),
  N('thunderstorm','Thunderstorm','Nature','drop','rain',{freq:1100,thunder:1},'Rain with distant thunder'),
  N('beach-waves','Beach Waves','Nature','waves','noise',{kind:'pink',filter:'lowpass',freq:900,lfo:0.11,lfoDepth:0.5},'Waves on sand'),
  N('mountain-wind','Mountain Wind','Nature','wind','noise',{kind:'pink',filter:'bandpass',freq:650,q:0.8,lfo:0.06,lfoDepth:0.5},'High open air'),
  N('leaves','Leaves','Nature','leaf','noise',{kind:'white',filter:'highpass',freq:2500,lfo:0.13,lfoDepth:0.45},'Wind in trees'),
  N('campfire','Campfire','Nature','flame','crackle',{freq:700},'Outdoor fire, night air'),
  N('rainforest','Rainforest','Nature','leaf','chirp',{base:2100,rate:0.4,noise:0.3},'Rain + distant calls'),
  // Music
  N('soft-piano','Soft Piano','Music','music','arp',{notes:[392,493.88,587.33,739.99],step:1.3,wave:'triangle',soft:1},'Slow piano-like notes'),
  N('dreamy-arp','Dreamy Arp','Music','sparkle','arp',{notes:[523.25,659.25,783.99,1046.5],step:0.7,wave:'sine'},'Floating high pattern'),
  N('chill-chords','Chill Chords','Music','music','pad',{root:196,slow:0.07},'Relaxed chord wash'),
  N('ambient-pluck','Ambient Pluck','Music','music','arp',{notes:[220,277.18,329.63,440],step:1.1,wave:'triangle'},'Guitar-ish plucks'),
  N('music-box','Music Box','Music','star','arp',{notes:[1046.5,1318.5,1568,1318.5],step:0.95,wave:'sine',soft:1},'Tiny bell melody'),
  N('warm-synth','Warm Synth Pad','Music','heart','pad',{root:164.81,slow:0.06},'Analog warmth'),
  N('lofi-beat','Lo-Fi Beat','Music','music','beat',{bpm:82,energy:0.45,chords:1},'Dusty slow groove'),
  N('celestial-pad','Celestial Pad','Music','sparkle','pad',{root:261.63,slow:0.035},'Heavenly slow chords'),
  N('happy-plucks','Happy Plucks','Music','sun','arp',{notes:[523.25,587.33,659.25,783.99],step:0.55,wave:'triangle'},'Light and cheerful'),
  N('night-jazz','Night Jazz','Music','moon','arp',{notes:[233.08,293.66,349.23,440],step:1.8,wave:'triangle',soft:1},'Late-night chord tones'),
];
const byId = Object.fromEntries(SOUNDS.map(s => [s.id, s]));
const CATS = ['All','Calm','Focus','Sleep','Energy','Nature','Music'];

const MODES = [
  {id:'calm', name:'Calm down', sub:'Slow your mind', icon:'wind', bg:'var(--purple-soft)', color:'#6d5df6',
   mix:[['calm-rain',0.7],['calm-pad',0.45]]},
  {id:'focus', name:'Focus', sub:'One thing at a time', icon:'target', bg:'var(--blue-soft)', color:'#3b82c4',
   mix:[['brown-noise',0.75],['focus-pad',0.4]]},
  {id:'moving', name:'Get Moving', sub:'Energy to move your body', icon:'bolt', bg:'var(--amber-soft)', color:'#d97706',
   mix:[['workout-128',0.9]]},
  {id:'sleep', name:'Sleep', sub:'Wind down gently', icon:'moon', bg:'var(--purple-soft)', color:'#6d5df6',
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
let ctx = null, master = null, noiseBuffers = {};
let mediaEl = null;
function ensureCtx(){
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e) {}
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 6;
  master = ctx.createGain(); master.gain.value = 1;
  master.connect(comp); comp.connect(ctx.destination);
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
    if (type === 'noise' || type === 'rain' || type === 'crackle'){
      const kind = type === 'rain' ? 'white' : (p.kind || 'pink');
      const src = this.noiseSource(kind);
      const f = this.filter(p.filter || 'lowpass', p.freq || 900, p.q || 0.7);
      const g = ctx.createGain(); g.gain.value = type === 'crackle' ? 0.35 : 1;
      src.connect(f); f.connect(g); g.connect(this.gain); src.start();
      if (p.lfo) this.lfo(p.lfo, (p.lfoDepth||0.4) * 0.6, g.gain, 1), g.gain.value = 1 - (p.lfoDepth||0.4)*0.3;
      if (type === 'rain') this.droplets(p.thunder);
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
      }
      const chirp = () => { if (this.stopped) return;
        const o = ctx.createOscillator(), g = ctx.createGain();
        const t0 = ctx.currentTime, f0 = p.base * (0.85 + Math.random()*0.4);
        o.type = 'sine';
        o.frequency.setValueAtTime(f0, t0);
        o.frequency.exponentialRampToValueAtTime(f0 * (1.2 + Math.random()*0.3), t0 + 0.12);
        o.frequency.exponentialRampToValueAtTime(f0 * 0.95, t0 + 0.24);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.07, t0 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
        o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + 0.35);
        this.timers.push(setTimeout(chirp, 600 + Math.random() * 2600 / (p.rate || 0.4)));
      };
      chirp();
    }
    if (type === 'beat') this.beat(p);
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
  beat(p){
    const spb = 60 / p.bpm / 2; // 8th notes
    const energy = p.energy || 1;
    const bassNotes = [55, 55, 65.41, 49];
    const arpNotes = [440, 523.25, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25];
    let step = 0, nextTime = ctx.currentTime + 0.06;
    const schedule = () => { if (this.stopped) return;
      if (nextTime < ctx.currentTime - 0.3) nextTime = ctx.currentTime + 0.06;
      while (nextTime < ctx.currentTime + 0.25){
        const t0 = nextTime;
        if (step % 2 === 0) this.kick(t0, 0.75 * energy);
        this.hat(t0 + spb/2, (step % 2 ? 0.16 : 0.10) * energy);
        if (step % 2 === 0){
          const bf = bassNotes[Math.floor(step/8) % 4] * (p.bassHeavy ? 0.75 : 1);
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = bf;
          g.gain.setValueAtTime(0.34 * energy, t0);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + spb*1.8);
          o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + spb*2);
        }
        if (energy > 0.4){
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle'; o.frequency.value = arpNotes[step % 8];
          g.gain.setValueAtTime(0.07 * energy, t0);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + spb*0.95);
          o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + spb);
        }
        if (p.chords && step % 16 === 0){
          [261.63, 329.63, 392].forEach(f => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle'; o.frequency.value = f;
            g.gain.setValueAtTime(0.05, t0);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + spb*14);
            o.connect(g); g.connect(this.gain); o.start(t0); o.stop(t0 + spb*15);
          });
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
  cat: 'All', query: '', view: 'home',
};
try { state.volumes = JSON.parse(localStorage.getItem('focera-volumes') || '{}'); } catch(e) {}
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
  persistVolumes(); refresh();
}
function stopAll(){
  if (mediaEl) mediaEl.pause();
  state.layers.forEach(l => l.stop(0.5));
  state.layers.clear(); state.paused = false; state.nowName = '';
  refresh();
}
function togglePauseAll(){
  if (!ctx || !state.layers.size) return;
  if (state.paused){ ctx.resume(); state.paused = false; }
  else { ctx.suspend(); state.paused = true; }
  refresh();
}

/* ---------- Rendering ---------- */
const CAT_BG = {Calm:'var(--purple-soft)', Focus:'var(--blue-soft)', Sleep:'var(--purple-soft)',
  Energy:'var(--amber-soft)', Nature:'var(--green-soft)', Music:'var(--pink-soft)'};
const CAT_COLOR = {Calm:'#6d5df6', Focus:'#3b82c4', Sleep:'#6d5df6', Energy:'#d97706', Nature:'#16a34a', Music:'#c65d9e'};

function renderModes(){
  $('#modeGrid').innerHTML = MODES.map(m => `
    <button type="button" class="mode-card" data-mode="${m.id}" style="background:${m.bg}">
      <span class="ic" style="color:${m.color}">${icon(m.icon)}</span>
      <span><b>${m.name}</b><span class="sub">${m.sub}</span></span>
      <span class="chev">${icon('chev')}</span>
    </button>`).join('');
  $$('#modeGrid [data-mode]').forEach(b => b.onclick = () => {
    const m = MODES.find(x => x.id === b.dataset.mode);
    playMix(m.mix, m.name);
    showView('player');
  });
}
function soundRow(s){
  const on = state.layers.has(s.id);
  return `<div class="row sound-row ${on ? 'active' : ''}" data-row="${s.id}" role="button" aria-pressed="${on}" aria-label="${on ? 'Remove' : 'Add'} ${s.name}">
    <span class="ic" style="background:${CAT_BG[s.cat]};color:${CAT_COLOR[s.cat]}">${icon(s.icon)}</span>
    <span><b>${s.name}</b><span class="desc">${s.desc}</span></span>
    <span class="spacer"></span>
    <span class="check">${icon(on ? 'check' : 'plus')}</span>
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
}
function bindSoundRows(root){
  root.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => toggleSound(b.dataset.toggle));
  root.querySelectorAll('[data-vol]').forEach(r => r.oninput = () => setLayerVolume(r.dataset.vol, r.value/100));
}
function mixRow([id, v], savedIdx){
  const s = byId[id]; if (!s) return '';
  return `<div class="row sound-row active mix-row">
    <span class="ic" style="background:${CAT_BG[s.cat]};color:${CAT_COLOR[s.cat]}">${icon(s.icon)}</span>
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
      <span class="ic" style="background:var(--purple-soft);color:#6d5df6">${icon('heart')}</span>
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
      <span class="ic" style="background:var(--blue-soft);color:#3b82c4">${icon('sparkle')}</span>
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
      <span class="ic" style="background:var(--purple-soft);color:#6d5df6">${icon('music')}</span>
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
  renderSounds(); renderMixes();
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
/* ---------- Timer ---------- */
const timer = { total: 25*60, left: 25*60, endAt: null, tick: null, running: false };
function fmt(s){ s = Math.max(0, Math.ceil(s)); return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); }
function renderTimer(){
  $('#timerText').textContent = fmt(timer.left);
  const ft = $('#timerTextFull'); if (ft) ft.textContent = fmt(timer.left);
  const fr = $('#ringFgFull');
  if (fr) fr.style.strokeDashoffset = String(779 * (1 - (timer.total ? timer.left/timer.total : 0)));
  const fb = $('#timerBtnFull');
  if (fb) fb.textContent = timer.running ? 'Pause' : (timer.left < timer.total && timer.left > 0 ? 'Resume' : 'Start');
  const taskEl = $('#timerFullTask');
  if (taskEl) taskEl.textContent = $('#taskInput').value.trim() || 'Focus';
  const frac = timer.total ? timer.left / timer.total : 0;
  $('#ringFg').style.strokeDashoffset = String(779 * (1 - frac));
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
function timerDone(){
  timer.running = false; timer.left = 0; clearInterval(timer.tick);
  renderTimer(); chime();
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
}
function init(){
  const h = new Date().getHours();
  $('#greeting').innerHTML = (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + ',<br>Hassan';
  const tabs = [['home','Home'],['music','Sounds'],['layers','Mix'],['clock','Timer']];
  $$('.tab').forEach((t, i) => { t.innerHTML = icon(tabs[i][0]) + '<span>' + tabs[i][1] + '</span>'; t.onclick = () => showView(t.dataset.view); });
  const dark = localStorage.getItem('focera-theme') === 'dark' ||
    (!localStorage.getItem('focera-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
  document.body.classList.toggle('dark', dark);
  const setThemeIcon = () => $('#themeBtn').innerHTML = icon(document.body.classList.contains('dark') ? 'sun' : 'moon');
  setThemeIcon();
  $('#themeBtn').onclick = () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('focera-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    setThemeIcon();
  };
  $('#search').oninput = e => { state.query = e.target.value.trim().toLowerCase(); renderSounds(); };
  $('#saveMix').onclick = () => {
    const ids = activeIds();
    if (!ids.length){ toast('Play some sounds first, then save your mix'); return; }
    const name = $('#mixName').value.trim() || ('My Mix ' + (state.saved.length + 1));
    state.saved.unshift({name, mix: ids.map(id => [id, volOf(id)])});
    localStorage.setItem('focera-saved', JSON.stringify(state.saved));
    $('#mixName').value = '';
    renderMixes(); toast('Saved “' + name + '”');
  };
  $('#nowPlayPause').onclick = togglePauseAll;
  $('#miniPlayPause').onclick = togglePauseAll;
  $('#miniStop').onclick = stopAll;
  $('#playerBack').innerHTML = icon('back');
  $('#playerBack').onclick = () => showView('home');
  $('#playerStop').onclick = () => { stopAll(); showView('home'); };
  $('#nowSave').innerHTML = icon('heart') + '<span>Save</span>';
  $('#nowSave').onclick = () => {
    const ids = activeIds(); if (!ids.length) return;
    const name = state.nowName || 'My Mix';
    if (state.saved.some(m => m.name === name)) { toast('Already in your saved mixes'); return; }
    state.saved.unshift({name, mix: ids.map(id => [id, volOf(id)])});
    localStorage.setItem('focera-saved', JSON.stringify(state.saved));
    renderMixes(); toast('Saved “' + name + '”');
  };
  $('#nowAdjust').onclick = () => showView('mixes');
  $('#nowTimer').onclick = () => showView('timer');
  $('#timerBtn').onclick = () => { const was = timer.running; toggleTimer(); if (!was && timer.running) openTimerFull(); };
  $('#timerExit').innerHTML = icon('close');
  $('#timerExit').onclick = closeTimerFull;
  $('#timerBtnFull').onclick = toggleTimer;
  $('#timerResetFull').onclick = () => { timer.running = false; clearInterval(timer.tick); timer.left = timer.total; renderTimer(); };
  $('#timerReset').onclick = () => {
    timer.running = false; clearInterval(timer.tick); timer.left = timer.total; renderTimer();
  };
  $('#taskInput').oninput = renderTimer;
  // breathing cue synced to 8s star animation
  setInterval(() => {
    const c = $('#breatheCue'); if (!c) return;
    c.textContent = (Date.now() % 8000) < 4000 ? 'Breathe in…' : '…breathe out';
  }, 500);
  renderModes(); renderTimerPresets(); renderTimer(); refresh();
  // Cute star: tap for a bounce, sparkles, and encouragement.
  const cues = ['You got this, Hassan.','One small step at a time.','Breathe in… breathe out.','No pressure. Just begin.','Your brain is doing great.','Tap me again, I dare you.'];
  let cueIdx = 0;
  $$('.cute-star').forEach(star => star.onclick = () => {
    star.classList.remove('pop'); void star.offsetWidth; star.classList.add('pop');
    if (navigator.vibrate) navigator.vibrate(18);
    const wrap = star.parentElement, colors = ['#7dd3fc','#8b7cf6','#e879f9','#fbbf24','#34d399'];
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
