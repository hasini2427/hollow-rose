// progress.js
// Works out which levels are open and what the player should do next.
// A finished level gives one star. A repair uses one star from the same room.

import { LEVELS, levelsIn } from "./data/levels.js";
import { REPAIRS } from "./data/repairs.js";
import { ROOMS } from "./data/rooms.js";
import { isSolved, state } from "./state.js";

export const ROOM_ORDER = Object.keys(ROOMS);

export const isDone = (level) => (level.lesson ? state.lessons.includes(level.id) : isSolved(level.id));

// The first level that is not done yet. undefined when all 30 are done.
export const nextLevel = () => LEVELS.find((level) => !isDone(level));

export const isOpen = (level) => isDone(level) || level === nextLevel();

export const repairsDone = (roomId) => state.repairs[roomId] ?? 0;

// The repair the player can pay for now, if there is one.
export function nextRepair(roomId) {
  const stars = levelsIn(roomId).filter(isDone).length - repairsDone(roomId);
  return stars > 0 ? REPAIRS[roomId][repairsDone(roomId)] : undefined;
}

// The room to show first: one with a star to use, or else the next level's room.
export const currentRoom = () =>
  ROOM_ORDER.find((roomId) => nextRepair(roomId)) ?? nextLevel()?.room ?? ROOM_ORDER.at(-1);

export const isRoomOpen = (roomId) => isOpen(levelsIn(roomId)[0]);
