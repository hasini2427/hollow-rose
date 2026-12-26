// main.js
// The starting point. It connects the screens together and shows the first one.

import { startEyeTracking } from "./art/doll.js";
import { registerScreen, showScreen } from "./screens/router.js";
import { accuseScreen } from "./screens/accuse.js";
import { endingScreen } from "./screens/ending.js";
import { titleScreen } from "./screens/title.js";
import { mapScreen } from "./screens/map.js";
import { roomScreen } from "./screens/room.js";

registerScreen("title", titleScreen);
registerScreen("map", mapScreen);
registerScreen("room", roomScreen);
registerScreen("accuse", accuseScreen);
registerScreen("ending", endingScreen);

startEyeTracking();
showScreen("title");
