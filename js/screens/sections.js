// sections.js
// Two doors: choose what to learn.

import { art } from "../art/objects.js";
import { COURSES } from "../data/courses.js";
import { levelsOf } from "../data/levels.js";
import { isDone } from "../progress.js";
import { showScreen } from "./router.js";
import { addTopBar } from "./topbar.js";

export function sectionsScreen(app) {
  app.innerHTML = `
    <div class="doors">
      ${Object.entries(COURSES).map(([id, course]) => {
        const levels = levelsOf(id);
        const done = levels.filter(isDone).length;
        return `
          <button class="door door-${id}" data-course="${id}">
            <span class="door-picture">${art(course.art)}</span>
            <span class="door-name">${course.name}</span>
            <strong>${course.subject}</strong>
            <span>${course.detail}</span>
            <span class="door-progress">${done} of ${levels.length} levels finished</span>
          </button>`;
      }).join("")}
    </div>
    <p class="doors-note small">The trading section is for learning only. It uses pretend coins and made-up prices, and it is not financial advice.</p>`;

  addTopBar(app, { title: "Choose a door", backTo: "title", backLabel: "Leave" });
  app.querySelectorAll("[data-course]").forEach((button) => {
    button.addEventListener("click", () => showScreen("house", { courseId: button.dataset.course }));
  });
}
