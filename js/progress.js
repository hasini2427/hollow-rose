// progress.js
// Works out which levels are open and what the player should do next.
// A finished level gives one star. A repair uses one star from the same room.
// Each section (see courses.js) moves forward on its own.

import { COURSES } from "./data/courses.js";
import { levelsIn, levelsOf } from "./data/levels.js";
import { REPAIRS } from "./data/repairs.js";
import { isSolved, state } from "./state.js";

export const isDone = (level) => (level.puzzle ? isSolved(level.id) : state.lessons.includes(level.id));

// The first level that is not done yet. undefined when the section is finished.
export const nextLevel = (courseId) => levelsOf(courseId).find((level) => !isDone(level));

export const isOpen = (level) => isDone(level) || level === nextLevel(level.course);

export const repairsDone = (roomId) => state.repairs[roomId] ?? 0;

// The repair the player can pay for now, if there is one.
export function nextRepair(roomId) {
  const stars = levelsIn(roomId).filter(isDone).length - repairsDone(roomId);
  return stars > 0 ? REPAIRS[roomId][repairsDone(roomId)] : undefined;
}

// The room to show first: one with a star to use, or else the next level's room.
export function currentRoom(courseId) {
  const { rooms } = COURSES[courseId];
  return rooms.find((roomId) => nextRepair(roomId)) ?? nextLevel(courseId)?.room ?? rooms.at(-1);
}

export const isRoomOpen = (roomId) => isOpen(levelsIn(roomId)[0]);
