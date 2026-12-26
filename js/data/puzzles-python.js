// puzzles-python.js
// East Wing: the Nursery and the Library. See puzzles.js for how a puzzle works.

export const PYTHON_PUZZLES = {
  toybox: {
    title: "The Toy Box",
    language: "python",
    topic: "Variables and print",
    lesson: [
      "A <strong>variable</strong> is a labelled box that keeps a value for later. Write the label, an equals sign, then the value. Words go inside quotes.",
      "<code>print()</code> shows something on the screen. You can join words together with <code>+</code>.",
    ],
    example: 'flower = "rose"\nprint("A red " + flower)',
    exampleOutput: "A red rose",
    task: 'The toy box opens for its owner. Make a variable called <code>name</code> that holds <code>"Odette"</code>, then use it to print exactly: <code>Open, Odette</code>',
    starter: "# Speak to the toy box here\n",
    hints: [
      'Start with the box and its label: <code>name = "Odette"</code>. The quotes tell Python it is a word.',
      'Print two pieces joined together: the word <code>"Open, "</code> (notice the space at the end) and your variable. The variable has no quotes.',
    ],
    solution: 'name = "Odette"\nprint("Open, " + name)',
    check({ output, vars }) {
      if (vars.name === undefined) return "The lock found no variable called name. Make one that holds Odette's name.";
      if (vars.name !== "Odette") return `Your variable name holds "${vars.name}". The box only knows "Odette", with a capital O.`;
      if (output.trim() === "") return "Your variable is right, but nothing was printed. The box is listening for print().";
      if (output.trim() !== "Open, Odette") return "The box heard something else. Compare your output with Open, Odette. Check the comma, the space and the capitals.";
      return "";
    },
    clue: {
      title: "A note in the toy box",
      text: "“Follow the lilac ribbon.” It is written on the back of a doll's dress pattern.",
    },
  },

  clock: {
    title: "The Cuckoo Clock",
    language: "python",
    topic: "Whole division // and remainder %",
    lesson: [
      "<code>//</code> divides and throws away the leftovers. <code>%</code> does the opposite: it keeps <em>only</em> the leftovers.",
      "Together they split a big number into parts. There are 60 minutes in an hour, so dividing by 60 gives the hours, and the leftovers are the minutes.",
    ],
    example: 'total = 135\nhours = total // 60\nminutes = total % 60\nprint(f"{hours}:{minutes}")',
    exampleOutput: "2:15",
    exampleNote: "The f before the quotes lets you put variables inside curly brackets.",
    task: "The clock stopped <code>1427</code> minutes after midnight. Work out <code>hours</code> and <code>minutes</code>, then print the time like this: <code>hours:minutes</code>",
    starter: "total = 1427\n\n# Work out hours and minutes, then print the time\n",
    hints: [
      "How many full hours fit into 1427 minutes? Use <code>//</code> with 60 and save the answer in <code>hours</code>.",
      'The minutes are what is left over: <code>total % 60</code>. Then print both with a colon between them, using <code>f"{hours}:{minutes}"</code>.',
    ],
    solution: 'total = 1427\nhours = total // 60\nminutes = total % 60\nprint(f"{hours}:{minutes}")',
    check({ output, vars }) {
      if (vars.hours === undefined || vars.minutes === undefined) return "The clock needs two variables, called hours and minutes.";
      if (vars.hours !== 23) return `The hour hand points to ${vars.hours}. Use // to count only the full hours in 1427 minutes.`;
      if (vars.minutes !== 47) return `The minute hand points to ${vars.minutes}. Use % to keep only the minutes left over.`;
      if (output.replace(/\s/g, "") !== "23:47") return "Your sums are right. Now print the two numbers with a colon between them.";
      return "";
    },
    clue: {
      title: "The stopped clock",
      text: "The clock stopped the moment the power died: 23:47.",
    },
  },

  ledger: {
    title: "The Guest Ledger",
    language: "python",
    topic: "Loops and if",
    lesson: [
      "A <strong>for loop</strong> does the same thing for every item in a list. The lines that belong to the loop are pushed in with four spaces.",
      "An <strong>if</strong> only runs its lines when the question is true. Put one inside a loop to pick out the items you want.",
    ],
    example: 'roses = [("red", 12), ("white", 3)]\n\nfor colour, amount in roses:\n    if amount > 10:\n        print(colour)',
    exampleOutput: "red",
    task: "Print the name of everyone who left before 23:00. The ledger writes times as numbers: <code>2215</code> means 22:15, and it keeps counting past 2400 for the next day.",
    starter: 'guests = [\n    ("Clementine Ash", 3130),\n    ("Dr. Crane", 2215),\n    ("Mr. Finch", 2420),\n]\n\n# Look at every guest and print who left before 2300\n',
    hints: [
      "Start the loop with <code>for name, left in guests:</code> and press Enter. Each time round, <code>name</code> and <code>left</code> hold the next guest.",
      "Inside the loop, ask <code>if left &lt; 2300:</code>. Inside the if, pushed in once more, print the name.",
    ],
    solution: 'guests = [\n    ("Clementine Ash", 3130),\n    ("Dr. Crane", 2215),\n    ("Mr. Finch", 2420),\n]\n\nfor name, left in guests:\n    if left < 2300:\n        print(name)',
    check({ output }) {
      const names = output.trim().split("\n").map((line) => line.trim()).filter(Boolean);
      if (names.length === 0) return "The ledger stayed silent. Print the name of each guest who left before 2300.";
      if (names.length > 1) return `You printed ${names.length} lines, but only one guest left before 2300. Check your if.`;
      if (names[0] !== "Dr. Crane") return `The ledger says ${names[0]} is not the answer. Print only the name, and only when the time is less than 2300.`;
      return "";
    },
    clue: {
      title: "The guest ledger",
      text: "Dr. Crane signed out at 22:15, long before the power died. He is cleared.",
    },
  },

  will: {
    title: "The Sealed Will",
    language: "python",
    topic: "Functions and return",
    lesson: [
      "A <strong>function</strong> is a small machine. You give it something, and it gives an answer back with <code>return</code>.",
      "<code>else</code> covers every case the <code>if</code> did not. <code>&gt;=</code> means “this or more”.",
    ],
    example: 'def door(key):\n    if key == 7:\n        return "open"\n    else:\n        return "shut"\n\nprint(door(7))',
    exampleOutput: "open",
    task: 'Write a function <code>inherit(age)</code>. It returns <code>"Odette"</code> if the age is 18 or more. Otherwise it returns <code>"nobody"</code>.',
    starter: "def inherit(age):\n    # Who inherits the house at this age?\n    pass\n",
    probes: ["inherit(17)", "inherit(18)", "inherit(30)", "inherit(5)"],
    hints: [
      "Replace <code>pass</code> with a question: <code>if age &gt;= 18:</code>. The line after it is pushed in and returns <code>\"Odette\"</code>.",
      "Then write <code>else:</code> level with the if, and return <code>\"nobody\"</code> inside it. Use <code>return</code>, not <code>print</code>.",
    ],
    solution: 'def inherit(age):\n    if age >= 18:\n        return "Odette"\n    else:\n        return "nobody"',
    check({ probes }) {
      const at = (age) => probes[`inherit(${age})`];
      if ([5, 17, 18, 30].every((age) => at(age) == null)) return "inherit gave nothing back. Make sure it is called inherit, takes one age, and uses return.";
      if (at(30) !== "Odette") return `At age 30 your function returned ${JSON.stringify(at(30) ?? null)}. It should return "Odette".`;
      if (at(18) !== "Odette") return "At exactly 18 Odette should already inherit. Use >= and not just >.";
      if (at(17) !== "nobody" || at(5) !== "nobody") return `At age 17 your function returned ${JSON.stringify(at(17) ?? null)}. It should return "nobody".`;
      return "";
    },
    clue: {
      title: "The sealed will",
      text: "Odette was 17. If she never turns 18, nobody inherits. Sybil gains nothing if Odette is gone, so she has no motive.",
    },
  },
};
