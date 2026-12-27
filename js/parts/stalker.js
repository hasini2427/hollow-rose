// stalker.js
// The doll moves when your candle is not on her, and each time she is closer.
// Find her when she is close, and she jumps out (once in each room).

import { playBreath, playKnock } from "../audio.js";
import { save, state } from "../state.js";
import { canScare, jumpScare } from "./scare.js";

const MOVE_EVERY = 5000;                 // milliseconds
const SIZES = [1, 1.4, 1.9, 2.5];        // how big she is after each move
const CLOSE = 2;                         // from this move on, she can jump out

export function startStalker(scene, roomId) {
  const doll = scene.querySelector(".thing-doll");
  let moves = 0;
  let lastMove = Date.now();

  // The top of the candle in the player's hand, which is where the light is.
  function lightPosition() {
    const candle = scene.querySelector(".hand-candle").getBoundingClientRect();
    return { x: candle.left + candle.width / 2, y: candle.top };
  }

  function lightIsOnHer() {
    const { x, y } = lightPosition();
    const box = doll.getBoundingClientRect();
    return x > box.left - 30 && x < box.right + 30 && y > box.top && y < box.bottom;
  }

  function placeDoll(step, x) {
    doll.style.setProperty("--grow", SIZES[step]);
    if (x) {
      doll.style.setProperty("--x", `${x}%`);
      doll.style.setProperty("--px", `${x}%`);
    }
    doll.classList.toggle("is-angry", step >= CLOSE);
  }

  function moveCloser() {
    lastMove = Date.now();
    if (moves >= SIZES.length - 1) return;
    moves += 1;
    // She always appears on the dark side of the room.
    const room = scene.getBoundingClientRect();
    const lightIsLeft = lightPosition().x < room.left + room.width / 2;
    placeDoll(moves, lightIsLeft ? 66 + Math.random() * 16 : 18 + Math.random() * 16);
    if (moves < CLOSE) playKnock();
    else playBreath();
  }

  async function jumpOut() {
    state.scared.push(roomId);
    save();
    moves = 0;
    placeDoll(0);
    await jumpScare();
    lastMove = Date.now();
  }

  const timer = setInterval(() => {
    if (!scene.isConnected) return clearInterval(timer);   // the player left the room
    if (document.hidden || document.querySelector("dialog")) {
      lastMove = Date.now();                               // she waits while you read
      return;
    }
    if (lightIsOnHer()) {
      if (moves >= CLOSE && canScare() && !state.scared.includes(roomId)) jumpOut();
      return;
    }
    if (Date.now() - lastMove > MOVE_EVERY) moveCloser();
  }, 200);
}
