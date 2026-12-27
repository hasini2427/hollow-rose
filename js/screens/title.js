// title.js
// The title screen, the sound choice and Odette's letter.

import { dollSVG } from "../art/doll.js";
import { art } from "../art/objects.js";
import { setSound } from "../audio.js";
import { LETTER, LETTER_SIGNATURE } from "../data/story.js";
import { LEVELS } from "../data/levels.js";
import { openDialog } from "../parts/dialog.js";
import { isDone } from "../progress.js";
import { restart, save, state } from "../state.js";
import { showScreen } from "./router.js";

const scareLabel = () => (state.scares ? "Jump scares: on" : "Jump scares: off");

export function titleScreen(app) {
  let progress = "";
  if (state.finished) progress = '<p class="title-progress">Case closed. She is still watching.</p>';
  else if (state.started) progress = `<p class="title-progress">Your case is open: ${LEVELS.filter(isDone).length} of ${LEVELS.length} levels finished.</p>`;

  app.innerHTML = `
    <div class="title-doll">${dollSVG()}</div>
    <div class="title-candle title-candle-left">${art("candle")}</div>
    <div class="title-candle title-candle-right">${art("candle")}</div>
    <div class="title-text">
      <h1>Hollow Rose</h1>
      <p class="title-lead">A girl vanished in 1987. Learn code and trading, one level at a time, and bring her house back to life.</p>
      ${progress}
      <div class="title-buttons">
        <button class="button" data-sound="on">${state.started ? "Continue" : "Enter"} with music</button>
        <button class="button button-quiet" data-sound="off">${state.started ? "Continue" : "Enter"} in silence</button>
      </div>
      <p class="small title-warning">This game has jump scares and sudden loud sounds.
        <button class="link" id="scares" aria-pressed="${state.scares}">${scareLabel()}</button></p>
      ${state.started ? '<button class="link" id="restart">Start the story again</button>' : ""}
    </div>`;

  app.querySelectorAll("[data-sound]").forEach((button) => {
    button.addEventListener("click", () => {
      state.sound = button.dataset.sound === "on";
      setSound(state.sound);
      save();
      if (state.started) showScreen("sections");
      else showLetter();
    });
  });

  app.querySelector("#scares").addEventListener("click", (event) => {
    state.scares = !state.scares;
    save();
    event.target.textContent = scareLabel();
    event.target.setAttribute("aria-pressed", state.scares);
  });

  app.querySelector("#restart")?.addEventListener("click", () => askRestart());
}

function showLetter() {
  const dialog = openDialog({
    label: "A letter from Odette",
    className: "letter",
    html: `
      <p class="small">Postmarked yesterday</p>
      ${LETTER.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      <p class="signature">${LETTER_SIGNATURE}</p>
      <button class="button" id="go">Go to the house</button>`,
  });
  dialog.querySelector("#go").addEventListener("click", () => {
    state.started = true;
    save();
    dialog.close();
    showScreen("sections");
  });
}

export function askRestart() {
  const dialog = openDialog({
    label: "Start again",
    className: "letter",
    html: `
      <h2>Start again?</h2>
      <p>This erases every level, star and clue, and all the code you have written.</p>
      <div class="row">
        <button class="button" data-close>Keep my case</button>
        <button class="button button-danger" id="erase">Erase and restart</button>
      </div>`,
  });
  dialog.querySelector("#erase").addEventListener("click", () => {
    restart();
    dialog.close();
    showScreen("title");
  });
}
