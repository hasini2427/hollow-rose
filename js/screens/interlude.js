// interlude.js
// The short dark screen after each clue: something happens in the house,
// and then the player is told where to go next.

import { playBreath, playKnock } from "../audio.js";
import { ROOMS } from "../data/rooms.js";
import { BEATS } from "../data/story.js";
import { openDialog } from "../parts/dialog.js";
import { jumpScare } from "../parts/scare.js";
import { nextRoom } from "../progress.js";
import { state } from "../state.js";
import { showScreen } from "./router.js";

export async function showInterlude(roomId) {
  const beat = BEATS[state.solved.length - 1];
  const next = nextRoom(roomId);

  if (beat.scare) await jumpScare();
  else if (state.solved.length % 2) playKnock();
  else playBreath();

  let hint = "There is another lock in this room.";
  let label = "Keep searching";
  if (!next) {
    hint = "Four people are waiting for you.";
    label = "Name the culprit";
  } else if (next !== roomId) {
    hint = ROOMS[next].tease;
    label = `Go to ${ROOMS[next].name.replace("The", "the")}`;
  }

  const dialog = openDialog({
    label: "Something happens in the house",
    className: "interlude",
    html: `
      <p>${beat.text}</p>
      <p>${hint}</p>
      <div class="row">
        <button class="button" id="next">${label}</button>
        ${next === roomId ? "" : '<button class="button button-quiet" id="to-map">Back to the map</button>'}
      </div>`,
  });
  const go = (screen, details) => {
    dialog.close();
    showScreen(screen, details);
  };
  dialog.querySelector("#next").addEventListener("click", () => {
    if (!next) go("accuse");
    else if (next === roomId) dialog.close();
    else go("room", { roomId: next });
  });
  dialog.querySelector("#to-map")?.addEventListener("click", () => go("map"));
}
