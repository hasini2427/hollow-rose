// house.js
// The main screen: one room, one big button, and the path of five levels.
// The big button always holds the next thing to do.

import { dollSVG } from "../art/doll.js";
import { art } from "../art/objects.js";
import { playBreath, playKnock, playSolved } from "../audio.js";
import { COURSES, courseOf } from "../data/courses.js";
import { levelsIn } from "../data/levels.js";
import { REPAIRS, WALLPAPERS } from "../data/repairs.js";
import { ROOMS } from "../data/rooms.js";
import { STATEMENTS } from "../data/story.js";
import { openDialog } from "../parts/dialog.js";
import { jumpScare } from "../parts/scare.js";
import { currentRoom, isDone, isOpen, isRoomOpen, nextLevel, nextRepair, repairsDone } from "../progress.js";
import { LANGUAGE_NAMES } from "../runners/run.js";
import { preparePython } from "../runners/python.js";
import { save, state } from "../state.js";
import { openLesson } from "./lesson.js";
import { openPuzzle } from "./puzzle.js";
import { showScreen } from "./router.js";
import { addTopBar } from "./topbar.js";
import { openTrade } from "./trade.js";
import { showWin } from "./win.js";

// Positions go into CSS variables. house.css picks the phone ones on small screens.
const place = ({ x, y, w, phone }) =>
  `--x:${x}%;--y:${y}%;--w:${w}%;--px:${phone.x}%;--py:${phone.y}%;--pw:${phone.w}%`;

// ---- drawing the room ----

function drawItem(item, repaired, justFixed) {
  const id = item.id ?? item.art;
  if (id === "cobweb" && repaired.includes(id)) return "";
  const isClean = id === "doll" || repaired.includes(id);
  const picture = isClean && item.doneArt ? item.doneArt : item.art;
  return `
    <div class="thing ${isClean ? "" : "is-broken"} ${justFixed.includes(id) ? "is-fixed-now" : ""}"
      style="${place(item)}">${art(picture)}${isClean || id === "cobweb" ? "" : `<span class="web">${art("cobweb")}</span>`}</div>`;
}

function drawScene(roomId, justFixed) {
  const room = ROOMS[roomId];
  const count = repairsDone(roomId);
  const repaired = REPAIRS[roomId].slice(0, count).flatMap((repair) => repair.items ?? []);
  const isDoll = (item) => item.art === "doll";
  const items = [...room.decorations.filter((item) => !isDoll(item)), ...room.objects];
  const doll = room.decorations.find(isDoll);

  return `
    <div class="scene wall-${state.walls[roomId] ?? "old"}" style="--gloom:${0.6 - count * 0.12}">
      <div class="scene-floor"></div>
      ${items.map((item) => drawItem(item, repaired, justFixed)).join("")}
      <div class="gloom"></div>
      <button class="thing thing-doll" style="${place(doll)}" aria-label="Touch the doll">${art("doll")}</button>
    </div>`;
}

function drawPath(roomId) {
  return `
    <ol class="path">
      ${levelsIn(roomId).map((level) => {
        const status = isDone(level) ? "done" : isOpen(level) ? "next" : "locked";
        const icon = { done: art("star"), next: level.number, locked: art("lock") }[status];
        return `
          <li class="path-${status}">
            <button class="node" data-level="${level.id}" aria-disabled="${status === "locked"}"
              aria-label="Level ${level.number}, ${level.title}, ${status}">${icon}</button>
            <span class="node-name">${level.title}</span>
          </li>`;
      }).join("")}
    </ol>`;
}

// ---- the one big button, and what the doll says beside it ----

function nextStep(roomId) {
  const repair = nextRepair(roomId);
  const course = COURSES[courseOf(roomId)];
  const level = nextLevel(courseOf(roomId));
  if (repair) {
    return {
      says: "You have a star. Use it to bring this room back to life.",
      label: `${art("star")} ${repair.label}`,
      go: () => (repair.walls ? chooseWallpaper(roomId) : finishRepair(roomId)),
    };
  }
  if (!level && course.end) {
    return { says: course.end.says, label: course.end.label, go: () => showLastPage(course.end) };
  }
  if (!level) {
    return { says: "The house is whole again. Four people are waiting downstairs.", label: "Name the culprit", go: () => showScreen("accuse") };
  }
  if (level.room !== roomId) {
    return { says: ROOMS[level.room].tease, label: `Go to ${ROOMS[level.room].name.replace("The", "the")}`, go: () => showScreen("house", { roomId: level.room }) };
  }
  let says = `Next you will learn: ${level.topic}.`;
  if (level.puzzle) says = `Now write real code to open this lock: ${level.topic}.`;
  if (level.market) says = `Now try it with pretend coins: ${level.topic}.`;
  return {
    says,
    label: `Play level ${level.number}`,
    go: () => playLevel(level),
  };
}

export function houseScreen(app, { courseId = "code", roomId = currentRoom(courseId), says, justFixed = [] }) {
  const { rooms } = COURSES[courseOf(roomId)];
  const step = nextStep(roomId);
  const index = rooms.indexOf(roomId);
  const before = rooms[index - 1];
  const after = rooms[index + 1];

  app.innerHTML = `
    ${drawScene(roomId, justFixed)}
    <div class="guide">
      <div class="guide-face">${dollSVG()}</div>
      <p class="guide-says" role="status">${says ?? step.says}</p>
      <button class="button button-big" id="next">${step.label}</button>
    </div>
    ${drawPath(roomId)}
    <nav class="rooms" aria-label="Rooms">
      <button class="link" id="before" ${before ? "" : "disabled"}>Previous room</button>
      <span>Room ${index + 1} of ${rooms.length}: ${roomLanguage(roomId)}</span>
      <button class="link" id="after" ${after && isRoomOpen(after) ? "" : "disabled"}>Next room</button>
    </nav>`;

  addTopBar(app, { title: ROOMS[roomId].name, backTo: "sections", backLabel: "Doors" });

  app.querySelector("#next").addEventListener("click", step.go);
  app.querySelector("#before").addEventListener("click", () => showScreen("house", { roomId: before }));
  app.querySelector("#after").addEventListener("click", () => showScreen("house", { roomId: after }));
  app.querySelectorAll("[data-level]").forEach((button) => {
    const level = levelsIn(roomId).find(({ id }) => id === button.dataset.level);
    button.addEventListener("click", () => isOpen(level) && playLevel(level));
  });
  setUpDoll(app);

  // Load Python now, so it is ready when the player needs it.
  if (levelsIn(roomId)[0].language === "python") preparePython().catch(() => {});
  app.querySelector("#next").focus({ preventScroll: true });
}

const roomLanguage = (roomId) => {
  const { language } = levelsIn(roomId)[0];
  return { html: "HTML and CSS", trading: "Trading" }[language] ?? LANGUAGE_NAMES[language];
};

// ---- levels ----

function playLevel(level) {
  const firstTime = !isDone(level);
  const onClose = (won) => {
    showScreen("house", { roomId: level.room });
    if (won && firstTime) showWin(level);
  };
  if (level.lesson) openLesson(level, onClose);
  else if (level.market) openTrade(level, onClose);
  else openPuzzle(level.id, onClose);
}

// ---- the end of the trading section ----

function showLastPage({ title, lines }) {
  openDialog({
    label: title,
    className: "letter",
    html: `<h2>${title}</h2>${lines.map((line) => `<p>${line}</p>`).join("")}<button class="button" data-close>Close the ledger</button>`,
  });
}

// ---- repairs ----

function chooseWallpaper(roomId) {
  const dialog = openDialog({
    label: "Choose new wallpaper",
    className: "letter",
    html: `
      <button class="link close" data-close>Close</button>
      <h2>New wallpaper</h2>
      <p>Choose the one you like best.</p>
      <div class="papers">
        ${Object.entries(WALLPAPERS).map(([id, name]) => `
          <button data-paper="${id}"><span class="paper wall-${id}"></span>${name}</button>`).join("")}
      </div>`,
  });
  dialog.querySelectorAll("[data-paper]").forEach((button) => {
    button.addEventListener("click", () => {
      state.walls[roomId] = button.dataset.paper;
      dialog.close();
      finishRepair(roomId);
    });
  });
}

function finishRepair(roomId) {
  const repair = nextRepair(roomId);
  const items = repair.items ?? [];
  state.repairs[roomId] = repairsDone(roomId) + 1;
  // Some things hide a suspect's statement.
  state.statements.push(...items.filter((id) => STATEMENTS[id] && !state.statements.includes(id)));
  save();
  playSolved();
  showScreen("house", { roomId, says: repair.says, justFixed: items });
}

// ---- the doll does not like to be touched ----

function setUpDoll(app) {
  const lines = ["She is cold. You are sure she just moved.", "Please do not touch her again."];
  let touches = 0;
  app.querySelector(".thing-doll").addEventListener("click", () => {
    if (touches === lines.length) {
      touches = 0;
      jumpScare();
      return;
    }
    app.querySelector(".guide-says").textContent = lines[touches];
    if (touches === 0) playKnock();
    else playBreath();
    touches += 1;
  });
}
