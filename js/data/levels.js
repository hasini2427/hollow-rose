// levels.js
// The 30 levels in order: five in each room. A level is one of two kinds.
//
//   lesson  short theory cards and quick questions (lessons-*.js)
//   puzzle  the player writes real code (puzzles-*.js) and finds a clue
//
// The steps of a lesson:
//   teach   a theory card, with an optional example (code + output or shows)
//   ask     choose the right answer. The first option is right; they are shuffled on screen.
//   fill    choose what goes in the gap (___). The first option is right.
//   order   tap the lines in the right order. "lines" is the right order.
//   type    type what goes in the gap (___)
//   write   write code that prints "output". It is really run.

import { HTML_LESSONS } from "./lessons-html.js";
import { JAVASCRIPT_LESSONS } from "./lessons-javascript.js";
import { PYTHON_LESSONS } from "./lessons-python.js";
import { PUZZLES } from "./puzzles.js";

const LESSONS = { ...PYTHON_LESSONS, ...JAVASCRIPT_LESSONS, ...HTML_LESSONS };

const PLAN = [
  { room: "nursery", language: "python", ids: ["print", "variables", "toybox", "numbers", "clock"] },
  { room: "library", language: "python", ids: ["decisions", "loops", "ledger", "functions", "will"] },
  { room: "mirror", language: "javascript", ids: ["jsbasics", "templates", "mirror", "objects", "doorlog"] },
  { room: "music", language: "javascript", ids: ["arrays", "forof", "piano", "jsfunctions", "phonograph"] },
  { room: "dressing", language: "html", ids: ["tags", "nesting", "wardrobe", "cssrules", "photo"] },
  { room: "attic", language: "html", ids: ["flex", "direction", "planks", "together", "dollhouse"] },
];

export const LEVELS = PLAN.flatMap(({ room, language, ids }) =>
  ids.map((id) => ({
    id, room, language,
    lesson: LESSONS[id],                       // undefined for a puzzle level
    puzzle: PUZZLES[id],                       // undefined for a lesson level
    title: (LESSONS[id] ?? PUZZLES[id]).title,
  }))
).map((level, index) => ({ ...level, number: index + 1 }));

export const levelsIn = (roomId) => LEVELS.filter((level) => level.room === roomId);
