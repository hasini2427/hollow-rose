// win.js
// The screen after a new level is finished: one star, and what was learned.
// After a code level, something also happens in the house.

import { art } from "../art/objects.js";
import { playSolved } from "../audio.js";
import { BEATS } from "../data/story.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";
import { jumpScare } from "../parts/scare.js";
import { state } from "../state.js";

export async function showWin(level) {
  const beat = level.puzzle ? BEATS[state.solved.length - 1] : undefined;
  if (beat?.scare) await jumpScare();
  playSolved();

  openDialog({
    label: `Level ${level.number} complete`,
    className: "win",
    html: `
      <div class="win-star">${art("star")}</div>
      <h2>Level ${level.number} complete</h2>
      <p>${level.lesson ? escapeHTML(level.lesson.learned) : `You found a clue: ${level.puzzle.clue.title}.`}</p>
      ${beat ? `<p class="win-beat">${beat.text}</p>` : ""}
      <button class="button button-big" data-close>Use my star</button>`,
    onClose: () => document.querySelector("#next")?.focus({ preventScroll: true }),
  }).querySelector(".button").focus();
}
