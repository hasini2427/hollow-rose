// audio.js
// A soft music box made with the Web Audio API. No sound files are needed.
// The closer the doll gets, the more out of tune the notes become.

const BEAT = 0.42;   // seconds between notes

// An original waltz. Numbers are MIDI notes (69 = A), and null is a rest.
const MELODY = [
  76, 72, 69, 74, null, 71, 72, 69, 64, 68, null, null,
  69, 72, 76, 77, null, 74, 76, 71, 68, 69, null, null,
];
const BASS = [45, null, null, 50, null, null, 45, null, null, 40, null, null,
              45, null, null, 41, null, null, 40, null, null, 45, null, null];

let context = null;
let volume = null;      // everything goes through here
let music = null;       // the music box alone, so it can go silent before a scare
let timer = null;
let step = 0;
let nextNoteTime = 0;
let danger = 0;        // 0 = the doll is far away, 3 = she is here

const toFrequency = (midi) => 440 * 2 ** ((midi - 69) / 12);

// One "pluck": a pure tone and a quiet higher tone that fade away.
function pluck(midi, time, loudness = 0.16) {
  const detune = (Math.random() * 2 - 1) * danger * 28 - danger * 10;
  [[1, 1], [3, 0.18]].forEach(([multiple, strength]) => {
    const tone = context.createOscillator();
    const fade = context.createGain();
    tone.frequency.value = toFrequency(midi) * multiple;
    tone.detune.value = detune;
    fade.gain.setValueAtTime(0, time);
    fade.gain.linearRampToValueAtTime(loudness * strength, time + 0.01);
    fade.gain.exponentialRampToValueAtTime(0.0001, time + 1.6);
    tone.connect(fade).connect(music);
    tone.start(time);
    tone.stop(time + 1.7);
  });
}

// Runs often and schedules the notes that are due in the next moment.
function schedule() {
  while (nextNoteTime < context.currentTime + 0.3) {
    const note = MELODY[step % MELODY.length];
    const bass = BASS[step % BASS.length];
    if (note) pluck(note, nextNoteTime);
    if (bass) pluck(bass, nextNoteTime, 0.12);
    step += 1;
    nextNoteTime += BEAT * (1 + danger * 0.12);   // the box also winds down
  }
}

// Browsers only allow sound after a click, so call this from a button.
export function setSound(on) {
  if (!on) {
    clearInterval(timer);
    timer = null;
    context?.suspend();
    return;
  }
  if (!context) {
    context = new AudioContext();
    volume = context.createGain();
    volume.gain.value = 0.5;
    // The limiter keeps a scare loud enough to jump at, but never painful.
    const limiter = context.createDynamicsCompressor();
    volume.connect(limiter).connect(context.destination);
    music = context.createGain();
    music.connect(volume);
    startDrone();
  }
  context.resume();
  if (!timer) {
    nextNoteTime = context.currentTime + 0.1;
    timer = setInterval(schedule, 100);
  }
}

export function setDanger(level) {
  danger = level;
}

// A small rising chime for a solved lock.
export function playSolved() {
  if (!timer) return;
  [69, 73, 76, 81].forEach((note, i) => pluck(note, context.currentTime + i * 0.12, 0.2));
}

// ---- scary sounds ----

// A deep hum under the music. Two notes that almost match make it throb.
function startDrone() {
  [41, 41.6, 61.8].forEach((frequency) => {
    const hum = context.createOscillator();
    const loudness = context.createGain();
    hum.type = "triangle";
    hum.frequency.value = frequency;
    loudness.gain.value = 0.11;
    hum.connect(loudness).connect(music);
    hum.start();
  });
}

// The music stops for a moment. Silence is what makes a scare work.
export function hush(seconds) {
  if (!timer) return;
  const now = context.currentTime;
  music.gain.cancelScheduledValues(now);
  music.gain.setTargetAtTime(0, now, 0.05);
  music.gain.setTargetAtTime(1, now + seconds, 0.8);
}

// A burst of hiss, used for breath, knocks and the scream.
function noise({ start, length, pitch, loudness, sharp = 1 }) {
  const size = Math.ceil(context.sampleRate * length);
  const buffer = context.createBuffer(1, size, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < size; i += 1) samples[i] = Math.random() * 2 - 1;

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const fade = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = pitch;
  filter.Q.value = sharp;
  fade.gain.setValueAtTime(loudness, start);
  fade.gain.exponentialRampToValueAtTime(0.0001, start + length);
  source.connect(filter).connect(fade).connect(volume);
  source.start(start);
}

// One tone that slides from one pitch to another.
function slide({ start, length, from, to, loudness, type = "sawtooth" }) {
  const tone = context.createOscillator();
  const fade = context.createGain();
  tone.type = type;
  tone.frequency.setValueAtTime(from, start);
  tone.frequency.exponentialRampToValueAtTime(to, start + length);
  fade.gain.setValueAtTime(loudness, start);
  fade.gain.exponentialRampToValueAtTime(0.0001, start + length);
  tone.connect(fade).connect(volume);
  tone.start(start);
  tone.stop(start + length);
}

export function playScream() {
  if (!timer) return;
  const start = context.currentTime;
  // Notes that clash with each other, like violins scraping.
  [622, 659, 933, 988, 1397].forEach((from) => slide({ start, length: 1.3, from, to: from * 1.25, loudness: 0.16 }));
  slide({ start, length: 1, from: 130, to: 32, loudness: 0.8, type: "sine" });
  noise({ start, length: 0.9, pitch: 2400, loudness: 0.7 });
}

// Three knocks from somewhere in the room.
export function playKnock() {
  if (!timer) return;
  [0, 0.24, 0.62].forEach((wait) => {
    const start = context.currentTime + wait;
    slide({ start, length: 0.14, from: 150, to: 60, loudness: 0.5, type: "sine" });
    noise({ start, length: 0.05, pitch: 500, loudness: 0.4 });
  });
}

// Two heavy heartbeats, for a wrong answer.
export function playHeartbeat() {
  if (!timer) return;
  [0, 0.28, 1, 1.28].forEach((wait) =>
    slide({ start: context.currentTime + wait, length: 0.22, from: 78, to: 38, loudness: 0.9, type: "sine" }));
}

export function playBreath() {
  if (!timer) return;
  noise({ start: context.currentTime, length: 1.6, pitch: 1300, loudness: 0.35, sharp: 3 });
}
