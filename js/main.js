// main.js
// The starting point. It connects the screens together and shows the first one.

import { startEyeTracking } from "./art/doll.js";
import { registerScreen, showScreen } from "./screens/router.js";
import { accuseScreen } from "./screens/accuse.js";
import { endingScreen } from "./screens/ending.js";
import { sectionsScreen } from "./screens/sections.js";
import { titleScreen } from "./screens/title.js";
import { houseScreen } from "./screens/house.js";

registerScreen("title", titleScreen);
registerScreen("sections", sectionsScreen);
registerScreen("house", houseScreen);
registerScreen("accuse", accuseScreen);
registerScreen("ending", endingScreen);

startEyeTracking();
showScreen("title");
