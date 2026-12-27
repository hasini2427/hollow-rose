// html.js
// Shows the player's HTML or CSS in a live preview and hands the finished page
// to the puzzle, which measures it.
//
// The preview is a sandboxed <iframe>: scripts are blocked inside it, but the
// game may still look at its elements and styles.

import { checkCSS, checkHTML } from "./check-html.js";

export function createPreview(container) {
  container.innerHTML = `<p class="small">Live preview (shows your result)</p>
    <iframe class="preview" title="Live preview of your code" sandbox="allow-same-origin"></iframe>`;
  return container.querySelector("iframe");
}

// Puts a page in the preview and waits until the browser has drawn it.
export function showInPreview(frame, page) {
  return new Promise((resolve) => {
    frame.onload = resolve;
    frame.srcdoc = page;
  });
}

export async function runHTML(puzzle, code, frame) {
  const problem = puzzle.language === "css" ? checkCSS(code) : checkHTML(code);
  await showInPreview(frame, puzzle.page(code));
  if (problem) return { status: "syntax", ...problem, output: "" };
  return {
    status: "ok",
    output: "",
    page: frame.contentDocument,
    styleOf: (element) => frame.contentWindow.getComputedStyle(element),
  };
}
