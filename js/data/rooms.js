// rooms.js
// Every room, and where everything stands in it. courses.js holds their order.
//
// Object positions are percentages of the room: x and y are the centre,
// w is the width. "phone" holds the position used on narrow screens.
// "tease" is the line that sends the player there from another room.

export const ROOMS = {
  nursery: {
    name: "The Nursery",
    tease: "In the nursery, the rocking horse has started to move.",
    objects: [
      { id: "toybox", name: "Toy box", art: "toybox", x: 24, y: 77, w: 23, phone: { x: 30, y: 82, w: 42 } },
      { id: "clock", name: "Cuckoo clock", art: "clock", x: 71, y: 32, w: 13, phone: { x: 76, y: 28, w: 27 } },
      { id: "sybil-nursery", name: "Portrait of Aunt Sybil", art: "portrait", x: 30, y: 29, w: 13, phone: { x: 24, y: 30, w: 27 } },
    ],
    decorations: [
      { art: "window", x: 50, y: 30, w: 17, phone: { x: 50, y: 14, w: 30 } },
      { art: "horse", x: 78, y: 74, w: 24, phone: { x: 76, y: 76, w: 40 } },
      { art: "doll", x: 53, y: 70, w: 11, phone: { x: 52, y: 56, w: 20 } },
    ],
  },
  library: {
    name: "The Library",
    tease: "A light has just come on under the library door.",
    objects: [
      { id: "ledger", name: "Guest ledger", art: "ledger", x: 42, y: 72, w: 14, phone: { x: 24, y: 83, w: 32 } },
      { id: "will", name: "Sealed will", art: "will", x: 50, y: 29, w: 13, phone: { x: 74, y: 18, w: 32 } },
      { id: "crane-library", name: "Doctor's bag", art: "bag", x: 84, y: 79, w: 15, phone: { x: 76, y: 85, w: 38 } },
    ],
    decorations: [
      { art: "bookshelf", x: 19, y: 46, w: 24, phone: { x: 27, y: 48, w: 46 } },
      { art: "window", x: 82, y: 32, w: 15, phone: { x: 24, y: 15, w: 26 } },
      { art: "doll", x: 65, y: 66, w: 10, phone: { x: 66, y: 58, w: 19 } },
    ],
  },
  mirror: {
    name: "The Mirror Hall",
    tease: "In the mirror hall, something is tapping on the glass.",
    objects: [
      { id: "mirror", name: "Fogged mirror", art: "mirror", x: 50, y: 42, w: 17, phone: { x: 52, y: 31, w: 38 } },
      { id: "doorlog", name: "Door log", art: "doorlog", x: 21, y: 38, w: 11, phone: { x: 17, y: 56, w: 28 } },
      { id: "clementine-mirror", name: "Hand mirror", art: "handmirror", x: 80, y: 75, w: 12, phone: { x: 78, y: 82, w: 30 } },
    ],
    decorations: [
      { art: "sidemirror", x: 76, y: 36, w: 9, phone: { x: 86, y: 44, w: 20 } },
      { art: "chandelier", x: 34, y: 9, w: 16, phone: { x: 20, y: 8, w: 32 } },
      { art: "doll", x: 33, y: 70, w: 10, phone: { x: 42, y: 78, w: 20 } },
    ],
  },
  music: {
    name: "The Music Room",
    tease: "One piano note is playing in the music room, again and again.",
    objects: [
      { id: "piano", name: "Piano", art: "piano", x: 26, y: 62, w: 28, phone: { x: 32, y: 66, w: 56 } },
      { id: "phonograph", name: "Phonograph", art: "phonograph", x: 61, y: 69, w: 14, phone: { x: 78, y: 82, w: 34 } },
      { id: "finch-music", name: "Metronome", art: "metronome", x: 52, y: 29, w: 8, phone: { x: 58, y: 30, w: 21 } },
    ],
    decorations: [
      { art: "window", x: 78, y: 31, w: 15, phone: { x: 24, y: 22, w: 30 } },
      { art: "doll", x: 85, y: 70, w: 10, phone: { x: 86, y: 50, w: 20 } },
    ],
  },
  dressing: {
    name: "The Dressing Room",
    tease: "In the dressing room, the wardrobe door is opening by itself.",
    objects: [
      { id: "wardrobe", name: "Wardrobe", art: "wardrobe", x: 20, y: 48, w: 24, phone: { x: 28, y: 47, w: 48 } },
      { id: "photo", name: "Faded photo", art: "photo", doneArt: "photoClear", x: 48, y: 28, w: 13, phone: { x: 76, y: 17, w: 34 } },
      { id: "sybil-dressing", name: "Perfume bottle", art: "vanity", x: 71, y: 65, w: 17, phone: { x: 74, y: 79, w: 42 } },
    ],
    decorations: [
      { art: "dressform", x: 90, y: 62, w: 11, phone: { x: 78, y: 45, w: 22 } },
      { art: "doll", x: 48, y: 71, w: 10, phone: { x: 28, y: 85, w: 18 } },
    ],
  },
  attic: {
    name: "The Attic",
    tease: "The attic stairs have come down. You did not touch them.",
    objects: [
      { id: "planks", name: "Attic planks", art: "planks", doneArt: "hiddenDoor", x: 24, y: 43, w: 24, phone: { x: 32, y: 45, w: 54 } },
      { id: "dollhouse", name: "Dollhouse", art: "dollhouse", x: 53, y: 66, w: 19, phone: { x: 27, y: 81, w: 44 } },
      { id: "clementine-attic", name: "Odette's suitcase", art: "suitcase", x: 85, y: 81, w: 16, phone: { x: 76, y: 87, w: 38 } },
    ],
    decorations: [
      { art: "cobweb", x: 6, y: 9, w: 12, phone: { x: 13, y: 7, w: 26 } },
      { art: "roundwindow", x: 62, y: 23, w: 13, phone: { x: 74, y: 16, w: 32 } },
      { art: "doll", x: 72, y: 62, w: 10, phone: { x: 76, y: 58, w: 20 } },
    ],
  },

  // ---- the trading section ----

  counting: {
    name: "The Counting Room",
    tease: "Below the stairs, someone is counting coins.",
    objects: [],
    decorations: [
      { art: "ticker", x: 19, y: 66, w: 15, phone: { x: 24, y: 62, w: 34 } },
      { art: "bell", x: 34, y: 25, w: 11, phone: { x: 24, y: 20, w: 26 } },
      { art: "scales", x: 80, y: 66, w: 19, phone: { x: 78, y: 62, w: 40 } },
      { art: "coins", x: 57, y: 80, w: 14, phone: { x: 72, y: 88, w: 32 } },
      { art: "doll", x: 45, y: 66, w: 10, phone: { x: 48, y: 76, w: 19 } },
    ],
  },
  candles: {
    name: "The Candle Room",
    tease: "Every candle in the next room has lit itself, except one.",
    objects: [],
    decorations: [
      { art: "chartboard", x: 47, y: 33, w: 27, phone: { x: 58, y: 23, w: 62 } },
      { art: "window", x: 80, y: 31, w: 14, phone: { x: 15, y: 16, w: 25 } },
      { art: "candelabra", x: 17, y: 52, w: 15, phone: { x: 21, y: 62, w: 34 } },
      { art: "hourglass", x: 82, y: 76, w: 9, phone: { x: 82, y: 80, w: 23 } },
      { art: "doll", x: 62, y: 72, w: 10, phone: { x: 55, y: 74, w: 20 } },
    ],
  },
  vault: {
    name: "The Vault",
    tease: "The vault is unlocked. It has been shut since 1987.",
    objects: [],
    decorations: [
      { art: "clock", x: 78, y: 28, w: 12, phone: { x: 82, y: 21, w: 26 } },
      { art: "safe", x: 26, y: 54, w: 24, phone: { x: 32, y: 48, w: 54 } },
      { art: "ledger", x: 82, y: 72, w: 13, phone: { x: 80, y: 66, w: 30 } },
      { art: "moneybag", x: 50, y: 81, w: 12, phone: { x: 27, y: 87, w: 28 } },
      { art: "doll", x: 64, y: 67, w: 10, phone: { x: 55, y: 78, w: 19 } },
    ],
  },
};

export const TOTAL_CLUES = 12;
