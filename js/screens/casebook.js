// casebook.js
// The Case Book: everything found so far, in three tabs.

import { PUZZLES } from "../data/puzzles.js";
import { TOTAL_CLUES } from "../data/rooms.js";
import { STATEMENTS, SUSPECTS } from "../data/story.js";
import { portraitSVG } from "../art/portraits.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";
import { state } from "../state.js";

function cluesTab() {
  if (state.solved.length === 0) return "<p>No clues yet. Open a locked object to find your first one.</p>";
  return `<p class="small">${state.solved.length} of ${TOTAL_CLUES} found</p><ul class="clues">${state.solved
    .map((id) => `<li><h3>${PUZZLES[id].clue.title}</h3><p>${PUZZLES[id].clue.text}</p></li>`).join("")}</ul>`;
}

function suspectsTab() {
  return SUSPECTS.map((person) => {
    const statements = state.statements.map((id) => STATEMENTS[id]).filter((s) => s.suspect === person.id);
    return `
      <article class="suspect">
        <div class="suspect-face">${portraitSVG(person.id)}</div>
        <div>
        <h3>${person.name}</h3>
        <p class="small">${person.role}</p>
        <p>${person.detail}</p>
        ${statements.map((s) => `<blockquote>${s.text}</blockquote>`).join("") || '<p class="small">No statement found yet.</p>'}
        </div>
      </article>`;
  }).join("");
}

function lessonsTab() {
  if (state.solved.length === 0) return "<p>Each lesson is copied here once you solve its lock.</p>";
  return state.solved.map((id) => {
    const puzzle = PUZZLES[id];
    return `
      <article class="lesson">
        <h3>${puzzle.topic}</h3>
        ${puzzle.lesson.map((text) => `<p>${text}</p>`).join("")}
        <pre class="code">${escapeHTML(puzzle.example)}</pre>
        <p class="small">Result: <code>${escapeHTML(puzzle.exampleOutput)}</code></p>
      </article>`;
  }).join("");
}

const TABS = { Clues: cluesTab, Suspects: suspectsTab, Lessons: lessonsTab };

export function openCaseBook() {
  const names = Object.keys(TABS);
  const dialog = openDialog({
    label: "Case Book",
    className: "casebook",
    html: `
      <button class="link close" data-close>Close</button>
      <h2>Case Book</h2>
      <div role="tablist" aria-label="Case Book pages">
        ${names.map((name) => `<button role="tab" id="tab-${name}" aria-controls="tab-page">${name}</button>`).join("")}
      </div>
      <div role="tabpanel" id="tab-page" tabindex="0"></div>`,
  });

  const tabs = [...dialog.querySelectorAll("[role=tab]")];
  const page = dialog.querySelector("#tab-page");

  function select(tab) {
    tabs.forEach((other) => {
      other.setAttribute("aria-selected", other === tab);
      other.tabIndex = other === tab ? 0 : -1;
    });
    page.setAttribute("aria-labelledby", tab.id);
    page.innerHTML = TABS[tab.textContent]();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    // Left and right arrows move between tabs, as screen reader users expect.
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });

  select(tabs[0]);
}
