// router.js
// Swaps what is inside <main id="app">. Each screen is a function that
// receives that element and fills it in.

const screens = {};

export function registerScreen(name, draw) {
  screens[name] = draw;
}

export function showScreen(name, details = {}) {
  const app = document.getElementById("app");
  app.className = `screen screen-${name}`;
  app.innerHTML = "";
  screens[name](app, details);
  scrollTo(0, 0);
}
