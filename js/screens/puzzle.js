// puzzle.js
// The diary page: lesson, code editor, hints, candle flames, and the doll.

import { dollSVG } from "../art/doll.js";
import { art } from "../art/objects.js";
import { playHeartbeat, playSolved, setDanger } from "../audio.js";
import { PUZZLES } from "../data/puzzles.js";
import { jumpScare } from "../parts/scare.js";
import { createEditor } from "../parts/editor.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";
import { createPreview, showInPreview } from "../runners/html.js";
import { explain, LANGUAGE_NAMES, runCode, usesPreview } from "../runners/run.js";
import { flamesLeft, isSolved, markSolved, save, state } from "../state.js";
import { askRiddle } from "./riddle.js";

const MAX_FLAMES = 3;

// onClose is told whether a new clue was found.
export function openPuzzle(id, onClose) {
  const puzzle = PUZZLES[id];
  const languageName = LANGUAGE_NAMES[puzzle.language];
  let foundClue = false;

  const dialog = openDialog({
    label: puzzle.title,
    className: "diary",
    onClose() {
      setDanger(0);
      onClose(foundClue);
    },
    html: `
      <button class="link close" data-close>Close diary</button>
      <div class="diary-page">
        <p class="small">${languageName}: ${puzzle.topic}</p>
        <h2>${puzzle.title}</h2>
        <div class="task"><h3>The lock asks</h3><p>${puzzle.task}</p></div>
        <h3>What you need to know</h3>
        ${puzzle.lesson.map((text) => `<p>${text}</p>`).join("")}
        <p class="small">For example:</p>
        <pre class="code">${escapeHTML(puzzle.example)}</pre>
        <p class="small">Result: <code>${escapeHTML(puzzle.exampleOutput)}</code></p>
        ${puzzle.exampleNote ? `<p class="small">${puzzle.exampleNote}</p>` : ""}
        <div class="hints"></div>
      </div>
      <div class="diary-page">
        <div class="corridor">
          <div class="corridor-doll">${dollSVG("full")}</div>
          <div class="flames" role="img"></div>
        </div>
        <p class="box-label">Write your code here</p>
        <div class="editor-holder"></div>
        <div class="preview-holder"></div>
        <button class="button" id="run">Turn the key</button>
        <div class="feedback" role="status" aria-live="polite"></div>
      </div>`,
  });

  const editor = createEditor(dialog.querySelector(".editor-holder"), {
    value: state.code[id] ?? puzzle.starter,
    language: puzzle.language,
    label: `Your code for ${puzzle.title}`,
    onChange(code) {
      state.code[id] = code;
      save();
      if (preview) {   // redraw the preview shortly after the typing stops
        clearTimeout(previewTimer);
        previewTimer = setTimeout(() => showInPreview(preview, puzzle.page(code)), 300);
      }
    },
  });

  let previewTimer = null;
  const preview = usesPreview(puzzle) ? createPreview(dialog.querySelector(".preview-holder")) : null;
  if (preview) {
    // The preview only shows the result, so a click on it goes to the editor.
    preview.addEventListener("load", () => {
      preview.contentDocument.addEventListener("click", () => editor.focus());
    });
    showInPreview(preview, puzzle.page(editor.getCode()));
  }

  const runButton = dialog.querySelector("#run");
  const feedback = dialog.querySelector(".feedback");

  // ---- candle flames and the doll ----

  function drawFlames() {
    const left = flamesLeft(id);
    const box = dialog.querySelector(".flames");
    box.innerHTML = Array.from({ length: MAX_FLAMES }, (_, i) => art(i < left ? "flame" : "smoke")).join("");
    box.setAttribute("aria-label", `${left} of ${MAX_FLAMES} candle flames left`);
    // corridor[data-steps] makes the doll bigger in puzzle.css.
    const steps = isSolved(id) ? 0 : MAX_FLAMES - left;
    dialog.querySelector(".corridor").dataset.steps = steps;
    setDanger(steps);
  }

  function loseFlame() {
    state.flames[id] = flamesLeft(id) - 1;
    save();
    drawFlames();
  }

  function candleOut() {
    askRiddle(puzzle.language, {
      onRelit() {
        state.flames[id] = MAX_FLAMES;
        save();
        drawFlames();
        say("good", "The candle catches again", "She steps back into the dark. You have three flames.");
        editor.focus();
      },
      onLeave: () => dialog.close(),
    });
  }

  // ---- feedback ----

  function say(kind, title, text, extra = "") {
    feedback.className = `feedback feedback-${kind}`;
    feedback.innerHTML = `<h3>${title}</h3><p>${escapeHTML(text)}</p>${extra}`;
    feedback.scrollIntoView({ block: "nearest" });
  }

  const outputBox = (output) =>
    output ? `<p class="small">Your code printed:</p><pre class="code">${escapeHTML(output)}</pre>` : "";

  function showClue() {
    say("good", "The lock opens", "A new clue is in your Case Book.",
      `<div class="found"><h4>${puzzle.clue.title}</h4><p>${puzzle.clue.text}</p></div>
       <button class="button" data-close>Take the clue</button>`);
  }

  // ---- running the code ----

  async function run() {
    if (runButton.disabled) return;
    runButton.disabled = true;
    runButton.textContent = "Listening...";
    clearTimeout(previewTimer);
    const slow = setTimeout(() => say("info", "The lock is listening",
      puzzle.language === "python" ? "Python can take a few seconds to wake up the first time." : "Your code is still running."), 1200);

    const result = await runCode(puzzle, editor.getCode(), preview);

    clearTimeout(slow);
    runButton.disabled = false;
    runButton.textContent = "Turn the key";
    if (dialog.open) judge(result);
  }

  function judge(result) {
    if (result.status === "offline") {
      say("info", "Python could not load", "Check your internet connection and try again. This cost you nothing.");
    } else if (result.status === "timeout") {
      say("info", "The key is still turning", "Your code never stopped, so I stopped it. Look for a loop that has no way to end. This cost you nothing.");
    } else if (result.status !== "ok") {
      const { title, help, original } = explain(puzzle, result);
      editor.markLine(result.line);
      say("info", title, `${help} This cost you nothing.`,
        outputBox(result.output) + (original ? `<p class="small">${languageName}'s own words: <code>${escapeHTML(original)}</code></p>` : ""));
    } else {
      judgeAnswer(result);
    }
  }

  function judgeAnswer(result) {
    const problem = puzzle.check(result);

    if (problem === "") {
      const firstTime = !isSolved(id);
      markSolved(id);
      drawFlames();
      if (firstTime) playSolved();
      foundClue = foundClue || firstTime;
      showClue();
      return;
    }
    if (isSolved(id)) {   // practising again is free
      say("info", "Not quite", problem, outputBox(result.output));
      return;
    }
    loseFlame();
    playHeartbeat();
    say("bad", "A flame goes out. She is closer.", problem, outputBox(result.output));
    if (flamesLeft(id) <= 0) jumpScare().then(candleOut);
  }

  // ---- hints ----

  function drawHints() {
    const opened = state.hints[id] ?? 0;
    const hints = [...puzzle.hints, `Here is one way to do it:<pre class="code">${escapeHTML(puzzle.solution)}</pre>`];
    const box = dialog.querySelector(".hints");
    box.innerHTML = `
      <ol>${hints.slice(0, opened).map((hint) => `<li>${hint}</li>`).join("")}</ol>
      ${opened < hints.length
        ? `<button class="link" id="hint">${opened === hints.length - 1 ? "Show the solution" : `Open hint ${opened + 1} of ${hints.length}`}</button>`
        : ""}`;
    box.querySelector("#hint")?.addEventListener("click", () => {
      state.hints[id] = opened + 1;
      save();
      drawHints();
      box.querySelector("#hint")?.focus();
    });
  }

  // ---- start ----

  runButton.addEventListener("click", run);
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) run();
  });
  drawFlames();
  drawHints();
  if (isSolved(id)) showClue();
  else if (flamesLeft(id) <= 0) candleOut();
  else if (matchMedia("(hover: hover)").matches) editor.focus();   // on a phone this would open the keyboard
}
