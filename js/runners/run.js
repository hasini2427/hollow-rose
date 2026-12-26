// run.js
// Picks the right runner and the right explainer for a puzzle's language.
//
// Every runner answers with the same kind of object:
//   status  "ok", "syntax", "error", "timeout" or "offline"
//   output  the text that was printed
//   line    where the error is, if there is one

import { explainJavaScript } from "./explain-javascript.js";
import { explainPython } from "./explain-python.js";
import { runHTML } from "./html.js";
import { runJavaScript } from "./javascript.js";
import { runPython } from "./python.js";

export const LANGUAGE_NAMES = { python: "Python", javascript: "JavaScript", html: "HTML", css: "CSS" };

export const usesPreview = (puzzle) => puzzle.language === "html" || puzzle.language === "css";

export function runCode(puzzle, code, previewFrame) {
  if (puzzle.language === "python") return runPython(code, puzzle.probes);
  if (puzzle.language === "javascript") return runJavaScript(code, puzzle.probes);
  return runHTML(puzzle, code, previewFrame);
}

export function explain(puzzle, result) {
  if (puzzle.language === "python") return explainPython(result);
  if (puzzle.language === "javascript") return explainJavaScript(result);
  return { title: "The ink smudged", help: `Line ${result.line}: ${result.help}`, original: "" };
}
