// topbar.js
// The bar at the top of the house and the accusation.

import { setSound } from "../audio.js";
import { TOTAL_CLUES } from "../data/rooms.js";
import { save, state } from "../state.js";
import { openCaseBook } from "./casebook.js";
import { showScreen } from "./router.js";

const soundLabel = () => (state.sound ? "Music: on" : "Music: off");

export function addTopBar(app, { title, backTo, backLabel }) {
  const bar = document.createElement("header");
  bar.className = "topbar";
  bar.innerHTML = `
    <button class="link" id="back">${backLabel}</button>
    <h1>${title}</h1>
    <div class="topbar-tools">
      <button class="link" id="sound">${soundLabel()}</button>
      <button class="button button-small" id="casebook">Case Book ${state.solved.length}/${TOTAL_CLUES}</button>
    </div>`;
  app.prepend(bar);

  bar.querySelector("#back").addEventListener("click", () => showScreen(backTo));
  bar.querySelector("#casebook").addEventListener("click", openCaseBook);
  bar.querySelector("#sound").addEventListener("click", (event) => {
    state.sound = !state.sound;
    setSound(state.sound);
    save();
    event.target.textContent = soundLabel();
  });
}
