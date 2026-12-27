// courses.js
// The two sections of the game. Each has its own rooms, levels and last page.

export const COURSES = {
  code: {
    name: "The House", subject: "Learn to code", art: "dollhouse",
    detail: "Python, JavaScript, HTML and CSS. Repair Odette's home and find out who locked her away.",
    rooms: ["nursery", "library", "mirror", "music", "dressing", "attic"],
  },
  trading: {
    name: "The Vault", subject: "Learn trading", art: "safe",
    detail: "Shares, charts and risk, with pretend coins. Reopen the rooms below the house.",
    rooms: ["counting", "candles", "vault"],
    end: {
      says: "Every room below the house is open. She has left you one last page.",
      label: "Read the last page",
      title: "Paid in full",
      lines: [
        "On the last page of the ledger there is a single line in Odette's handwriting: “The house always wins, unless you know when to leave the table.”",
        "You can now read a chart, place an order, work out your risk and spot a scam. That is more than many people know when they start with real money.",
        "It does not mean you will make a profit. Most day traders lose. If you want to go on, use a free practice account for a few months, write down every trade, and never use money you need.",
        "The vault door closes softly behind you. You did not push it.",
      ],
    },
  },
};

export const courseOf = (roomId) =>
  Object.keys(COURSES).find((courseId) => COURSES[courseId].rooms.includes(roomId));
