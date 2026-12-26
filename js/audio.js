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
let volume = null;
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
    tone.connect(fade).connect(volume);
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
    volume.connect(context.destination);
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
