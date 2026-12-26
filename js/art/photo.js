// photo.js
// The photograph from the sleepover: Odette on the left, Clementine on the right.
// The ribbon is drawn in "currentColor", so CSS can change it with "color".

export function photoSVG() {
  return `
<svg class="photo" viewBox="0 0 240 200" role="img" aria-label="An old photograph of two girls">
  <rect width="240" height="200" fill="#fffaf2"/><rect x="12" y="12" width="216" height="160" fill="#cdb39a"/>
  <path d="M12 130 H228 V172 H12Z" fill="#a98a72"/>
  <!-- Odette -->
  <path d="M40 172 Q44 122 82 122 Q118 122 122 172Z" fill="#6b4e5c"/>
  <path d="M54 96 Q46 46 82 44 Q118 46 110 96 L112 124 H52Z" fill="#3d2430"/>
  <ellipse cx="82" cy="88" rx="22" ry="27" fill="#f0d9c8"/>
  <path d="M58 84 Q62 54 82 56 Q102 54 106 84 Q96 66 82 66 Q68 66 58 84Z" fill="#3d2430"/>
  <path d="M72 88h5M88 88h5M76 102q6 4 12 0" stroke="#3d2430" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <!-- Clementine -->
  <path d="M118 172 Q122 118 160 118 Q198 118 202 172Z" fill="#8c6f6a"/>
  <g fill="#a35f3c"><circle cx="160" cy="62" r="28"/><circle cx="134" cy="78" r="16"/><circle cx="186" cy="78" r="16"/><circle cx="132" cy="100" r="14"/><circle cx="188" cy="100" r="14"/></g>
  <ellipse cx="160" cy="84" rx="22" ry="27" fill="#f4dccb"/>
  <path d="M138 76 Q146 56 160 60 Q176 56 182 76 Q170 66 160 68 Q148 66 138 76Z" fill="#a35f3c"/>
  <path d="M149 84h5M166 84h5M153 98q7 6 14 0" stroke="#4a2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g class="ribbon" fill="currentColor" stroke="#4a1f45" stroke-width="1.5"><path d="M160 40 C146 22 128 26 130 40 C132 54 148 54 160 40Z M160 40 C174 22 192 26 190 40 C188 54 172 54 160 40Z"/><circle cx="160" cy="40" r="6"/></g>
  <text x="120" y="190" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#4a2a20">13 October 1987</text>
</svg>`;
}
