// lesson.js
// Plays a theory level: one card at a time, with three candles.
// The steps are written in js/data/lessons-*.js and explained in levels.js.

import { art } from "../art/objects.js";
import { playHeartbeat, setDanger } from "../audio.js";
import { chartSVG } from "../parts/chart.js";
import { createEditor } from "../parts/editor.js";
import { escapeHTML, openDialog } from "../parts/dialog.js";
import { jumpScare } from "../parts/scare.js";
import { explain, runCode } from "../runners/run.js";
import { save, state } from "../state.js";

const CANDLES = 3;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const codeBox = (code) =>
  code ? `<pre class="code">${escapeHTML(code).replace("___", '<span class="gap">?</span>')}</pre>` : "";

const chartBox = (step) => (step.chart ? `<div class="chart-box">${chartSVG(step.chart, step)}</div>` : "");

// onClose is told whether the level was finished.
export function openLesson(level, onClose) {
  const { steps, topic } = level.lesson;
  let index = 0;
  let candles = CANDLES;
  let won = false;

  const dialog = openDialog({
    label: `Level ${level.number}: ${topic}`,
    className: "lesson-card",
    onClose() {
      setDanger(0);
      onClose(won);
    },
    html: `
      <div class="lesson-top">
        <button class="link" data-close>Leave</button>
        <progress max="${steps.length}" value="0" aria-label="Progress in this level"></progress>
        <div class="flames" role="img"></div>
      </div>
      <p class="small">Level ${level.number}: ${topic}</p>
      <div class="step"></div>
      <div class="reply" role="status" aria-live="polite"></div>`,
  });
  const card = dialog.querySelector(".step");
  const reply = dialog.querySelector(".reply");

  // ---- moving through the steps ----

  function drawTop() {
    dialog.querySelector("progress").value = index;
    const flames = dialog.querySelector(".flames");
    flames.innerHTML = Array.from({ length: CANDLES }, (_, i) => art(i < candles ? "flame" : "smoke")).join("");
    flames.setAttribute("aria-label", `${candles} of ${CANDLES} candles left`);
    setDanger(CANDLES - candles);
  }

  function showStep() {
    drawTop();
    reply.innerHTML = "";
    reply.className = "reply";
    const step = steps[index];
    const draw = { teach, ask, fill, order, type, write };
    draw[Object.keys(draw).find((kind) => kind in step)](step);
    // Start keyboards and screen readers at the new question.
    if (!card.contains(document.activeElement)) card.querySelector(".question")?.focus();
    dialog.scrollTop = 0;
  }

  function goOn() {
    index += 1;
    if (index < steps.length) {
      showStep();
      return;
    }
    won = true;
    if (!state.lessons.includes(level.id)) state.lessons.push(level.id);
    save();
    dialog.close();
  }

  // ---- right and wrong answers ----

  function right(step) {
    card.querySelectorAll("button, input").forEach((control) => (control.disabled = true));
    say("good", "Yes.", step.why ?? "Your code did exactly what was asked.");
    reply.insertAdjacentHTML("beforeend", '<button class="button">Next</button>');
    const next = reply.querySelector("button");
    next.addEventListener("click", goOn);
    next.focus();
    next.scrollIntoView({ block: "nearest" });
  }

  async function wrong(text) {
    candles -= 1;
    drawTop();
    playHeartbeat();
    if (candles > 0) {
      say("bad", "Not that one. A candle goes out.", text);
      return;
    }
    await jumpScare();
    candles = CANDLES;
    drawTop();
    say("bad", "All three candles went out.", "You light them again with shaking hands. Take your time and try once more.");
  }

  function say(kind, title, text, extra = "") {
    reply.className = `reply feedback feedback-${kind}`;
    reply.innerHTML = `<h3>${title}</h3><p>${escapeHTML(text)}</p>${extra}`;
    reply.scrollIntoView({ block: "nearest" });
  }

  // ---- the kinds of step ----

  function teach(step) {
    card.innerHTML = `
      ${step.teach.map((text) => `<p class="theory">${text}</p>`).join("")}
      ${codeBox(step.code)}${chartBox(step)}
      ${step.output ? `<p class="small">It prints:</p><pre class="printed">${escapeHTML(step.output)}</pre>` : ""}
      ${step.shows ? `<p class="small">It looks like this:</p><div class="printed shown">${step.shows}</div>` : ""}
      <button class="button">I understand</button>`;
    const button = card.querySelector("button");
    button.addEventListener("click", goOn);
    button.focus({ preventScroll: true });
  }

  function ask(step) {
    drawChoices(step.ask, step);
  }

  function fill(step) {
    drawChoices(step.fill, step);
  }

  function drawChoices(question, step) {
    // Options that are code get the code font.
    const isCode = step.code || step.options.some((option) => option.includes("<"));
    card.innerHTML = `
      <h2 class="question" tabindex="-1">${escapeHTML(question)}</h2>
      ${codeBox(step.code)}${chartBox(step)}
      <div class="options ${isCode ? "options-code" : ""}">
        ${shuffle(step.options).map((option) => `<button class="option">${escapeHTML(option)}</button>`).join("")}
      </div>`;
    card.querySelectorAll(".option").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.textContent === step.options[0]) {
          button.classList.add("is-right");
          const gap = card.querySelector(".gap");
          if (gap) gap.textContent = step.options[0];
          right(step);
        } else {
          button.disabled = true;
          wrong(step.code ? "Look at the code again and try another answer." : "Think about the card before this one, then try another answer.");
        }
      });
    });
  }

  function order(step) {
    const font = level.language === "trading" ? "" : "options-code";
    const program = level.language === "trading" ? "Your list" : "Your program";
    let chosen = [];
    const pieces = shuffle(step.lines);
    if (pieces.join() === step.lines.join()) pieces.reverse();

    function draw() {
      const button = (line, where) => `<button class="option" data-${where}="${pieces.indexOf(line)}">${escapeHTML(line)}</button>`;
      card.innerHTML = `
        <h2 class="question" tabindex="-1">${escapeHTML(step.order)}</h2>
        <div class="built ${font}" aria-label="${program}">${chosen.map((line) => button(line, "take")).join("") || `<p>${program} goes here.</p>`}</div>
        <div class="options ${font}">${pieces.filter((line) => !chosen.includes(line)).map((line) => button(line, "add")).join("")}</div>
        <button class="button" id="check" ${chosen.length < pieces.length ? "disabled" : ""}>Check</button>`;
      card.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => change([...chosen, pieces[b.dataset.add]])));
      card.querySelectorAll("[data-take]").forEach((b) => b.addEventListener("click", () => change(chosen.filter((line) => line !== pieces[b.dataset.take]))));
      card.querySelector("#check").addEventListener("click", () => {
        if (chosen.join("\n") === step.lines.join("\n")) right(step);
        else wrong("Tap a line you have placed to take it out, then try another order.");
      });
    }
    function change(lines) {
      chosen = lines;
      draw();
      card.querySelector("[data-add], #check").focus();
    }
    draw();
  }

  function type(step) {
    card.innerHTML = `
      <h2 class="question" tabindex="-1">${escapeHTML(step.type)}</h2>
      ${codeBox(step.code)}
      <form class="type-row">
        <input class="type-box" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required>
        <button class="button">Check</button>
      </form>
      <button class="link" id="show">Show me the answer</button>`;
    const input = card.querySelector("input");
    card.querySelector("#show").addEventListener("click", () => {
      input.value = step.answer;
      input.focus();
    });
    card.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (input.value.trim().replace(/;$/, "").toLowerCase() === step.answer) {
        const gap = card.querySelector(".gap");
        if (gap) gap.textContent = step.answer;
        right(step);
      } else {
        wrong(step.code ? "Check the spelling and every symbol." : "Work it out again, one step at a time.");
      }
    });
    if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
  }

  function write(step) {
    card.innerHTML = `
      <h2 class="question" tabindex="-1">${escapeHTML(step.write)}</h2>
      <div class="editor-holder"></div>
      <div class="row">
        <button class="button" id="run">Run my code</button>
        <button class="link" id="show">Show me the answer</button>
      </div>`;
    const editor = createEditor(card.querySelector(".editor-holder"), {
      value: step.starter, language: level.language, label: "Your code", onChange() {},
    });
    const runButton = card.querySelector("#run");

    card.querySelector("#show").addEventListener("click", () =>
      say("info", "One way to write it", "Type it yourself. Your fingers learn it too.", `<pre class="code">${escapeHTML(step.solution)}</pre>`));

    runButton.addEventListener("click", async () => {
      runButton.disabled = true;
      runButton.textContent = "Running...";
      const result = await runCode({ language: level.language }, editor.getCode());
      if (!dialog.open) return;
      runButton.disabled = false;
      runButton.textContent = "Run my code";
      judge(step, result, editor);
    });
    if (matchMedia("(hover: hover)").matches) editor.focus();
  }

  // Mistakes in the grammar of the code are free. Only a wrong result costs a candle.
  function judge(step, result, editor) {
    if (result.status === "offline") {
      say("info", "Python could not load", "Check your internet connection and try again.");
    } else if (result.status === "timeout") {
      say("info", "Your code never stopped", "Look for a loop that has no way to end. This cost you nothing.");
    } else if (result.status !== "ok") {
      const { title, help } = explain({ language: level.language }, result);
      editor.markLine(result.line);
      say("info", title, `${help} This cost you nothing.`);
    } else if (result.output.trim() === step.output) {
      right(step);
    } else if (result.output.trim() === "") {
      say("info", "Nothing was printed", "Your code ran, but it did not show anything. This cost you nothing.");
    } else {
      wrong(`It printed “${result.output.trim()}”, but the lock wants “${step.output}”.`);
    }
  }

  showStep();
}
