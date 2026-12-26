// ending.js
// The ending, shown one page at a time. The last line stands alone.

import { dollSVG } from "../art/doll.js";
import { setDanger } from "../audio.js";
import { ENDING } from "../data/story.js";
import { save, state } from "../state.js";
import { showScreen } from "./router.js";

export function endingScreen(app, { pageNumber = 0 }) {
  const page = ENDING[pageNumber];
  setDanger(pageNumber);   // the music box slips further on every page

  app.innerHTML = `
    <div class="ending-doll">${dollSVG()}</div>
    <div class="ending-text">
      <h1 tabindex="-1">${page.title}</h1>
      ${page.lines.map((line) => `<p>${line}</p>`).join("")}
      <button class="button" id="next">Continue</button>
    </div>`;

  app.querySelector("h1").focus();   // so screen readers start at the new page
  app.querySelector("#next").addEventListener("click", () => {
    if (page.last) lastLine(app, page.last);
    else showScreen("ending", { pageNumber: pageNumber + 1 });
  });
}

function lastLine(app, line) {
  state.finished = true;
  save();
  app.innerHTML = `
    <div class="ending-doll ending-doll-close">${dollSVG()}</div>
    <div class="ending-text ending-last">
      <h1 tabindex="-1">${line}</h1>
      <button class="link" id="title">Close the case</button>
    </div>`;
  app.querySelector("h1").focus();
  app.querySelector("#title").addEventListener("click", () => {
    setDanger(0);
    showScreen("title");
  });
}
