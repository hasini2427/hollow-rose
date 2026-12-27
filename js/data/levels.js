// levels.js
// All the levels in order: five in each room. A level is one of three kinds.
//
//   lesson  short theory cards and quick questions (lessons-*.js)
//   puzzle  the player writes real code (puzzles-*.js) and finds a clue
//   market  a practice market with pretend money (lessons-trading.js)
//
// The steps of a lesson:
//   teach   a theory card, with an optional example (code + output or shows)
//   ask     choose the right answer. The first option is right; they are shuffled on screen.
//   fill    choose what goes in the gap (___). The first option is right.
//   order   tap the lines in the right order. "lines" is the right order.
//   type    type what goes in the gap (___)
//   chart   a price chart to show on a teach or ask step (see parts/chart.js,
//           which also explains lines, average and names)
//   write   write code that prints "output". It is really run.

import { COURSES, courseOf } from "./courses.js";
import { HTML_LESSONS } from "./lessons-html.js";
import { JAVASCRIPT_LESSONS } from "./lessons-javascript.js";
import { PYTHON_LESSONS } from "./lessons-python.js";
import { PRACTICE_MARKETS, TRADING_LESSONS } from "./lessons-trading.js";
import { PUZZLES } from "./puzzles.js";

const LESSONS = { ...PYTHON_LESSONS, ...JAVASCRIPT_LESSONS, ...HTML_LESSONS, ...TRADING_LESSONS };

const PLAN = [
  { room: "nursery", language: "python", ids: ["print", "variables", "toybox", "numbers", "clock"] },
  { room: "library", language: "python", ids: ["decisions", "loops", "ledger", "functions", "will"] },
  { room: "mirror", language: "javascript", ids: ["jsbasics", "templates", "mirror", "objects", "doorlog"] },
  { room: "music", language: "javascript", ids: ["arrays", "forof", "piano", "jsfunctions", "phonograph"] },
  { room: "dressing", language: "html", ids: ["tags", "nesting", "wardrobe", "cssrules", "photo"] },
  { room: "attic", language: "html", ids: ["flex", "direction", "planks", "together", "dollhouse"] },
  { room: "counting", language: "trading", ids: ["shares", "market", "prices", "orders", "firsttrade"] },
  { room: "candles", language: "trading", ids: ["candlesticks", "trends", "levels", "averages", "watching"] },
  { room: "vault", language: "trading", ids: ["losses", "risk", "spread", "traps", "lastvault"] },
];

export const LEVELS = PLAN.flatMap(({ room, language, ids }) =>
  ids.map((id) => {
    const content = LESSONS[id] ?? PUZZLES[id] ?? PRACTICE_MARKETS[id];
    return {
      id, room, language,
      course: courseOf(room),
      title: content.title,
      topic: content.topic,
      learned: content.learned,            // a puzzle gives a clue instead
      lesson: LESSONS[id],                 // only one of these three is set
      puzzle: PUZZLES[id],
      market: PRACTICE_MARKETS[id],
    };
  })
);

export const levelsIn = (roomId) => LEVELS.filter((level) => level.room === roomId);
export const levelsOf = (courseId) => LEVELS.filter((level) => level.course === courseId);

// Each section counts its levels from 1.
for (const courseId of Object.keys(COURSES)) {
  levelsOf(courseId).forEach((level, index) => (level.number = index + 1));
}
