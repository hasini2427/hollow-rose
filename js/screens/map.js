// map.js
// The dollhouse map: three wings, two rooms in each.

import { art } from "../art/objects.js";
import { ROOMS, TOTAL_CLUES, WINGS } from "../data/rooms.js";
import { isSolved, state } from "../state.js";
import { showScreen } from "./router.js";
import { addTopBar } from "./topbar.js";

const puzzlesIn = (room) => room.objects.filter((object) => object.kind === "puzzle");

function isFinished(room) {
  const puzzles = puzzlesIn(room);
  return puzzles.length > 0 && puzzles.every((puzzle) => isSolved(puzzle.id));
}

function roomButton(roomId, wing) {
  const room = ROOMS[roomId];
  const locked = roomId === wing.rooms[1] && !isFinished(ROOMS[wing.rooms[0]]);

  let status;
  if (locked) status = "Locked. Finish the first room.";
  else if (isFinished(room)) status = "Every lock is open.";
  else status = `${puzzlesIn(room).filter((p) => isSolved(p.id)).length} of 2 locks open`;

  // aria-disabled keeps the button focusable, so everyone can read why it is shut.
  return `
    <button class="map-room map-${roomId} ${locked ? "is-locked" : ""}"
      data-room="${roomId}" aria-disabled="${locked}">
      <span class="map-picture">${art(`mini-${roomId}`)}${locked ? `<span class="map-lock">${art("lock")}</span>` : ""}</span>
      <span class="map-name">${room.name}</span>
      <span class="map-status">${status}</span>
    </button>`;
}

export function mapScreen(app) {
  const canAccuse = state.solved.length === TOTAL_CLUES;
  const lead = canAccuse
    ? `<p>You have all ${TOTAL_CLUES} clues. Four people are waiting downstairs.</p><button class="button" id="accuse">Name the culprit</button>`
    : "<p>Choose any wing. Its second room opens once the first is finished.</p>";

  app.innerHTML = `
    <div class="map-lead">${lead}</div>
    <div class="house">
      <svg class="house-roof" viewBox="0 0 900 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M690 98 V8 H750 V114Z" fill="#4a1530"/>
        <path d="M10 146 L450 8 L890 146Z" fill="#5a1f3e" stroke="#c98a94" stroke-width="5"/>
        <path d="M70 134 L450 16 L830 134" fill="none" stroke="#f4e3dc" stroke-width="7" stroke-dasharray="1 15" stroke-linecap="round"/>
      </svg>
      <div class="house-rose">${art("rose")}</div>
      <div class="house-wings">
        ${WINGS.map((wing) => `
          <section class="wing" aria-labelledby="wing-${wing.id}">
            <h2 id="wing-${wing.id}">${wing.name}<span>${wing.language}</span></h2>
            <div class="wing-rooms">${wing.rooms.map((id) => roomButton(id, wing)).join("")}</div>
          </section>`).join("")}
      </div>
    </div>`;

  addTopBar(app, { title: "The Dollhouse", backTo: "title", backLabel: "Leave" });

  app.querySelector("#accuse")?.addEventListener("click", () => showScreen("accuse"));
  app.querySelectorAll("[data-room]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      showScreen("room", { roomId: button.dataset.room });
    });
  });
}
