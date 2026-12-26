// room.js
// A dark room. The cursor, finger or keyboard focus carries the candle.

import { art } from "../art/objects.js";
import { PUZZLES } from "../data/puzzles.js";
import { ROOMS } from "../data/rooms.js";
import { STATEMENTS, SUSPECTS } from "../data/story.js";
import { openDialog } from "../parts/dialog.js";
import { preparePython } from "../runners/python.js";
import { isSolved, save, state } from "../state.js";
import { openPuzzle } from "./puzzle.js";
import { showScreen } from "./router.js";
import { addTopBar } from "./topbar.js";

const isDone = (object) =>
  object.kind === "puzzle" ? isSolved(object.id) : state.statements.includes(object.id);

// Positions go into CSS variables. room.css picks the phone ones on small screens.
const place = ({ x, y, w, phone }) =>
  `--x:${x}%;--y:${y}%;--w:${w}%;--px:${phone.x}%;--py:${phone.y}%;--pw:${phone.w}%`;

export function roomScreen(app, { roomId, focusId }) {
  const room = ROOMS[roomId];
  const found = room.objects.filter(isDone).length;

  app.innerHTML = `
    <p class="room-intro">${room.intro}</p>
    <div class="scene scene-${roomId}">
      <div class="scene-floor"></div>
      ${room.decorations.map((item) => `<div class="thing" style="${place(item)}">${art(item.art)}</div>`).join("")}
      ${room.objects.map((item) => `
        <button class="thing thing-button ${isDone(item) ? "is-done" : ""}" style="${place(item)}" data-id="${item.id}">
          ${art(isDone(item) && item.doneArt ? item.doneArt : item.art)}
          <span class="thing-name">${item.name}${isDone(item) ? " (opened)" : ""}</span>
        </button>`).join("")}
      <div class="darkness"></div>
      <div class="hand-candle">${art("candle")}</div>
    </div>
    <p class="room-status" role="status">${
      found === room.objects.length
        ? "You have found everything here. Go back to the map."
        : `Move your candle to search. ${found} of ${room.objects.length} secrets found.`
    }</p>`;

  addTopBar(app, { title: room.name, backTo: "map", backLabel: "Map" });
  setUpCandle(app.querySelector(".scene"));

  // Start loading Python now, so it is ready by the time a lock is found.
  if (room.objects.some((object) => PUZZLES[object.id]?.language === "python")) {
    preparePython().catch(() => {});
  }

  app.querySelectorAll(".thing-button").forEach((button) => {
    button.addEventListener("click", () => {
      const object = room.objects.find((item) => item.id === button.dataset.id);
      const redraw = () => showScreen("room", { roomId, focusId: object.id });
      if (object.kind === "puzzle") openPuzzle(object.id, redraw);
      else openStatement(object.id, redraw);
    });
  });

  if (focusId) app.querySelector(`[data-id="${focusId}"]`)?.focus();
}

function setUpCandle(scene) {
  const moveTo = (x, y) => {
    const box = scene.getBoundingClientRect();
    scene.style.setProperty("--light-x", `${x - box.left}px`);
    scene.style.setProperty("--light-y", `${y - box.top}px`);
  };
  scene.addEventListener("pointermove", (event) => moveTo(event.clientX, event.clientY));
  scene.addEventListener("pointerdown", (event) => moveTo(event.clientX, event.clientY));
  scene.addEventListener("focusin", (event) => {
    const box = event.target.getBoundingClientRect();
    moveTo(box.left + box.width / 2, box.top + box.height / 2);
  });
}

function openStatement(id, onClose) {
  const statement = STATEMENTS[id];
  const suspect = SUSPECTS.find((person) => person.id === statement.suspect);
  if (!state.statements.includes(id)) state.statements.push(id);
  save();

  openDialog({
    label: `Statement of ${suspect.name}`,
    className: "letter",
    onClose,
    html: `
      <p class="small">${statement.title}</p>
      <h2>Statement of ${suspect.name}</h2>
      <blockquote>${statement.text}</blockquote>
      <p class="small">Saved in your Case Book under Suspects.</p>
      <button class="button" data-close>Put it back</button>`,
  });
}
