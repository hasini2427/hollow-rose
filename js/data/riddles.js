// riddles.js
// The doll asks one of these when the candle goes out.
// "answer" is the position of the right option, counting from 0.

export const RIDDLES = {
  python: [
    { code: 'print("rose" * 2)', options: ["rose2", "roserose", "rose rose"], answer: 1, why: "Multiplying a word repeats it, with no space between." },
    { code: "x = 5\nx = x + 1\nprint(x)", options: ["5", "6", "x + 1"], answer: 1, why: "Python works out x + 1 first, then puts 6 back in the box." },
    { code: "print(7 % 3)", options: ["1", "2", "2.33"], answer: 0, why: "3 fits into 7 twice, and 1 is left over." },
    { code: "print(9 // 2)", options: ["4.5", "5", "4"], answer: 2, why: "// keeps only the whole part of the answer." },
    { code: 'doll = "awake"\nprint("doll")', options: ["awake", "doll", "Nothing"], answer: 1, why: "The quotes make it the word doll, not the variable." },
    { code: 'print("1" + "3")', options: ["4", "13", "1 3"], answer: 1, why: "In quotes these are words, so + joins them." },
  ],
  javascript: [
    { code: 'console.log("5" + 1)', options: ["6", "51", "Error"], answer: 1, why: "One side is text, so + joins them." },
    { code: "let x = 2;\nx = x * 3;\nconsole.log(x)", options: ["2", "5", "6"], answer: 2, why: "2 times 3 is 6, and it goes back into x." },
    { code: 'const dolls = ["Ada", "Eve"];\nconsole.log(dolls[1])', options: ["Ada", "Eve", "undefined"], answer: 1, why: "Lists count from 0, so number 1 is the second doll." },
    { code: 'console.log("rose".length)', options: ["4", "3", "rose"], answer: 0, why: "length counts the letters: r, o, s, e." },
    { code: "console.log(3 === 4)", options: ["true", "false", "7"], answer: 1, why: "=== asks whether both sides are the same. They are not." },
    { code: 'const n = 3;\nconsole.log(`${n} keys`)', options: ["${n} keys", "n keys", "3 keys"], answer: 2, why: "Inside backticks, ${n} is replaced by its value." },
  ],
  html: [
    { code: "<p>Hush <!-- run --> now</p>", options: ["Hush run now", "Hush now", "run"], answer: 1, why: "Comments are never shown on the page." },
    { code: "<ol>\n  <li>Key</li>\n  <li>Lock</li>\n</ol>", options: ["1. Key 2. Lock", "Key Lock with dots", "ol li"], answer: 0, why: "ol is an ordered list, so it adds numbers. ul adds dots." },
    { code: ".doll { display: none; }", options: ["A faint doll", "A black doll", "No doll at all"], answer: 2, why: "display: none removes the element from the page." },
    { code: ".doll { opacity: 0; }", options: ["An invisible doll", "A solid doll", "A white doll"], answer: 0, why: "opacity runs from 0 (invisible) to 1 (solid)." },
    { code: "/* letters in the page: A B C */\ndiv {\n  display: flex;\n  flex-direction: row-reverse;\n}", options: ["A B C", "C B A", "B A C"], answer: 1, why: "row-reverse lays the row out backwards." },
  ],
};
