// python-worker.js
// Runs in a separate thread (a Web Worker). It loads Pyodide, which is the real
// Python interpreter compiled for the browser, and runs the player's code there.

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

// This Python function runs the player's code and reports what happened.
const HARNESS = `
import io, json, traceback, contextlib

def run_player_code(code, probes):
    printed = io.StringIO()
    scope = {"__name__": "__main__"}

    # Step 1: can Python even read it? This finds syntax errors.
    try:
        compiled = compile(code, "<diary>", "exec")
    except SyntaxError as error:
        return json.dumps({"status": "syntax", "type": type(error).__name__,
                           "message": str(error.msg), "line": error.lineno, "output": ""})

    # Step 2: run it, and catch everything it prints.
    try:
        with contextlib.redirect_stdout(printed):
            exec(compiled, scope)
    except BaseException as error:
        lines = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == "<diary>"]
        return json.dumps({"status": "error", "type": type(error).__name__,
                           "message": str(error), "line": lines[-1] if lines else None,
                           "output": printed.getvalue()[:4000]})

    # Step 3: send back the simple variables so the puzzle can test them.
    simple = {}
    for name, value in scope.items():
        if name.startswith("__") or not isinstance(value, (str, int, float, bool)):
            continue
        if isinstance(value, float) and value - value != 0:
            continue  # infinity and nan cannot be sent as JSON
        simple[name] = value

    # Step 4: work out each probe, such as a call to the player's own function.
    answers = {}
    for probe in json.loads(probes):
        try:
            answers[probe] = json.loads(json.dumps(eval(probe, scope)))
        except Exception:
            pass  # it does not exist, or it crashed: the puzzle sees nothing
    return json.dumps({"status": "ok", "output": printed.getvalue()[:4000],
                       "vars": simple, "probes": answers})
`;

let python = null;

async function start() {
  try {
    importScripts(PYODIDE_URL + "pyodide.js");
    python = await loadPyodide({ indexURL: PYODIDE_URL });
    python.runPython(HARNESS);
    postMessage({ type: "ready" });
  } catch (error) {
    postMessage({ type: "failed", message: String(error) });
  }
}

onmessage = (event) => {
  const run = python.globals.get("run_player_code");
  const answer = JSON.parse(run(event.data.code, JSON.stringify(event.data.probes)));
  run.destroy();
  postMessage({ type: "result", answer });
};

start();
