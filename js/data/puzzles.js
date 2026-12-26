// puzzles.js
// Joins the puzzles of all three wings. This is the order the clues are listed in.
//
// Each puzzle has a lesson, an example, a task, hints, a solution and a clue.
// check(result) looks at what the code DID, never at how it was typed. It
// returns "" when the answer is right, or a sentence about what is wrong.
//
// What check receives:
//   output   everything the code printed (Python and JavaScript)
//   vars     simple variables at the end (Python)
//   probes   the values of the expressions listed in the puzzle's "probes"
//   page     the finished web page, and styleOf(element) (HTML and CSS)

import { HTML_PUZZLES } from "./puzzles-html.js";
import { JAVASCRIPT_PUZZLES } from "./puzzles-javascript.js";
import { PYTHON_PUZZLES } from "./puzzles-python.js";

export const PUZZLES = { ...PYTHON_PUZZLES, ...JAVASCRIPT_PUZZLES, ...HTML_PUZZLES };
