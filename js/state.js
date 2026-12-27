// state.js
// Remembers the player's progress and saves it in the browser (localStorage).

const SAVE_KEY = "hollow-rose-save";

function newGame() {
  return {
    started: false,     // has the player read the letter?
    sound: false,
    scares: true,       // jump scares can be turned off on the title screen
    finished: false,    // has the player seen the ending?
    lessons: [],        // ids of finished theory levels, e.g. ["print"]
    solved: [],         // ids of solved puzzles, e.g. ["toybox"]
    repairs: {},        // how many things are repaired in each room
    walls: {},          // the wallpaper chosen for each room
    statements: [],     // ids of suspect statements that were found
    code: {},           // unfinished code for each puzzle
    flames: {},         // candle flames left for each puzzle
    hints: {},          // how many hints were opened for each puzzle
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    // Spreading newGame() first fills in anything missing from an old save.
    return { ...newGame(), ...saved };
  } catch {
    return newGame();   // the save was damaged or storage is blocked
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Private windows can block storage. The game still works, it just can't save.
  }
}

export function restart() {
  const { sound, scares } = state;
  Object.assign(state, newGame(), { sound, scares });
  save();
}

export function isSolved(puzzleId) {
  return state.solved.includes(puzzleId);
}

export function markSolved(puzzleId) {
  if (!isSolved(puzzleId)) state.solved.push(puzzleId);
  save();
}

export function flamesLeft(puzzleId) {
  return state.flames[puzzleId] ?? 3;
}
