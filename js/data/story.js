// story.js
// The words of the story: the opening letter and the four suspects.

export const LETTER = [
  "Detective,",
  "On the 13th of October, 1987, there was a sleepover at Hollow Rose. By morning my bed was empty. They told everyone I ran away. I did not run.",
  "I wired every lock in this house to obey code. If you can speak to the locks, they will tell you what they saw.",
  "Mind the doll. She only wants to show you something.",
];

export const LETTER_SIGNATURE = "Odette Vale";

export const SUSPECTS = [
  { id: "sybil", name: "Aunt Sybil", role: "Odette's guardian", detail: "She raised Odette and kept the keys to the house." },
  { id: "finch", name: "Mr. Finch", role: "Music tutor", detail: "He stayed late that night to record at the piano." },
  { id: "crane", name: "Dr. Crane", role: "Family doctor", detail: "He came to dinner and signed the guest ledger." },
  { id: "clementine", name: "Clementine Ash", role: "Best friend", detail: "She shared the nursery with Odette at the sleepover." },
];

// A statement is found by repairing the object it is hidden in.
export const STATEMENTS = {
  "sybil-nursery": {
    suspect: "sybil",
    title: "Behind the portrait",
    text: "I was in the music room with Mr. Finch until after midnight. Odette is a headstrong girl. She will come home when she is hungry.",
  },
  "crane-library": {
    suspect: "crane",
    title: "Inside the doctor's bag",
    text: "A fine dinner, and nothing out of the ordinary. I left at a quarter past ten. You may look in the ledger if you doubt me.",
  },
  "clementine-mirror": {
    suspect: "clementine",
    title: "Under the hand mirror",
    text: "I fell asleep before midnight. When I woke up her bed was empty. I never had a key to anything in that house.",
  },
  "finch-music": {
    suspect: "finch",
    title: "Folded under the metronome",
    text: "The lights failed in the middle of our recording. I went on playing by candle, and Sybil turned the pages. We heard footsteps overhead, and thought nothing of it.",
  },
  "sybil-dressing": {
    suspect: "sybil",
    title: "Beneath the perfume bottle",
    text: "There were four keys, each with its own ribbon. The fourth went missing on the night of the sleepover. I told the police it was only an attic.",
  },
  "clementine-attic": {
    suspect: "clementine",
    title: "Pinned inside Odette's suitcase",
    text: "She had a ticket for the first train. A new school, and new friends. I only wanted her to stay one more night.",
  },
};

// ---- what happens after each clue ----
// One for each clue, in the order they are found. "scare" adds a jump scare.

export const BEATS = [
  { text: "The lock clicks open. Somewhere above you, another one clicks shut." },
  { text: "She was standing behind you. She has been there since you picked up the pen.", scare: true },
  { text: "Small footsteps cross the ceiling. They stop right above your head." },
  { text: "Your candle leans to one side, as if someone had breathed on it." },
  { text: "You heard her say one word. “Closer.”", scare: true },
  { text: "Halfway. Every door behind you has been closed. You left them open." },
  { text: "There is a new line in your notebook, and it is not your handwriting. “I am not the one to be afraid of.”" },
  { text: "Someone upstairs is humming. It is the tune from the music box." },
  { text: "She was not blocking your way. She was pointing.", scare: true },
  { text: "A lilac thread is tied around your wrist. You did not tie it." },
  { text: "One lock left. The whole house has stopped creaking. It is listening." },
  { text: "That was the last lock. Downstairs, four chairs scrape across the floor." },
];

// ---- the accusation ----

export const CULPRIT = "clementine";

// Either of these clues points at Clementine and nobody else.
export const PROOF = ["photo", "phonograph"];

// Why each innocent person could not have done it, and the clue that says so.
export const ALIBIS = {
  sybil: { clue: "piano", text: "Sybil is on the tape from 23:40 to 00:05. The attic door opened at 23:52, so it could not have been her." },
  finch: { clue: "piano", text: "Mr. Finch is playing on the tape from 23:40 to 00:05. The attic door opened at 23:52, so it could not have been him." },
  crane: { clue: "ledger", text: "Dr. Crane signed out at 22:15. The attic door opened at 23:52, when he had been gone for over an hour." },
};

// ---- the ending: one page at a time ----

export const ENDING = [
  {
    title: "Clementine",
    lines: [
      "She does not deny it. She looks at the lilac ribbon in your hand for a long time.",
      "“It was just for one night. I wanted her to miss her train. That was all.”",
      "“Then the power went, and the lock jammed. In the morning it would not open. I was afraid to tell anyone. The next day I was more afraid. And then it had been a year.”",
    ],
  },
  {
    title: "The hidden room",
    lines: [
      "Behind the planks there is a narrow bed, neatly made, and a candle burned down to nothing.",
      "On the pillow lies a diary. Beside it is a pair of tiny porcelain shoes, worn through at the soles.",
    ],
  },
  {
    title: "The doll",
    lines: [
      "You think of every room you searched. She was there each time, waiting for you, before you came in.",
      "She was never chasing you. For all these years she has been leading people to the attic.",
      "You are only the first who followed.",
    ],
  },
  {
    title: "The letter",
    lines: [
      "You take Odette's letter out of your coat to put it with the diary. The handwriting is the same. The date is still yesterday's.",
      "Your thumb leaves a dark smear across her name.",
    ],
    last: "The ink on the letter is still wet.",
  },
];
