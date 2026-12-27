// casebook.js
// The Case Book: everything found so far, in three tabs.

import { COURSES } from "../data/courses.js";
import { LEVELS } from "../data/levels.js";
import { PUZZLES } from "../data/puzzles.js";
import { TOTAL_CLUES } from "../data/rooms.js";
import { STATEMENTS, SUSPECTS } from "../data/story.js";
import { portraitSVG } from "../art/portraits.js";
import { chartSVG } from "../parts/chart.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";
import { isDone } from "../progress.js";
import { state } from "../state.js";

function cluesTab() {
  if (state.solved.length === 0) return "<p>No clues yet. Finish a code level to find your first one.</p>";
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

// Everything taught so far, in level order, so it can be read again.
function theoryTab() {
  const done = LEVELS.filter((level) => isDone(level) && !level.market);
  if (done.length === 0) return "<p>Everything you learn is copied here after each level.</p>";
  const example = ({ code, output, chart, lines, average, names }) => `
    ${chart ? `<div class="chart-box">${chartSVG(chart, { lines, average, names })}</div>` : ""}
    ${code ? `<pre class="code">${escapeHTML(code)}</pre>` : ""}
    ${output ? `<p class="small">Result: <code>${escapeHTML(output)}</code></p>` : ""}`;

  return done.map(({ number, course, topic, lesson, puzzle }, index) => {
    const heading = done[index - 1]?.course === course ? "" : `<h2>${COURSES[course].subject}</h2>`;
    const cards = lesson
      ? lesson.steps.filter((step) => step.teach)
      : [{ teach: puzzle.lesson, code: puzzle.example, output: puzzle.exampleOutput }];
    return `${heading}
      <article class="lesson">
        <h3>${number}. ${topic}</h3>
        ${cards.map((card) => card.teach.map((text) => `<p>${text}</p>`).join("") + example(card)).join("")}
      </article>`;
  }).join("");
}

const TABS = { Clues: cluesTab, Suspects: suspectsTab, Theory: theoryTab };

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
