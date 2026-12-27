// editor.js
// A small code editor: a <textarea> with line numbers, Tab and smart Enter.

export function createEditor(container, { value, language, label, onChange }) {
  const indent = language === "python" ? "    " : "  ";

  container.innerHTML = `
    <div class="editor">
      <pre class="editor-lines" aria-hidden="true"></pre>
      <textarea class="editor-text" wrap="off" spellcheck="false" autocapitalize="off"
        autocomplete="off" autocorrect="off" aria-label="${label}" aria-describedby="editor-help"></textarea>
    </div>
    <p id="editor-help" class="small">Tab indents. Press Esc, then Tab, to leave the editor.</p>`;

  const text = container.querySelector("textarea");
  const lines = container.querySelector(".editor-lines");
  let tabLeaves = false;   // becomes true after Esc, so keyboard users can move on
  let badLine = 0;

  function drawLines() {
    const count = text.value.split("\n").length;
    lines.innerHTML = Array.from({ length: count }, (_, i) =>
      `<span class="${i + 1 === badLine ? "bad" : ""}">${i + 1}</span>`).join("\n");
    lines.scrollTop = text.scrollTop;
  }

  // execCommand is old, but it is the only way to keep Ctrl+Z working here.
  function insert(newText) {
    if (!document.execCommand("insertText", false, newText)) {
      text.setRangeText(newText, text.selectionStart, text.selectionEnd, "end");
      text.dispatchEvent(new Event("input"));
    }
  }

  function currentLine() {
    const start = text.value.lastIndexOf("\n", text.selectionStart - 1) + 1;
    return { start, before: text.value.slice(start, text.selectionStart) };
  }

  text.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();        // do not close the diary by accident
      tabLeaves = true;
      return;
    }
    if (event.key === "Tab" && !tabLeaves) {
      event.preventDefault();
      if (!event.shiftKey) {
        insert(indent);
      } else {
        const { start } = currentLine();
        const spaces = text.value.slice(start).match(/^ */)[0].length;
        const remove = Math.min(spaces, indent.length);
        const cursor = text.selectionStart;
        text.setRangeText("", start, start + remove, "preserve");
        text.selectionStart = text.selectionEnd = Math.max(start, cursor - remove);
        text.dispatchEvent(new Event("input"));
      }
    }
    if (event.key === "Enter" && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      const { before } = currentLine();
      const sameIndent = before.match(/^\s*/)[0];
      const opensBlock = (language === "python" ? /:\s*$/ : /[{[(]\s*$/).test(before);
      insert("\n" + sameIndent + (opensBlock ? indent : ""));
    }
    if (event.key !== "Tab" && event.key !== "Shift") tabLeaves = false;
  });

  text.addEventListener("input", () => {
    badLine = 0;
    drawLines();
    onChange(text.value);
  });
  text.addEventListener("scroll", () => (lines.scrollTop = text.scrollTop));

  text.value = value;
  drawLines();

  return {
    getCode: () => text.value,
    focus() {
      text.focus({ preventScroll: true });
      text.selectionStart = text.selectionEnd = text.value.length;
    },
    markLine(number) {
      badLine = number;
      drawLines();
    },
  };
}
