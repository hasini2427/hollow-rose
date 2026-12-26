// riddle.js
// When the candle goes out, the doll's face fills the screen and she asks
// what a piece of code prints. The right answer relights the candle.

import { dollSVG } from "../art/doll.js";
import { setDanger } from "../audio.js";
import { RIDDLES } from "../data/riddles.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";

let lastRiddle = null;

// Picks a random riddle, but never the same one twice in a row.
function pickRiddle(language) {
  // The CSS puzzles share the HTML riddles.
  const choices = (RIDDLES[language] ?? RIDDLES.html).filter((riddle) => riddle !== lastRiddle);
  lastRiddle = choices[Math.floor(Math.random() * choices.length)];
  return lastRiddle;
}

export function askRiddle(language, { onRelit, onLeave }) {
  let relit = false;
  setDanger(3);

  const dialog = openDialog({
    label: "The doll asks a riddle",
    className: "riddle",
    html: `<div class="riddle-face">${dollSVG("face")}</div><div class="riddle-card"></div>`,
    // Escape or "Step back" closes the puzzle too. The candle stays out.
    onClose: () => (relit ? onRelit() : onLeave()),
  });
  const question = RIDDLES[language] && language !== "html" ? "What does this code print?" : "What does this code show on the page?";
  const card = dialog.querySelector(".riddle-card");

  function ask(message) {
    const riddle = pickRiddle(language);
    card.innerHTML = `
      <p role="status">${message}</p>
      <h2>${question}</h2>
      <pre class="code">${escapeHTML(riddle.code)}</pre>
      <div class="row">${riddle.options.map((option, i) =>
        `<button class="button riddle-option" data-option="${i}">${escapeHTML(option)}</button>`).join("")}</div>
      <button class="link" data-close>Step back from the lock</button>`;

    card.querySelectorAll("[data-option]").forEach((button) => {
      button.addEventListener("click", () => {
        if (Number(button.dataset.option) === riddle.answer) {
          relit = true;
          dialog.close();
        } else {
          ask(`No. ${escapeHTML(riddle.why)} Try another.`);
        }
      });
    });
    card.querySelector("[data-option]").focus();
  }

  ask("Your candle is out. She has a question for you.");
}
