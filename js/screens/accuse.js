// accuse.js
// Name a suspect, then choose the clue that proves it.

import { portraitSVG } from "../art/portraits.js";
import { PUZZLES } from "../data/puzzles.js";
import { ALIBIS, CULPRIT, PROOF, SUSPECTS } from "../data/story.js";
import { openDialog } from "../parts/dialog.js";
import { state } from "../state.js";
import { showScreen } from "./router.js";
import { addTopBar } from "./topbar.js";

export function accuseScreen(app) {
  // Radio buttons give us keyboard control and "only one choice" for free.
  app.innerHTML = `
    <form class="accuse">
      <fieldset>
        <legend>Who locked Odette away?</legend>
        <div class="accuse-suspects">
          ${SUSPECTS.map((person) => `
            <label><input type="radio" name="suspect" value="${person.id}" required>
              <span class="accuse-face">${portraitSVG(person.id)}</span>${person.name}</label>`).join("")}
        </div>
      </fieldset>
      <fieldset>
        <legend>Which clue proves it?</legend>
        <div class="accuse-clues">
          ${state.solved.map((id) => `
            <label><input type="radio" name="clue" value="${id}" required>
              <span><strong>${PUZZLES[id].clue.title}</strong><br>${PUZZLES[id].clue.text}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="button">Accuse</button>
    </form>`;

  addTopBar(app, { title: "The Accusation", backTo: "house", backLabel: "Back" });

  app.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = new FormData(event.target);
    judge(answers.get("suspect"), answers.get("clue"));
  });
}

function judge(suspectId, clueId) {
  const suspect = SUSPECTS.find((person) => person.id === suspectId);

  if (suspectId !== CULPRIT) {
    const alibi = ALIBIS[suspectId];
    explain(`It was not ${suspect.name}`, alibi.text, `Look again at: ${PUZZLES[alibi.clue].clue.title}.`);
  } else if (!PROOF.includes(clueId)) {
    explain("That is not proof", `${suspect.name} goes pale, but says nothing. “${PUZZLES[clueId].clue.title}” does not point at her and nobody else.`,
      "Look for a clue that shows her face or holds her voice.");
  } else {
    showScreen("ending");
  }
}

function explain(title, text, advice) {
  openDialog({
    label: title,
    className: "letter",
    html: `<h2>${title}</h2><p>${text}</p><p>${advice}</p><button class="button" data-close>Think again</button>`,
  });
}
