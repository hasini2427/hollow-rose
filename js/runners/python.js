// python.js
// Talks to the Python worker. If the code runs for too long (an infinite loop),
// the worker is stopped and a new one is made, so the page never freezes.

const TIME_LIMIT = 5000;   // milliseconds

let worker = null;
let ready = null;          // a Promise that finishes when Python has loaded

export function preparePython() {
  if (ready) return ready;

  worker = new Worker(new URL("./python-worker.js", import.meta.url));
  ready = new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => (data.type === "ready" ? resolve() : reject(new Error(data.message)));
    worker.onerror = () => reject(new Error("The Python worker could not start."));
  });
  ready.catch(stopWorker);  // so that the next try starts fresh
  return ready;
}

function stopWorker() {
  worker?.terminate();
  worker = null;
  ready = null;
}

// Only one run at a time. Without this, a player who closes one puzzle and
// quickly runs another could be given the first puzzle's answer.
let lastRun = Promise.resolve();

export function runPython(code, probes = []) {
  lastRun = lastRun.then(() => runNow(code, probes));
  return lastRun;
}

async function runNow(code, probes) {
  try {
    await preparePython();
  } catch {
    return { status: "offline", output: "" };
  }

  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      stopWorker();
      preparePython().catch(() => {});   // warm up a fresh one for the next run
      resolve({ status: "timeout", output: "" });
    }, TIME_LIMIT);

    worker.onmessage = ({ data }) => {
      clearTimeout(timer);
      resolve(data.answer);
    };
    worker.postMessage({ code, probes });
  });
}
