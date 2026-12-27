// doll.js
// The porcelain doll, drawn as SVG, and the code that makes her eyes follow you.

let dollCount = 0;

const PEARLS = [[176, 372], [183, 378], [191, 382], [200, 383], [209, 382], [217, 378], [224, 372]];

// Returns the doll as SVG text.
// view: "bust" (title screen), "face" (close-up), "full" (standing) or "scare".
const VIEWS = { bust: "0 0 400 560", face: "60 128 280 230", full: "0 0 400 800", scare: "60 100 280 270" };

// Her other face: empty eyes, an open mouth and broken porcelain.
// It stays hidden until CSS shows it (see .doll-scary in scare.css).
const scaryFace = (id) => `
  <g class="doll-scary">
    <defs>
      <radialGradient id="${id}-dead" cx="50%" cy="36%" r="62%"><stop offset="0" stop-color="#d8cbca"/><stop offset=".5" stop-color="#8f7a80"/><stop offset="1" stop-color="#2b1722"/></radialGradient>
      <radialGradient id="${id}-hole"><stop offset="0" stop-color="#000"/><stop offset=".68" stop-color="#050103"/><stop offset="1" stop-color="#3a1f2c" stop-opacity="0"/></radialGradient>
    </defs>
    <path d="M200 92 C262 92 304 138 300 208 C300 280 252 362 200 366 C148 362 100 280 100 208 C96 138 138 92 200 92Z" fill="url(#${id}-dead)"/>
    <!-- hollow cheeks -->
    <path d="M108 244 Q122 262 150 276 Q160 320 182 356 Q122 330 108 244Z M292 244 Q278 262 250 276 Q240 320 218 356 Q278 330 292 244Z" fill="#1c0a12" opacity=".5"/>
    <!-- eyes: deep holes, each with one tiny light far inside -->
    <ellipse cx="150" cy="212" rx="50" ry="46" fill="url(#${id}-hole)"/><ellipse cx="250" cy="212" rx="50" ry="46" fill="url(#${id}-hole)"/>
    <circle cx="153" cy="214" r="2.8" fill="#fff"/><circle cx="247" cy="214" r="2.8" fill="#fff"/>
    <path d="M138 250 Q134 276 139 300 M150 254 Q149 270 151 284 M262 250 Q266 280 261 308 M249 254 Q250 268 248 278" fill="none" stroke="#050103" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
    <path d="M194 250 l-4 14 M206 250 l4 14" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/>
    <!-- the mouth has dropped open -->
    <path d="M160 272 Q200 256 240 272 Q240 348 200 354 Q160 348 160 272Z" fill="#050103" stroke="#3a0f1e" stroke-width="3"/>
    <path d="M172 272 l4.0 13 l4.0 -13Z M181 272 l4.5 9 l4.5 -9Z M191 272 l4.0 17 l4.0 -17Z M200 272 l4.5 10 l4.5 -10Z M210 272 l4.0 14 l4.0 -14Z M219 272 l4.0 8 l4.0 -8Z M176 347 l4.0 -9 l4.0 9Z M185 347 l4.5 -15 l4.5 15Z M195 347 l4.0 -8 l4.0 8Z M204 347 l4.5 -13 l4.5 13Z M214 347 l4.0 -9 l4.0 9Z" fill="#cfc0b6"/>
    <!-- cracks -->
    <path d="M206 96 L192 126 L210 150 L196 172 L204 190 M192 126 L170 136 M210 150 L228 158 M300 226 L276 244 L284 268 L262 296 L268 318 M276 244 L258 250 M101 228 L122 256 L112 280 L132 304 M122 256 L140 262" fill="none" stroke="#12060c" stroke-width="2" stroke-linejoin="round"/>
  </g>`;

export function dollSVG(view = "bust") {
  // Gradients need unique ids because several dolls can be on the page at once.
  const id = `doll${++dollCount}`;

  return `
<svg class="doll" viewBox="${VIEWS[view]}" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${id}-skin" cx="42%" cy="38%" r="72%">
      <stop offset="0" stop-color="#fff6ef"/><stop offset=".6" stop-color="#f3d9d0"/><stop offset="1" stop-color="#b98a90"/>
    </radialGradient>
    <radialGradient id="${id}-blush"><stop offset="0" stop-color="#d4627c" stop-opacity=".6"/><stop offset="1" stop-color="#d4627c" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-iris" cy="65%"><stop offset="0" stop-color="#d9c6f0"/><stop offset=".6" stop-color="#8d6fb5"/><stop offset="1" stop-color="#3d2452"/></radialGradient>
    <linearGradient id="${id}-hair" x2="0" y2="1"><stop offset="0" stop-color="#5a2c40"/><stop offset="1" stop-color="#260d1a"/></linearGradient>
    <linearGradient id="${id}-dress" x2="0" y2="1"><stop offset="0" stop-color="#7a2a4c"/><stop offset="1" stop-color="#32102a"/></linearGradient>
    <clipPath id="${id}-left"><path d="M124 214 Q152 178 182 214 Q154 240 124 214Z"/></clipPath>
    <clipPath id="${id}-right"><path d="M218 214 Q248 178 276 214 Q246 240 218 214Z"/></clipPath>
  </defs>

  <!-- hair behind the head -->
  <path d="M200 58 C96 52 66 140 76 232 C60 262 58 330 84 378 C104 398 120 396 126 404 L274 404 C280 396 296 398 316 378 C342 330 340 262 324 232 C334 140 304 52 200 58Z" fill="url(#${id}-hair)"/>

  <!-- shoes and skirt, only seen when she stands -->
  ${view === "full" ? `
    <path d="M150 740 h34 v36 q-22 14 -46 4z M216 740 h34 l12 40 q-24 10 -46 -4z" fill="#1c0a12"/>
    <path d="M100 540 Q60 660 26 748 Q200 780 374 748 Q340 660 300 540Z" fill="#4a1530"/>
    <path d="M140 560 L104 752 M200 560 V764 M260 560 L296 752" stroke="#250a1c" stroke-width="4" opacity=".6"/>
    <path d="M28 746 Q200 778 372 746" fill="none" stroke="#f4e3dc" stroke-width="16" stroke-dasharray="1 17" stroke-linecap="round"/>` : ""}

  <!-- dress and puffed sleeves -->
  <path d="M132 402 C70 398 34 448 40 520 Q50 560 86 562 L314 562 Q350 560 360 520 C366 448 330 398 268 402Z" fill="url(#${id}-dress)"/>
  <path d="M96 420 Q80 480 90 560 M304 420 Q320 480 310 560" stroke="#250a1c" stroke-width="3" fill="none" opacity=".6"/>
  <path d="M168 440 V560 M232 440 V560" stroke="#c98a94" stroke-width="2" stroke-dasharray="3 6" fill="none"/>
  <g fill="#f4e3dc"><circle cx="200" cy="486" r="5"/><circle cx="200" cy="514" r="5"/><circle cx="200" cy="542" r="5"/></g>

  <!-- neck and lace collar -->
  <path d="M174 320 L172 396 Q200 414 228 396 L226 320Z" fill="#dcb3ad"/>
  <path d="M122 402 Q200 372 278 402 Q292 414 276 430 Q262 444 248 432 Q236 452 220 440 Q210 460 200 460 Q190 460 180 440 Q164 452 152 432 Q138 444 124 430 Q108 414 122 402Z" fill="#f7eae3" stroke="#c98a94" stroke-width="2"/>
  <g fill="none" stroke="#c98a94" stroke-width="1.5"><circle cx="138" cy="417" r="5"/><circle cx="164" cy="419" r="5"/><circle cx="236" cy="419" r="5"/><circle cx="262" cy="417" r="5"/></g>
  <!-- shadow under the chin, then pearls -->
  <path d="M174 330 Q200 366 226 330 L226 344 Q200 384 174 344Z" fill="#7b4358" opacity=".35"/>
  <g fill="#fffaf5" stroke="#cfb0ad" stroke-width="1">${PEARLS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6"/>`).join("")}</g>
  <!-- rose brooch -->
  <circle cx="200" cy="432" r="17" fill="#9b1f45"/><path d="M200 421a11 11 0 1 1-9 17M200 427a5 5 0 1 1-4 8" fill="none" stroke="#e7a3b0" stroke-width="2.4" stroke-linecap="round"/>

  <!-- face -->
  <path d="M200 92 C262 92 304 138 300 208 C298 272 254 332 200 340 C146 332 102 272 100 208 C96 138 138 92 200 92Z" fill="url(#${id}-skin)"/>
  <ellipse cx="136" cy="256" rx="32" ry="24" fill="url(#${id}-blush)"/><ellipse cx="264" cy="256" rx="32" ry="24" fill="url(#${id}-blush)"/>

  <!-- eyes: the group .doll-iris is what moves -->
  <path d="M116 216 Q152 168 190 216 Q154 246 116 216Z M210 216 Q248 168 284 216 Q246 246 210 216Z" fill="#7b4358" opacity=".3"/>
  <g class="doll-eye" clip-path="url(#${id}-left)">
    <path d="M124 214 Q152 178 182 214 Q154 240 124 214Z" fill="#fff8f4"/>
    <g class="doll-iris"><circle cx="153" cy="210" r="16" fill="url(#${id}-iris)"/><circle cx="153" cy="210" r="7.5" fill="#160711"/><circle cx="147" cy="204" r="4" fill="#fff"/></g>
  </g>
  <g class="doll-eye" clip-path="url(#${id}-right)">
    <path d="M218 214 Q248 178 276 214 Q246 240 218 214Z" fill="#fff8f4"/>
    <g class="doll-iris"><circle cx="247" cy="210" r="16" fill="url(#${id}-iris)"/><circle cx="247" cy="210" r="7.5" fill="#160711"/><circle cx="241" cy="204" r="4" fill="#fff"/></g>
  </g>
  <g fill="none" stroke="#2a0e1b" stroke-linecap="round">
    <path d="M122 215 Q152 176 184 215 M216 215 Q248 176 278 215" stroke-width="4.5"/>
    <path d="M125 208 L114 200 M133 200 L124 189 M143 194 L138 182 M275 208 L286 200 M267 200 L276 189 M257 194 L262 182" stroke-width="2.6"/>
    <path d="M128 226 L122 233 M140 232 L137 240 M272 226 L278 233 M260 232 L263 240" stroke-width="1.6"/>
    <path d="M126 168 Q150 154 176 166 M224 166 Q250 154 274 168" stroke-width="3" stroke="#5a2c40"/>
  </g>

  <!-- nose, lips and a hairline crack in the porcelain -->
  <path d="M193 256 Q200 262 207 256" fill="none" stroke="#b07a7f" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M178 290 Q189 280 200 287 Q211 280 222 290 Q200 312 178 290Z" fill="#9b1f45"/><path d="M178 290 Q200 295 222 290" fill="none" stroke="#5c0f28" stroke-width="1.8"/>
  <path d="M299 232 L281 243 L289 258 L275 275 M281 243 L268 239" fill="none" stroke="#7b4358" stroke-width="1.7" stroke-linejoin="round" opacity=".8"/>

  ${view === "full" || view === "scare" ? scaryFace(id) : ""}

  <!-- fringe and ringlets in front -->
  <path d="M200 80 C140 74 92 122 96 214 C108 176 118 150 146 136 C166 128 188 120 200 104 C212 120 234 128 254 136 C282 150 292 176 304 214 C308 122 260 74 200 80Z" fill="url(#${id}-hair)"/>
  <g fill="none" stroke="#6d3a50" stroke-width="3" stroke-linecap="round" opacity=".8">
    <path d="M112 160 Q130 118 184 98 M288 160 Q270 118 216 98"/>
  </g>
  <!-- ringlets: overlapping tilted curls down each side -->
  <g fill="url(#${id}-hair)" stroke="#7a4660" stroke-width="2">
    ${[0, 1, 2, 3, 4].map((i) => `
      <ellipse cx="${86 + i}" cy="${250 + i * 33}" rx="${29 - i * 2}" ry="20" transform="rotate(-24 ${86 + i} ${250 + i * 33})"/>
      <ellipse cx="${314 - i}" cy="${250 + i * 33}" rx="${29 - i * 2}" ry="20" transform="rotate(24 ${314 - i} ${250 + i * 33})"/>`).join("")}
  </g>

  <!-- lace headband and lilac bow -->
  <path d="M94 142 Q200 28 306 142" fill="none" stroke="#f7eae3" stroke-width="15"/>
  <path d="M94 142 Q200 28 306 142" fill="none" stroke="#f7eae3" stroke-width="25" stroke-dasharray="1 16" stroke-linecap="round"/>
  <path d="M94 142 Q200 28 306 142" fill="none" stroke="#c98a94" stroke-width="2"/>
  <g fill="#b9a0d6" stroke="#6b4e8c" stroke-width="2.5" stroke-linejoin="round">
    <path d="M190 84 L168 142 L184 134 L192 146 L202 88Z M210 84 L232 142 L216 134 L208 146 L198 88Z"/>
    <path d="M200 78 C168 34 124 40 126 78 C128 112 172 112 200 78Z M200 78 C232 34 276 40 274 78 C272 112 228 112 200 78Z"/>
    <path d="M196 78 Q166 66 144 74 M204 78 Q234 66 256 74" fill="none"/>
    <ellipse cx="200" cy="78" rx="12" ry="15"/>
  </g>
</svg>`;
}

// Turns every doll's eyes towards a point on the screen.
function lookAt(x, y) {
  document.querySelectorAll(".doll").forEach((doll) => {
    const box = doll.getBoundingClientRect();
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height * 0.4);
    const distance = Math.hypot(dx, dy) || 1;

    // The iris may move at most 11 units, or it would slide out of the eye.
    const reach = Math.min(1, distance / 260) * 11;
    const move = `translate(${(dx / distance) * reach}px, ${(dy / distance) * reach * 0.6}px)`;
    doll.querySelectorAll(".doll-iris").forEach((iris) => (iris.style.transform = move));
  });
}

export function startEyeTracking() {
  addEventListener("pointermove", (event) => lookAt(event.clientX, event.clientY));
  addEventListener("pointerdown", (event) => lookAt(event.clientX, event.clientY));

  // For keyboard players she watches whatever is focused instead.
  addEventListener("focusin", (event) => {
    if (!event.target.matches(":focus-visible")) return;
    const box = event.target.getBoundingClientRect();
    lookAt(box.left + box.width / 2, box.top + box.height / 2);
  });
}
