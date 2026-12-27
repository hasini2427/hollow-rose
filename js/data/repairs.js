// repairs.js
// What a star can fix in each room, in order: five repairs for five levels.
//
//   items   the things in rooms.js that are cleaned by this repair
//   walls   true if the player chooses the wallpaper
//   says    what happens afterwards

export const REPAIRS = {
  nursery: [
    { label: "Clean the window", items: ["window"], says: "Moonlight comes in. There are small handprints on the outside of the glass." },
    { label: "Mend the rocking horse", items: ["horse"], says: "It rocks twice, then stops. You had not touched it." },
    { label: "Choose new wallpaper", walls: true, says: "Under the old paper, someone had been counting the days." },
    { label: "Dust the clock and the portrait", items: ["clock", "sybil-nursery"], says: "A folded note falls out from behind Aunt Sybil. It is in your Case Book." },
    { label: "Polish the toy box", items: ["toybox"], says: "The nursery is awake again. Someone upstairs claps, slowly." },
  ],
  library: [
    { label: "Tidy the bookshelf", items: ["bookshelf"], says: "One book is warm, as if someone has just put it down." },
    { label: "Clean the window", items: ["window"], says: "In the reflection, the doll is standing closer than she is." },
    { label: "Choose new wallpaper", walls: true, says: "The old paper comes off in one long piece, like skin." },
    { label: "Clean the doctor's bag", items: ["crane-library"], says: "Inside is a statement from Dr. Crane. It is in your Case Book." },
    { label: "Restore the ledger and the will", items: ["ledger", "will"], says: "The fire lights itself. The doll does not look surprised." },
  ],
  mirror: [
    { label: "Light the chandelier", items: ["chandelier"], says: "Every candle leans the same way, towards the attic." },
    { label: "Polish the door log and the small mirror", items: ["doorlog", "sidemirror"], says: "Your reflection blinks a moment after you do." },
    { label: "Choose new wallpaper", walls: true, says: "Something scratches from behind the wall until you smooth the last corner." },
    { label: "Mend the hand mirror", items: ["clementine-mirror"], says: "Clementine hid a note under it. It is in your Case Book." },
    { label: "Wipe the great mirror", items: ["mirror"], says: "The glass is clear. There are two of you in it, and one is made of porcelain." },
  ],
  music: [
    { label: "Clean the window", items: ["window"], says: "Someone is standing on the lawn. No. It is only a coat." },
    { label: "Wind the metronome", items: ["finch-music"], says: "Tick. Tick. Mr. Finch folded a note under it. It is in your Case Book." },
    { label: "Choose new wallpaper", walls: true, says: "You hum while you work. A second voice joins in." },
    { label: "Fix the phonograph", items: ["phonograph"], says: "It plays a girl laughing. Then it plays you, a minute ago." },
    { label: "Tune the piano", items: ["piano"], says: "The last key goes down by itself and stays down." },
  ],
  dressing: [
    { label: "Mend the dress", items: ["dressform"], says: "It fits the doll exactly. It was made for a girl of seventeen." },
    { label: "Tidy the dressing table", items: ["sybil-dressing"], says: "There is a note beneath the perfume bottle. It is in your Case Book." },
    { label: "Choose new wallpaper", walls: true, says: "The scent of lavender gets stronger. So does the breathing." },
    { label: "Frame the photo", items: ["photo"], says: "Everyone in the picture is smiling, except the doll." },
    { label: "Repair the wardrobe", items: ["wardrobe"], says: "The door swings open. The coats are still moving." },
  ],
  attic: [
    { label: "Sweep away the cobwebs", items: ["cobweb"], says: "There are tiny footprints in the dust. They all lead one way." },
    { label: "Clean the round window", items: ["roundwindow"], says: "From here you can see the road. She must have watched for someone every night." },
    { label: "Choose new wallpaper", walls: true, says: "Behind it is a line of writing: I can hear you downstairs." },
    { label: "Open the suitcase", items: ["clementine-attic"], says: "It was packed for the first train. There is a note inside. It is in your Case Book." },
    { label: "Take down the planks", items: ["planks", "dollhouse"], says: "There is a door. The doll steps aside for you." },
  ],

  // ---- the trading section ----

  counting: [
    { label: "Fix the ticker machine", items: ["ticker"], says: "It prints one line: WELCOME BACK. You have never been here before." },
    { label: "Polish the market bell", items: ["bell"], says: "It rings once when you turn your back." },
    { label: "Choose new wallpaper", walls: true, says: "Behind the paper, someone has added up a very large debt." },
    { label: "Balance the scales", items: ["scales"], says: "They tip to one side. Nothing you can see is sitting on them." },
    { label: "Count the coins", items: ["coins"], says: "There is one coin more every time you count." },
  ],
  candles: [
    { label: "Light the candelabra", items: ["candelabra"], says: "The flames rise and fall like a chart." },
    { label: "Clean the window", items: ["window"], says: "It should show only earth, down here. It shows the moon." },
    { label: "Choose new wallpaper", walls: true, says: "The wall is warm where a small hand was resting." },
    { label: "Turn the hourglass", items: ["hourglass"], says: "The sand falls upwards. The doll nods." },
    { label: "Hang the great chart", items: ["chartboard"], says: "It ends at today. In pencil, someone has drawn tomorrow and rubbed it out." },
  ],
  vault: [
    { label: "Wind the clock", items: ["clock"], says: "It ticks. So does something inside the safe." },
    { label: "Dust the ledger", items: ["ledger"], says: "Your name is on the last page, with no number beside it." },
    { label: "Choose new wallpaper", walls: true, says: "You hear a coin roll across the floor and stop by your foot." },
    { label: "Mend the money bag", items: ["moneybag"], says: "It is lighter than before. The doll hides her hands." },
    { label: "Open the safe", items: ["safe"], says: "Inside is one lilac ribbon, tied around nothing." },
  ],
};

export const WALLPAPERS = { rose: "Rose stripes", lilac: "Lilac dots", midnight: "Midnight lattice" };
