// progress.js
// Works out which rooms are open, and where the player should go next.

import { ROOMS, WINGS } from "./data/rooms.js";
import { isSolved } from "./state.js";

export const puzzlesIn = (roomId) => ROOMS[roomId].objects.filter((object) => object.kind === "puzzle");

export const isFinished = (roomId) => puzzlesIn(roomId).every((puzzle) => isSolved(puzzle.id));

// The second room of a wing opens when the first one is finished.
export function isLocked(roomId) {
  const wing = WINGS.find(({ rooms }) => rooms.includes(roomId));
  return roomId === wing.rooms[1] && !isFinished(wing.rooms[0]);
}

// Stay in this room until it is done, then take the first open one.
// Returns undefined when every room is finished.
export function nextRoom(currentRoom) {
  if (currentRoom && !isFinished(currentRoom)) return currentRoom;
  return WINGS.flatMap((wing) => wing.rooms).find((id) => !isFinished(id) && !isLocked(id));
}
