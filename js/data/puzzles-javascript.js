// puzzles-javascript.js
// Centre Wing: the Mirror Hall and the Music Room. See puzzles.js for how a puzzle works.

export const JAVASCRIPT_PUZZLES = {
  mirror: {
    title: "The Fogged Mirror",
    language: "javascript",
    topic: "let, const and template literals",
    lesson: [
      "<code>const</code> makes a value that never changes. <code>let</code> makes one that can change later.",
      "A <strong>template literal</strong> is text inside backticks <code>`</code>. Anything in <code>${ }</code> is replaced by its value. <code>console.log()</code> shows the result.",
    ],
    example: 'const flower = "rose";\nlet petals = 5;\npetals = petals + 1;\nconsole.log(`One ${flower}, ${petals} petals`);',
    exampleOutput: "One rose, 6 petals",
    task: "The power died at 23:47. The attic door opened 5 minutes later. Change <code>minutes</code> by adding 5, then use a template literal to log the time as <code>hour:minutes</code>.",
    starter: "const hour = 23;\nlet minutes = 47;\n\n// Add 5 minutes, then write the time on the mirror\n",
    probes: ["hour", "minutes"],
    hints: [
      "Change the value with <code>minutes = minutes + 5;</code>. There is no <code>let</code> this time, because the variable already exists.",
      "Now log it with backticks: <code>`${hour}:${minutes}`</code>. The backtick is usually near the 1 or the Enter key.",
    ],
    solution: "const hour = 23;\nlet minutes = 47;\nminutes = minutes + 5;\nconsole.log(`${hour}:${minutes}`);",
    check({ output, probes }) {
      if (probes.hour !== 23) return "The mirror needs hour to be 23.";
      if (probes.minutes !== 52) return `minutes is ${probes.minutes ?? "missing"} at the end. Start from 47 and add 5.`;
      if (output.trim() === "") return "The sum is right, but the glass is empty. Use console.log() to show the time.";
      if (output.replace(/\s/g, "") !== "23:52") return "Your sum is right. Now log only the hour, a colon and the minutes.";
      return "";
    },
    clue: {
      title: "Writing on the mirror",
      text: "The attic door opened at 23:52, five minutes after the power cut.",
    },
  },

  doorlog: {
    title: "The Door Log",
    language: "javascript",
    topic: "Arrays of objects and filter",
    lesson: [
      "An <strong>array</strong> is a list. An <strong>object</strong> keeps several facts together, and you read one with a dot: <code>guest.name</code>.",
      "<code>filter()</code> makes a new list with only the items that pass a test. <code>===</code> asks if two things are the same.",
    ],
    example: 'const roses = [\n  { colour: "red", thorns: 9 },\n  { colour: "white", thorns: 0 },\n];\nconst safe = roses.filter((rose) => rose.thorns === 0);\nconsole.log(safe[0].colour);',
    exampleOutput: "white",
    task: 'Make a list called <code>attic</code> with only the entries whose <code>door</code> is <code>"attic"</code>. Then log the <code>key</code> of its first entry.',
    starter: 'const log = [\n  { door: "front", key: 1, time: "22:15" },\n  { door: "music room", key: 2, time: "23:38" },\n  { door: "attic", key: 4, time: "23:52" },\n  { door: "front", key: 1, time: "00:20" },\n];\n\n// Keep only the attic entries, then log the key\n',
    probes: ["attic"],
    hints: [
      'Begin with <code>const attic = log.filter((entry) =&gt; ... );</code>. Replace the dots with a question about <code>entry.door</code>.',
      'The question is <code>entry.door === "attic"</code>. Lists count from 0, so the first entry is <code>attic[0]</code>, and its key is <code>attic[0].key</code>.',
    ],
    solution: 'const log = [\n  { door: "front", key: 1, time: "22:15" },\n  { door: "music room", key: 2, time: "23:38" },\n  { door: "attic", key: 4, time: "23:52" },\n  { door: "front", key: 1, time: "00:20" },\n];\n\nconst attic = log.filter((entry) => entry.door === "attic");\nconsole.log(attic[0].key);',
    check({ output, probes }) {
      const { attic } = probes;
      if (!Array.isArray(attic)) return "The panel is looking for a list called attic, made with log.filter().";
      if (attic.length !== 1 || attic[0].door !== "attic") return `Your attic list holds ${attic.length} entries. Only the one whose door is "attic" should be left.`;
      if (output.trim() === "") return "The list is right. Now log the key of its first entry.";
      if (output.trim() !== "4") return "The list is right, but the log is not. Show only the key: attic[0].key";
      return "";
    },
    clue: {
      title: "The door log",
      text: "The log runs on its own battery. At 23:52 someone opened the attic with key 4.",
    },
  },

  piano: {
    title: "The Silent Piano",
    language: "javascript",
    topic: "Looping through an array",
    lesson: [
      "<code>for...of</code> walks through a list and hands you one item at a time. The lines between the curly brackets run once for each item.",
    ],
    example: 'const guests = ["Finch", "Crane"];\n\nfor (const guest of guests) {\n  console.log(guest);\n}',
    exampleOutput: "Finch\nCrane",
    task: "Play the tune. Loop through <code>notes</code> and log each note on its own line.",
    starter: 'const notes = ["E", "C", "A", "D", "B", "C"];\n\n// Play every note in order\n',
    probes: ["notes"],
    hints: [
      "Start with <code>for (const note of notes) {</code> and press Enter. Don't forget the closing <code>}</code>.",
      "Inside the curly brackets, log the one note you are holding: <code>console.log(note);</code>",
    ],
    solution: 'const notes = ["E", "C", "A", "D", "B", "C"];\n\nfor (const note of notes) {\n  console.log(note);\n}',
    check({ output }) {
      const played = output.split("\n").map((line) => line.trim()).filter(Boolean);
      const tune = ["E", "C", "A", "D", "B", "C"];
      if (played.length === 0) return "The piano is silent. Log each note inside a loop.";
      if (played.length === 1) return "All the notes sounded at once. Log one note each time the loop goes round.";
      if (played.join() !== tune.join()) return `You played ${played.length} lines, but the tune has 6 notes: E C A D B C. Log only the note itself.`;
      return "";
    },
    clue: {
      title: "The tape in the piano",
      text: "A battery recorder ran from 23:40 to 00:05. On the tape Mr. Finch plays and talks with Sybil the whole time. Both are cleared.",
    },
  },

  phonograph: {
    title: "The Phonograph",
    language: "javascript",
    topic: "Functions and strings",
    lesson: [
      "A <strong>function</strong> takes something in and gives an answer back with <code>return</code>.",
      "You can walk through text one letter at a time, just like a list. Commands can also be chained with dots: <code>split(\"\")</code> cuts text into letters, <code>reverse()</code> turns a list around, and <code>join(\"\")</code> glues it back together.",
    ],
    example: 'function shout(text) {\n  return text.toUpperCase() + "!";\n}\n\nconsole.log(shout("rose"));',
    exampleOutput: "ROSE!",
    task: 'The record was cut backwards. Write <code>reverseText(text)</code> so that it returns the text reversed: <code>"rose"</code> becomes <code>"esor"</code>.',
    starter: "function reverseText(text) {\n  // Return the text backwards\n}\n",
    probes: ['reverseText("rose")', 'reverseText("Odette")', 'reverseText("a b")'],
    hints: [
      "Cut the text into letters first: <code>text.split(\"\")</code> gives a list, and lists know how to <code>reverse()</code>.",
      "Chain all three with dots and return the result: split, then reverse, then join. Each one needs its round brackets.",
    ],
    solution: 'function reverseText(text) {\n  return text.split("").reverse().join("");\n}',
    check({ probes }) {
      const answers = [["rose", "esor"], ["Odette", "ettedO"], ["a b", "b a"]];
      for (const [word, expected] of answers) {
        const got = probes[`reverseText("${word}")`];
        if (got == null) return "reverseText gave nothing back. Check its name, and make sure it uses return.";
        if (got !== expected) return `reverseText("${word}") returned ${JSON.stringify(got)}, but it should return "${expected}".`;
      }
      return "";
    },
    clue: {
      title: "The voice on the record",
      text: "Played the right way round, it is Clementine's voice: “You were going to leave without me.”",
    },
  },
};
