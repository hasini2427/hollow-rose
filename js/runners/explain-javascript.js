// explain-javascript.js
// Turns JavaScript's error messages into sentences a beginner can use.

const RULES = [
  [/missing \) after argument/i, "A round bracket is not closed. Every ( needs a matching )."],
  [/unexpected end of input|missing } /i, "The code ends too early. Count your { } and ( ) and add the one that is missing."],
  [/unterminated template/i, "A template literal is missing its closing backtick (`)."],
  [/unterminated string|string literal|Invalid or unexpected token/i, "There is text without a closing quote, or a curly quote pasted from another page. Type the quotes again."],
  [/missing initializer in const/i, "const needs its value straight away, like const hour = 23;"],
  [/already been declared|redeclaration/i, "This name was made twice. Use let or const only the first time, then just the name."],
  [/assignment to constant|invalid assignment to const/i, "A const can never change. If the value has to change, make it with let."],
  [/unexpected token '?}'?/i, "There is a } here that nothing opened, or something is unfinished just before it."],
  [/unexpected token '?\)'?/i, "There is a ) here that nothing opened, or something is missing just before it."],
  [/unexpected identifier|unexpected string|unexpected number|unexpected token/i, "JavaScript didn't expect this here. Look just before it for a missing comma, bracket, quote or dot."],
  [/is not defined|can't find variable/i, "JavaScript doesn't know this name. Check the spelling and capitals, or put quotes around it if you meant it as text."],
  [/before initialization/i, "This variable is used before the line that makes it. Move that line up."],
  [/is not a function/i, "This isn't a command that value has. Check the spelling after the dot."],
  [/of undefined|of null|is undefined|is null/i, "The code looked inside something that is empty. Check that the item before the dot really exists."],
  [/is not iterable/i, "for...of needs a list to walk through. Check the name after the word of."],
  [/call stack/i, "A function keeps calling itself and never stops."],
];

export function explainJavaScript({ status, message, line }) {
  const rule = RULES.find(([pattern]) => pattern.test(message));
  const fallback = "Something on this line could not be read. Look for a missing quote, bracket or comma here, or on the line just above.";
  return {
    title: status === "syntax" ? "The ink smudged" : "The lock stuck halfway",
    help: (line ? `Line ${line}: ` : "") + (rule ? rule[1] : fallback),
    original: message,
  };
}
