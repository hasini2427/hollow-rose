// explain-python.js
// Turns Python's error messages into sentences a beginner can use.

// Each rule: does the message match? Then say this.
const SYNTAX_RULES = [
  [/unterminated.*string/i, "A piece of text is missing its closing quote. Every opening quote needs a partner."],
  [/was never closed/i, "A bracket was opened but never closed. Count your ( and ) and make sure they match."],
  [/unmatched/i, "There is a closing bracket with no opening bracket before it."],
  [/expected ':'/i, "This line needs a colon : at the end. Lines that start with if, for, else or def always do."],
  [/expected an indented block/i, "The line after a colon must be pushed in with four spaces. Press Tab at its start."],
  [/unexpected indent/i, "This line has spaces at the start that it doesn't need. Move it back to the left."],
  [/unindent does not match/i, "The spaces at the start of this line don't line up with the lines above it."],
  [/Missing parentheses in call to 'print'/i, "print needs round brackets, like print(\"hello\")."],
  [/Maybe you meant '=='|cannot assign/i, "Check your equals signs. One = puts a value in a variable (name on the left). Two == asks if things are equal."],
  [/forgot a comma/i, "Something is missing between two values. You may need a comma or a +."],
  [/f-string/i, "Something is wrong inside the curly brackets of your f\"...\" text. Check that each { has a }."],
  [/invalid character/i, "There is a character Python can't read, often a curly quote pasted from another page. Type it again."],
];

const CRASH_RULES = {
  NameError: "Python doesn't know this name. Check the spelling and capitals, or put quotes around it if you meant it as text.",
  TypeError: "Two values of different kinds were mixed, such as text and a number. Use str() to turn a number into text, or an f-string.",
  ZeroDivisionError: "Something was divided by zero, which has no answer.",
  IndexError: "The code asked for an item past the end of a list. Remember that counting starts at 0.",
  KeyError: "The dictionary has no key with that name.",
  ValueError: "A value has the right kind but not a usable content, such as int(\"rose\").",
  AttributeError: "That value has no command with this name. Check the spelling after the dot.",
};

export function explainPython({ status, type, message, line }) {
  const where = line ? `Line ${line}: ` : "";
  const isSyntax = status === "syntax";
  const rule = SYNTAX_RULES.find(([pattern]) => pattern.test(message));
  const help = isSyntax
    ? (rule ? rule[1] : "Python couldn't read this line. Look for a missing quote, bracket, comma or colon here, or on the line just above.")
    : (CRASH_RULES[type] ?? "Python understood the code but something went wrong while running it.");

  return { title: isSyntax ? "The ink smudged" : "The lock stuck halfway", help: where + help, original: `${type}: ${message}` };
}
