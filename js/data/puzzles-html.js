// puzzles-html.js
// West Wing: the Dressing Room and the Attic. See puzzles.js for how a puzzle works.
//
// page(code) builds the whole web page for the live preview.

import { photoSVG } from "../art/photo.js";

const page = (styles, body) => `<!DOCTYPE html><html lang="en"><head><style>
  body { margin: 0; padding: 16px; min-height: 100vh; box-sizing: border-box; background: #f4e3dc; color: #2b0f1c; font: 18px Georgia, serif; }
  ${styles}
</style></head><body>${body}</body></html>`;

export const HTML_PUZZLES = {
  wardrobe: {
    title: "The Wardrobe",
    language: "html",
    topic: "HTML lists",
    lesson: [
      "HTML is made of <strong>tags</strong>. Most come in pairs: <code>&lt;p&gt;</code> opens and <code>&lt;/p&gt;</code> closes, with the content in between.",
      "<code>&lt;ul&gt;</code> is a list. Each thing in it goes inside its own <code>&lt;li&gt;</code>, which is short for list item.",
    ],
    example: "<ul>\n  <li>Red rose</li>\n  <li>White rose</li>\n</ul>",
    exampleOutput: "A list with two items",
    task: "Four keys hang in the wardrobe. Build one <code>&lt;ul&gt;</code> with four <code>&lt;li&gt;</code> tags that say <code>Key 1</code>, <code>Key 2</code>, <code>Key 3</code> and <code>Key 4</code>.",
    starter: "<!-- Hang the four key tags here -->\n",
    hints: [
      "Write <code>&lt;ul&gt;</code> on one line and <code>&lt;/ul&gt;</code> a few lines below. Everything else goes between them.",
      "Each tag looks like <code>&lt;li&gt;Key 1&lt;/li&gt;</code>. You need four of them, one for each key.",
    ],
    solution: "<ul>\n  <li>Key 1</li>\n  <li>Key 2</li>\n  <li>Key 3</li>\n  <li>Key 4</li>\n</ul>",
    page: (code) => page(`
      ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 14px; }
      li { padding: 10px 14px 10px 30px; background: #fff6ef; border: 1px solid #c98a94; border-left: 12px solid #cbb7ae; border-radius: 4px 20px 20px 4px; }
      li:nth-child(4) { border-left-color: #b9a0d6; }`, code),
    check({ page }) {
      const lists = page.querySelectorAll("ul");
      if (lists.length === 0) return "There is no rail to hang them on. Start with a <ul>.";
      if (lists.length > 1) return "There are too many lists. Put all four tags inside one <ul>.";
      const items = [...lists[0].children].filter((child) => child.tagName === "LI");
      if (items.length !== 4) return `Your list has ${items.length} <li> tags. The wardrobe holds four keys.`;
      const wrong = items.findIndex((item, i) => item.textContent.trim().toLowerCase().replace(/\s+/g, " ") !== `key ${i + 1}`);
      if (wrong !== -1) return `Tag number ${wrong + 1} says "${items[wrong].textContent.trim()}". It should say Key ${wrong + 1}.`;
      return "";
    },
    clue: {
      title: "The key tags",
      text: "Key 4, the attic key, is tied with a lilac ribbon.",
    },
  },

  photo: {
    title: "The Faded Photo",
    language: "css",
    topic: "CSS rules, opacity and colour",
    lesson: [
      "CSS decides how a page looks. A rule starts with a <strong>selector</strong>. <code>.rose</code> means every element with <code>class=\"rose\"</code>.",
      "Inside the curly brackets, each line is <code>property: value;</code>. <code>opacity</code> goes from 0 (invisible) to 1 (solid), and <code>color</code> takes the name of a colour.",
    ],
    example: ".rose {\n  opacity: 0.5;\n  color: crimson;\n}",
    exampleOutput: "A half-faded crimson rose",
    task: "Bring the picture back. Set the <code>opacity</code> of <code>.photo</code> to <code>1</code>, and the <code>color</code> of <code>.ribbon</code> to <code>plum</code>.",
    starter: ".photo {\n  opacity: 0.1;\n}\n\n.ribbon {\n  color: grey;\n}\n",
    hints: [
      "Both rules are already there. You only need to change the values after the colons.",
      "In <code>.photo</code>, change <code>0.1</code> to <code>1</code>. In <code>.ribbon</code>, change <code>grey</code> to <code>plum</code>. Keep the semicolons.",
    ],
    solution: ".photo {\n  opacity: 1;\n}\n\n.ribbon {\n  color: plum;\n}",
    page: (code) => page(`.photo { display: block; height: 200px; margin: auto; } ${code}`, photoSVG()),
    check({ page, styleOf }) {
      const opacity = styleOf(page.querySelector(".photo")).opacity;
      if (opacity !== "1") return `The photo is still faded: its opacity is ${opacity}. Fully solid is 1.`;
      if (styleOf(page.querySelector(".ribbon")).color !== "rgb(221, 160, 221)") return "The faces are clear, but the ribbon is the wrong colour. Set the color of .ribbon to plum.";
      return "";
    },
    clue: {
      title: "The faded photo",
      text: "It was taken on the night of the sleepover. Clementine is wearing the lilac ribbon.",
    },
  },

  planks: {
    title: "The Attic Planks",
    language: "css",
    topic: "Flexbox",
    lesson: [
      "<code>display: flex;</code> lines up everything inside a box in a row.",
      "<code>flex-direction</code> decides which way the row runs. <code>row</code> goes left to right. <code>column</code> goes downwards. Add <code>-reverse</code> to either one to turn it around.",
    ],
    example: ".roses {\n  display: flex;\n  flex-direction: column-reverse;\n}",
    exampleOutput: "Roses stacked from bottom to top",
    task: "Six planks are nailed up in the order E T T E D O. Style <code>.planks</code> so that they read <code>ODETTE</code> from left to right.",
    starter: ".planks {\n  \n}\n",
    hints: [
      "First turn on flexbox inside the rule: <code>display: flex;</code>",
      "Now read the letters from right to left. The row needs to run backwards, so set <code>flex-direction</code> to <code>row</code> with <code>-reverse</code> at the end.",
    ],
    solution: ".planks {\n  display: flex;\n  flex-direction: row-reverse;\n}",
    page: (code) => page(`
      body { background: #2c1220; }
      .planks { white-space: nowrap; }
      .planks span { display: inline-block; box-sizing: border-box; width: 38px; padding: 48px 0; margin: 2px; text-align: center; font: bold 24px "Courier New", monospace; background: #8a5a44; color: #fff1e6; border: 2px solid #4a2a20; }
      ${code}`, `<div class="planks">${[..."ETTEDO"].map((letter) => `<span>${letter}</span>`).join("")}</div>`),
    check({ page }) {
      const planks = [...page.querySelectorAll(".planks span")].map((plank) => ({ letter: plank.textContent, box: plank.getBoundingClientRect() }));
      const oneRow = planks.every((plank) => Math.abs(plank.box.top - planks[0].box.top) < 5);
      if (!oneRow) return "The planks are not standing in one row. Use a row, not a column.";
      const word = planks.sort((a, b) => a.box.left - b.box.left).map((plank) => plank.letter).join("");
      return word === "ODETTE" ? "" : `From left to right the planks read ${word}. They should read ODETTE.`;
    },
    clue: {
      title: "Behind the planks",
      text: "When the planks spell her name, they swing open. There is a hidden door in the attic wall.",
    },
  },

  dollhouse: {
    title: "The Dollhouse",
    language: "html",
    topic: "HTML and CSS together",
    lesson: [
      "An element gets its <strong>class</strong> inside the opening tag: <code>&lt;p class=\"note\"&gt;</code>. CSS finds it again with a dot: <code>.note</code>.",
      "CSS can live in the same file between <code>&lt;style&gt;</code> and <code>&lt;/style&gt;</code>. <code>background-color</code> fills an element, and <code>border-radius</code> rounds its corners.",
    ],
    example: '<style>\n  .note {\n    background-color: pink;\n    border-radius: 8px;\n  }\n</style>\n\n<p class="note">Do not wake her</p>',
    exampleOutput: "A pink note with round corners",
    task: 'The dollhouse has no door. Create a <code>&lt;button&gt;</code> with the class <code>door</code> and some text on it. Then style <code>.door</code> with any <code>background-color</code> and a <code>border-radius</code>.',
    starter: "<style>\n  \n</style>\n\n<!-- Build the door here -->\n",
    hints: [
      'Build the door first: <code>&lt;button class="door"&gt;Open&lt;/button&gt;</code>. You should see it appear in the preview.',
      "Between the style tags write a rule that starts with <code>.door {</code> and ends with <code>}</code>. Give it a <code>background-color</code> such as <code>plum</code> and a <code>border-radius</code> such as <code>20px</code>.",
    ],
    solution: '<style>\n  .door {\n    background-color: plum;\n    border-radius: 20px;\n  }\n</style>\n\n<button class="door">Open</button>',
    page: (code) => page(`
      body { display: grid; justify-items: center; align-content: end; padding-bottom: 0; background: linear-gradient(#2c1220 25%, #a34a68 25%); }
      button { min-width: 80px; min-height: 100px; font: 18px Georgia, serif; }`, code),
    check({ page, styleOf }) {
      const door = page.querySelector("button.door");
      if (!page.querySelector("button")) return "There is still no door. Add a <button>.";
      if (!door) return 'There is a button, but it needs class="door" inside its opening tag.';
      if (!door.textContent.trim()) return "The door is blank. Write some text between <button> and </button>.";

      // Compare the door with a plain button to see whether it was styled.
      const plain = page.createElement("button");
      page.body.append(plain);
      const plainColour = styleOf(plain).backgroundColor;
      plain.remove();
      if (styleOf(door).backgroundColor === plainColour) return "The door is still unpainted. Give .door a background-color.";
      if (parseFloat(styleOf(door).borderTopLeftRadius) === 0) return "The corners are still sharp. Give .door a border-radius, such as 20px.";
      return "";
    },
    clue: {
      title: "Odette's last page",
      text: "“She says it is only for one night. But the lights have gone out, and now the lock will not answer me. I have shown the doll the way. If anyone comes, she will bring them.”",
    },
  },
};
