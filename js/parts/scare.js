// scare.js
// The jump scare: silence, darkness, and then her face.

import { dollSVG } from "../art/doll.js";
import { hush, playScream } from "../audio.js";
import { state } from "../state.js";

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

let lastScare = 0;

// True if enough time has passed for another surprise to work.
export const canScare = () => state.scares && Date.now() - lastScare > 15000;

export async function jumpScare() {
  if (!state.scares) return;
  lastScare = Date.now();

  // A <dialog> sits above every other pop-up and stops stray clicks.
  const screen = document.createElement("dialog");
  screen.className = "scare";
  screen.setAttribute("aria-label", "The doll rushes at you");
  screen.innerHTML = dollSVG("scare");
  screen.addEventListener("cancel", (event) => event.preventDefault());
  document.body.append(screen);
  screen.showModal();

  hush(3);
  await wait(500 + Math.random() * 700);   // the pause changes, so it stays a surprise
  screen.classList.add("is-here");
  playScream();
  await wait(1150);

  screen.close();
  screen.remove();
}
