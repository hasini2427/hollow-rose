// javascript.js
// Runs the player's JavaScript in a Web Worker (a separate thread).
//
// The code becomes the worker's own script. That way the browser reports
// syntax errors to worker.onerror with the right line number.

const TIME_LIMIT = 3000;   // milliseconds

// Runs before the player's code. It must stay on ONE line, because the player's
// first line is added to the end of it and has to remain line 1.
const BEFORE =
  "self.printed = [];" +
  "self.show = (v) => typeof v === 'string' ? v : (JSON.stringify(v) ?? String(v));" +
  "console.log = (...values) => { if (printed.length < 300) printed.push(values.map(show).join(' ')); };";

// Runs after the player's code. Each probe is an expression the puzzle wants to
// know, such as a variable name or a function call.
function after(probes) {
  const readers = probes.map((probe) => `${JSON.stringify(probe)}: () => ${probe}`).join(",");
  return `
;{
  const readers = {${readers}};
  const probes = {};
  for (const name in readers) {
    try { probes[name] = JSON.parse(JSON.stringify(readers[name]())); } catch { /* it does not exist */ }
  }
  postMessage({ status: "ok", output: printed.join("\\n"), probes });
}`;
}

export function runJavaScript(code, probes = []) {
  const file = new Blob([BEFORE + code + after(probes)], { type: "text/javascript" });
  const url = URL.createObjectURL(file);
  const worker = new Worker(url);

  return new Promise((resolve) => {
    function finish(result) {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    }

    const timer = setTimeout(() => finish({ status: "timeout", output: "" }), TIME_LIMIT);
    worker.onmessage = ({ data }) => finish(data);
    worker.onerror = (event) => {
      event.preventDefault();
      const message = (event.message ?? "Error").replace(/^Uncaught /, "");
      // A missing } is noticed after the last line, so point at the last line instead.
      const lastLine = code.trimEnd().split("\n").length;
      finish({
        status: message.startsWith("SyntaxError") ? "syntax" : "error",
        message,
        line: Math.min(event.lineno, lastLine) || null,
        output: "",
      });
    };
  });
}
