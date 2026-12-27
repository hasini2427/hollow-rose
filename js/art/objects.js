// objects.js
// Small SVG drawings for the rooms and menus. art("clock") returns the clock.

import { dollSVG } from "./doll.js";
import { photoSVG } from "./photo.js";
import { portraitSVG } from "./portraits.js";

const svg = (width, height, content, name = "") =>
  `<svg viewBox="0 0 ${width} ${height}" class="art ${name}" aria-hidden="true" focusable="false">${content}</svg>`;

const DRAWINGS = {
  toybox: () => svg(240, 180, `
    <ellipse cx="120" cy="170" rx="108" ry="9" fill="#0d0408" opacity=".5"/>
    <circle cx="64" cy="50" r="24" fill="#b98a70"/><circle cx="46" cy="30" r="10" fill="#b98a70"/><circle cx="82" cy="30" r="10" fill="#b98a70"/>
    <circle cx="56" cy="46" r="3" fill="#2a0e1b"/><circle cx="72" cy="46" r="3" fill="#2a0e1b"/><ellipse cx="64" cy="56" rx="7" ry="5" fill="#e2c3ab"/>
    <path d="M20 74 Q120 34 220 74 L220 92 L20 92Z" fill="#a34a68" stroke="#4a1530" stroke-width="4"/>
    <rect x="24" y="90" width="192" height="76" rx="5" fill="#c98a94" stroke="#4a1530" stroke-width="4"/>
    <g fill="#e9bfc2">${[48, 82, 158, 192].map((x) => `<path d="M${x} 108l12 20-12 20-12-20z"/>`).join("")}</g>
    <path d="M24 98 H216" stroke="#f7eae3" stroke-width="6" stroke-dasharray="1 9" stroke-linecap="round"/>
    <rect x="104" y="82" width="32" height="38" rx="5" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/>
    <circle cx="120" cy="97" r="5" fill="#3a1a0a"/><path d="M118 98h4l2 13h-8z" fill="#3a1a0a"/>`),

  clock: () => svg(150, 230, `
    <path d="M46 150 V206 M104 150 V218" stroke="#e8b45a" stroke-width="3"/>
    <path d="M40 200h12l-3 22h-6z M98 206h12l-3 20h-6z" fill="#8a5a3a"/>
    <path d="M75 6 L142 62 L128 70 V152 Q75 172 22 152 V70 L8 62Z" fill="#6d3a2e" stroke="#2f1410" stroke-width="4" stroke-linejoin="round"/>
    <path d="M75 6 L142 62 M75 6 L8 62" stroke="#a8674e" stroke-width="7" stroke-linecap="round"/>
    <path d="M58 60 V40 Q75 22 92 40 V60Z" fill="#250d0b" stroke="#a8674e" stroke-width="3"/>
    <path d="M66 56 q4-14 14-10 l9 2-8 4q0 8-8 8z" fill="#b9a0d6"/>
    <circle cx="75" cy="108" r="34" fill="#f4e3dc" stroke="#e8b45a" stroke-width="5"/>
    <g fill="#4a1f45"><circle cx="75" cy="81" r="2.6"/><circle cx="75" cy="135" r="2.6"/><circle cx="48" cy="108" r="2.6"/><circle cx="102" cy="108" r="2.6"/></g>
    <path d="M75 108 L73 90 M75 108 L52 101" stroke="#2a0e1b" stroke-width="4" stroke-linecap="round"/><circle cx="75" cy="108" r="4" fill="#9b1f45"/>
    <g fill="#9b1f45"><circle cx="24" cy="74" r="8"/><circle cx="126" cy="74" r="8"/></g>`),

  portrait: () => portraitSVG("sybil", `<path d="M112 150 l26 -8 8 30 -30 6z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/><path d="M118 156 l18-5 M120 163 l18-5" stroke="#4a1f45" stroke-width="1.6"/>`),

  window: () => svg(180, 230, `
    <path d="M20 226 V90 Q20 14 90 10 Q160 14 160 90 V226Z" fill="#2b2547" stroke="#8a5a6a" stroke-width="8"/>
    <circle cx="112" cy="72" r="20" fill="#f4e3dc" opacity=".85"/><circle cx="104" cy="66" r="18" fill="#2b2547"/>
    <path d="M90 12 V224 M22 120 H158" stroke="#8a5a6a" stroke-width="6"/>
    <path d="M4 10 Q50 26 40 110 Q36 180 6 226Z M176 10 Q130 26 140 110 Q144 180 174 226Z" fill="#7a2a4c"/>
    <path d="M4 10 H176" stroke="#e8b45a" stroke-width="7" stroke-linecap="round"/>`),

  horse: () => svg(250, 210, `
    <path d="M18 172 Q125 226 232 172" fill="none" stroke="#c9974a" stroke-width="11" stroke-linecap="round"/>
    <path d="M80 130 L62 186 M100 132 L104 194 M160 130 L152 194 M176 126 L196 184" stroke="#cdb5ad" stroke-width="13" stroke-linecap="round"/>
    <path d="M70 92 Q120 76 168 86 L182 42 Q206 26 228 62 L230 76 L204 74 Q198 130 166 138 Q110 148 76 136 Q56 118 70 92Z" fill="#e8d3cb" stroke="#7b4358" stroke-width="3"/>
    <path d="M186 40 Q160 48 162 90 Q174 70 190 62Z" fill="#6b4e8c"/><path d="M72 96 Q34 96 40 146 Q58 134 74 120Z" fill="#6b4e8c"/>
    <path d="M104 82 Q126 98 150 84 L154 114 Q126 124 102 114Z" fill="#9b1f45"/><circle cx="207" cy="54" r="4" fill="#2a0e1b"/>
    <path d="M190 74 L228 66" stroke="#e8b45a" stroke-width="4"/>`),

  // ---- Library ----
  ledger: () => svg(160, 200, `
    <path d="M74 96h12v84h-12z" fill="#a0634a"/><path d="M40 192q40-26 80 0z" fill="#a0634a"/>
    <path d="M20 84 L140 84 L150 104 H10Z" fill="#b5745a"/>
    <path d="M80 80 Q50 58 14 70 V20 Q50 8 80 30Z" fill="#f4e3dc" stroke="#7a4d14" stroke-width="3"/><path d="M80 80 Q110 58 146 70 V20 Q110 8 80 30Z" fill="#fff6ef" stroke="#7a4d14" stroke-width="3"/>
    <path d="M24 32q22-6 44 6M24 44q22-6 44 6M24 56q22-6 44 6M92 38q22-12 44-6M92 50q22-12 44-6M92 62q22-12 44-6" fill="none" stroke="#7b4358" stroke-width="2.4"/>
    <path d="M118 10 L146 -2" stroke="#b9a0d6" stroke-width="5" stroke-linecap="round"/>`),
  will: () => svg(170, 170, `
    <rect x="6" y="6" width="158" height="158" rx="10" fill="#54415f" stroke="#e8b45a" stroke-width="5"/><rect x="22" y="22" width="126" height="126" rx="4" fill="#1c0a12"/>
    <path d="M44 58 h84 v66 h-84z" fill="#f4e3dc"/><rect x="36" y="48" width="100" height="16" rx="8" fill="#e2c9b4"/><rect x="36" y="116" width="100" height="16" rx="8" fill="#e2c9b4"/>
    <path d="M56 76h60M56 87h60M56 98h36" stroke="#7b4358" stroke-width="3"/><path d="M106 98v24M112 98v22" stroke="#b9a0d6" stroke-width="5"/><circle cx="109" cy="100" r="12" fill="#9b1f45"/><circle cx="109" cy="100" r="7" fill="none" stroke="#e7a3b0" stroke-width="2"/>`),
  bag: () => svg(190, 150, `
    <ellipse cx="95" cy="142" rx="86" ry="7" fill="#0d0408" opacity=".5"/><path d="M66 48 Q66 12 95 12 Q124 12 124 48" fill="none" stroke="#7a4538" stroke-width="9"/>
    <path d="M22 62 Q95 26 168 62 L178 136 H12Z" fill="#7d4840" stroke="#2f1410" stroke-width="4"/><path d="M22 62 Q95 40 168 62" fill="none" stroke="#e8b45a" stroke-width="7"/><rect x="86" y="46" width="18" height="16" rx="3" fill="#e8b45a"/>
    <circle cx="95" cy="98" r="21" fill="#f4e3dc"/><path d="M95 86v24M83 98h24" stroke="#9b1f45" stroke-width="7"/><path d="M130 44l26-12 8 24-20 6z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/>`),
  bookshelf: () => svg(260, 300, `
    <path d="M6 24 Q130 -14 254 24 V296 H6Z" fill="#5a2f2a" stroke="#2f1410" stroke-width="5"/>
    ${[36, 100, 164, 228].map((y, row) => `<rect x="20" y="${y}" width="220" height="54" fill="#250d0b"/>${Array.from({ length: 13 }, (_, i) => {
      const height = 32 + ((i * 7 + row * 5) % 5) * 4;
      return `<rect x="${24 + i * 16.5}" y="${y + 54 - height}" width="13" height="${height}" fill="${["#9b1f45", "#6b4e8c", "#b98a3e", "#7a4660", "#c98a94"][(i + row * 2) % 5]}"/>`;
    }).join("")}`).join("")}`),

  // ---- Mirror Hall ----
  mirror: () => svg(180, 280, `
    <ellipse cx="90" cy="146" rx="80" ry="124" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/><ellipse cx="90" cy="146" rx="66" ry="110" fill="#8f86a8"/>
    <path d="M44 92 Q60 54 100 50 M40 122 Q44 104 52 94" fill="none" stroke="#efe6f5" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <text x="90" y="162" text-anchor="middle" font-family="Courier New, monospace" font-size="34" font-weight="bold" fill="#f7f0fb">23:??</text><path d="M62 172 v22 M88 172 v34 M112 172 v16" stroke="#f7f0fb" stroke-width="3" opacity=".6"/>
    <circle cx="90" cy="22" r="17" fill="#9b1f45"/><path d="M90 12a10 10 0 1 1-8 16M90 17a5 5 0 1 1-4 8" fill="none" stroke="#e7a3b0" stroke-width="2.4"/><circle cx="66" cy="28" r="8" fill="#c98a94"/><circle cx="114" cy="28" r="8" fill="#c98a94"/>`),
  sidemirror: () => svg(100, 180, `<ellipse cx="50" cy="90" rx="46" ry="84" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/><ellipse cx="50" cy="90" rx="37" ry="74" fill="#6d6488"/><path d="M28 60 Q36 36 54 30" fill="none" stroke="#efe6f5" stroke-width="4" opacity=".5"/>`),
  doorlog: () => svg(150, 190, `
    <rect x="6" y="6" width="138" height="178" rx="10" fill="#4a3030" stroke="#e8b45a" stroke-width="5"/><rect x="22" y="24" width="106" height="66" rx="4" fill="#12060c"/>
    <path d="M32 40h50M32 54h70M32 68h40" stroke="#b9a0d6" stroke-width="5"/>
    ${[1, 2, 3, 4].map((n) => `<circle cx="${12 + n * 25}" cy="116" r="9" fill="${n === 4 ? "#e8b45a" : "#2c1220"}" stroke="#c98a94" stroke-width="2"/>`).join("")}
    <circle cx="75" cy="154" r="15" fill="#e8b45a"/><circle cx="75" cy="150" r="4" fill="#3a1a0a"/><path d="M73 152h4l2 11h-8z" fill="#3a1a0a"/><path d="M112 184v6M38 184v6" stroke="#9b1f45" stroke-width="5"/>`),
  handmirror: () => svg(140, 200, `
    <path d="M66 110h10v72h-10z" fill="#a0634a"/><path d="M34 194q37-24 74 0z" fill="#a0634a"/><ellipse cx="70" cy="108" rx="64" ry="14" fill="#8a5a4a"/><path d="M8 110 q8 16 16 2 q8 16 16 3 q8 16 15 3 q8 16 15 2 q8 14 16 0 q8 14 16 -1 q8 14 15 -3 q8 12 15 -8 Q70 126 8 110Z" fill="#f7eae3"/>
    <g transform="rotate(38 70 70)"><rect x="63" y="66" width="13" height="50" rx="6" fill="#e8b45a"/><ellipse cx="70" cy="42" rx="29" ry="33" fill="#e8b45a"/><ellipse cx="70" cy="42" rx="22" ry="26" fill="#a59cc0"/></g>
    <path d="M20 88l34 4-4 16-34-3z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/>`),
  chandelier: () => svg(200, 110, `<path d="M100 0V40M100 44 Q50 90 24 58M100 44 Q150 90 176 58M100 44 Q80 96 62 72M100 44 Q120 96 138 72" fill="none" stroke="#e8b45a" stroke-width="5"/><g fill="#f4e3dc">${[24, 62, 138, 176].map((x) => `<rect x="${x - 4}" y="${x < 30 || x > 170 ? 34 : 48}" width="8" height="24"/>`).join("")}</g><g fill="#fffaf5">${[40, 60, 80, 100, 120, 140, 160].map((x) => `<circle cx="${x}" cy="${96 - Math.abs(100 - x) / 5}" r="4"/>`).join("")}</g>`),

  // ---- Music Room ----
  piano: () => svg(260, 220, `
    <ellipse cx="130" cy="210" rx="124" ry="8" fill="#0d0408" opacity=".5"/><path d="M22 130h14v78h-14zM224 130h14v78h-14z" fill="#2a0e1b"/><rect x="14" y="20" width="232" height="126" rx="5" fill="#3a1524" stroke="#8a5a3a" stroke-width="4"/><rect x="36" y="140" width="188" height="56" fill="#2a0e1b"/>
    <rect x="6" y="108" width="248" height="26" fill="#f4e3dc" stroke="#8a5a3a" stroke-width="3"/><path d="M${Array.from({ length: 13 }, (_, i) => `${24 + i * 18} 108v26`).join("M")}" stroke="#c9aba4" stroke-width="1.5"/><path d="M${[0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((i) => `${24 + i * 18} 109v15`).join("M")}" stroke="#1c0a12" stroke-width="9"/>
    <path d="M92 48 h76 v50 h-76z" fill="#fff6ef"/><path d="M100 62h60M100 70h60M100 78h60M100 86h60" stroke="#c98a94" stroke-width="1.5"/><path d="M112 76v-14M130 84v-14M148 72v-14" stroke="#2a0e1b" stroke-width="2.4"/><g fill="#2a0e1b"><circle cx="109" cy="76" r="4"/><circle cx="127" cy="84" r="4"/><circle cx="145" cy="72" r="4"/></g>
    <path d="M42 20v-14h8v14M210 20v-14h8v14" fill="#f4e3dc"/>`),
  phonograph: () => svg(170, 220, `
    <path d="M40 168h12v44h-12zM118 168h12v44h-12z" fill="#a0634a"/><rect x="24" y="124" width="122" height="48" rx="4" fill="#7a4538" stroke="#2f1410" stroke-width="4"/>
    <ellipse cx="82" cy="122" rx="50" ry="10" fill="#160711"/><ellipse cx="82" cy="122" rx="14" ry="3" fill="#9b1f45"/>
    <path d="M124 118 Q132 88 104 72" fill="none" stroke="#e8b45a" stroke-width="8"/><path d="M108 78 Q86 70 40 88 Q12 48 44 10 Q80 38 112 62Z" fill="#c9974a" stroke="#7a4d14" stroke-width="3"/><ellipse cx="38" cy="48" rx="17" ry="41" transform="rotate(8 38 48)" fill="#6d3a2e" stroke="#e8b45a" stroke-width="4"/>
    <path d="M146 146h14v-14" fill="none" stroke="#e8b45a" stroke-width="5"/>`),
  metronome: () => svg(90, 130, `<path d="M0 112h90v10h-90z" fill="#8a5a4a"/><path d="M34 8h22l20 104h-62z" fill="#6d3a2e" stroke="#2f1410" stroke-width="3"/><path d="M36 26h18l10 62h-38z" fill="#f4e3dc"/><path d="M45 92L64 14" stroke="#7a4d14" stroke-width="4"/><path d="M52 42l12 3-4 14-12-3z" fill="#e8b45a"/><path d="M56 100l28-6 3 18h-30z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/>`),

  // ---- Dressing Room ----
  wardrobe: () => svg(220, 300, `
    <ellipse cx="110" cy="292" rx="100" ry="7" fill="#0d0408" opacity=".5"/><path d="M8 40 Q110 -22 212 40 V56 H8Z" fill="#7a4538" stroke="#2f1410" stroke-width="4"/><rect x="16" y="54" width="188" height="230" fill="#a34a68" stroke="#4a1530" stroke-width="5"/>
    <path d="M110 56V282" stroke="#4a1530" stroke-width="5"/><g fill="none" stroke="#e9bfc2" stroke-width="3"><rect x="30" y="72" width="66" height="196" rx="33"/><rect x="124" y="72" width="66" height="196" rx="33"/></g>
    <circle cx="100" cy="172" r="6" fill="#e8b45a"/><circle cx="120" cy="172" r="6" fill="#e8b45a"/><path d="M63 120l12 18-12 18-12-18zM157 120l12 18-12 18-12-18z" fill="#e9bfc2"/>`),
  photo: () => svg(150, 140, `<rect x="4" y="16" width="142" height="120" rx="4" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/><rect x="15" y="26" width="120" height="100" fill="#efe2d6"/><svg x="15" y="26" width="120" height="100" opacity=".3" color="#9a8f94">${photoSVG()}</svg><path d="M75 2 L50 18M75 2L100 18" stroke="#e8b45a" stroke-width="3"/>`),
  photoClear: () => svg(150, 140, `<rect x="4" y="16" width="142" height="120" rx="4" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/><svg x="15" y="26" width="120" height="100" color="plum">${photoSVG()}</svg><path d="M75 2 L50 18M75 2L100 18" stroke="#e8b45a" stroke-width="3"/>`),
  vanity: () => svg(180, 200, `
    <ellipse cx="90" cy="54" rx="46" ry="50" fill="#e8b45a"/><ellipse cx="90" cy="54" rx="37" ry="41" fill="#8f86a8"/><path d="M66 48Q70 28 88 22" fill="none" stroke="#efe6f5" stroke-width="4" opacity=".7"/>
    <path d="M22 122h10l-4 72h-8zM148 122h10l2 72h-8z" fill="#a0634a"/><rect x="8" y="104" width="164" height="36" rx="5" fill="#a34a68" stroke="#4a1530" stroke-width="4"/><circle cx="60" cy="122" r="4" fill="#e8b45a"/><circle cx="120" cy="122" r="4" fill="#e8b45a"/>
    <path d="M126 82h26v22h-26z" fill="#b9a0d6" stroke="#6b4e8c" stroke-width="2"/><rect x="134" y="72" width="10" height="10" fill="#e8b45a"/><circle cx="139" cy="67" r="6" fill="#9b1f45"/><path d="M112 92l22 6-4 12-24-4z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/>`),
  dressform: () => svg(140, 280, `<path d="M66 170h8v90h-8z" fill="#7a4538"/><path d="M36 270q34-24 68 0z" fill="#7a4538"/><path d="M62 10h16v22h-16z" fill="#e2c9b4"/><path d="M40 40Q70 26 100 40L94 104H46Z" fill="#b9a0d6"/><path d="M46 100h48L128 220q-58 18-116 0Z" fill="#cdb7e2"/><path d="M12 220q58 18 116 0" fill="none" stroke="#f7eae3" stroke-width="13" stroke-dasharray="1 14" stroke-linecap="round"/><path d="M70 104l-16-9v18zM70 104l16-9v18z" fill="#9b1f45"/>`),

  // ---- Attic ----
  planks: () => svg(240, 240, `<rect x="14" y="8" width="212" height="224" fill="#12060c"/>${[..."ETTEDO"].map((letter, i) => `<g transform="rotate(${[-2, 1, -1, 2, -1, 1][i]} ${34 + i * 35} 120)"><rect x="${18 + i * 35}" y="6" width="31" height="228" fill="${i % 2 ? "#8a5a44" : "#7a4d3a"}" stroke="#3a1a14" stroke-width="2.5"/><circle cx="${33 + i * 35}" cy="22" r="3" fill="#2a0e1b"/><circle cx="${33 + i * 35}" cy="218" r="3" fill="#2a0e1b"/><text x="${33 + i * 35}" y="130" text-anchor="middle" font-family="Courier New, monospace" font-size="26" font-weight="bold" fill="#f4e3dc">${letter}</text></g>`).join("")}`),
  hiddenDoor: () => svg(240, 240, `<rect x="14" y="6" width="212" height="228" fill="#7a4d3a"/><path d="M60 234V92Q60 34 120 34Q180 34 180 92V234Z" fill="#12060c" stroke="#e8b45a" stroke-width="6"/><path d="M60 234V92Q60 40 108 35L92 74V234Z" fill="#9b1f45" stroke="#4a1530" stroke-width="3"/><circle cx="82" cy="152" r="5" fill="#e8b45a"/><path d="M118 210q12-20 30 0z" fill="#e8b45a" opacity=".35"/><path d="M130 178v30" stroke="#f4e3dc" stroke-width="7"/><path d="M196 40q-14 22 0 46q10 26-4 50" fill="none" stroke="#b9a0d6" stroke-width="7"/>`),
  dollhouse: () => svg(210, 230, `
    <ellipse cx="105" cy="224" rx="98" ry="6" fill="#0d0408" opacity=".5"/><path d="M4 92 L105 10 L206 92Z" fill="#5a1f3e" stroke="#e9bfc2" stroke-width="4"/><path d="M22 86L105 20L188 86" fill="none" stroke="#f7eae3" stroke-width="6" stroke-dasharray="1 11" stroke-linecap="round"/>
    <rect x="18" y="92" width="174" height="128" fill="#c98a94" stroke="#4a1530" stroke-width="4"/><path d="M18 156H192" stroke="#4a1530" stroke-width="4"/>
    <g fill="#e8b45a" stroke="#4a1530" stroke-width="3"><rect x="34" y="106" width="32" height="36"/><rect x="89" y="106" width="32" height="36"/><rect x="144" y="106" width="32" height="36"/><rect x="34" y="170" width="32" height="34"/><rect x="144" y="170" width="32" height="34"/></g>
    <path d="M86 220V186Q86 166 105 166Q124 166 124 186V220Z" fill="#1c0a12" stroke="#4a1530" stroke-width="3" stroke-dasharray="5 4"/><path d="M50 106v36M34 124h32M105 106v36M89 124h32M160 106v36M144 124h32" stroke="#4a1530" stroke-width="2.4"/>`),
  suitcase: () => svg(190, 140, `<ellipse cx="95" cy="133" rx="88" ry="6" fill="#0d0408" opacity=".5"/><path d="M72 28V14h46v14" fill="none" stroke="#5a2f2a" stroke-width="8"/><rect x="10" y="26" width="170" height="104" rx="10" fill="#8a5a6a" stroke="#4a1530" stroke-width="4"/><path d="M42 28v100M148 28v100" stroke="#5a2f2a" stroke-width="10"/><g fill="#e8b45a"><rect x="35" y="64" width="14" height="16"/><rect x="141" y="64" width="14" height="16"/></g><text x="95" y="92" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-style="italic" fill="#f4e3dc">O.V.</text><path d="M112 10l34 6-5 26-34-7z" fill="#f4e3dc" stroke="#c98a94" stroke-width="2"/>`),
  roundwindow: () => svg(140, 140, `<circle cx="70" cy="70" r="60" fill="#2b2547" stroke="#8a5a6a" stroke-width="11"/><circle cx="86" cy="54" r="15" fill="#f4e3dc" opacity=".85"/><path d="M70 12v116M12 70h116" stroke="#8a5a6a" stroke-width="6"/>`),
  cobweb: () => svg(150, 120, `<path d="M0 0L150 10M0 0L110 74M0 0L30 120M44 3Q42 20 32 22Q24 36 11 44M88 6Q84 40 66 45Q50 70 21 84M124 9Q118 52 92 62Q74 96 27 108" fill="none" stroke="#d8c3cb" stroke-width="2" opacity=".7"/>`),

  // ---- menus ----
  doll: () => dollSVG("full"),

  // ---- the trading section ----
  coins: () => svg(170, 130, `<ellipse cx="85" cy="122" rx="78" ry="7" fill="#0d0408" opacity=".5"/><g fill="#e8b45a" stroke="#7a4d14" stroke-width="3">
    ${[[42, 6], [85, 9], [128, 4]].map(([x, count]) => Array.from({ length: count }, (_, i) => `<path d="M${x - 24} ${108 - i * 11}v8a24 7 0 0 0 48 0v-8z"/><ellipse cx="${x}" cy="${108 - i * 11}" rx="24" ry="7" fill="#f3cf82"/>`).join("")).join("")}</g>`),
  safe: () => svg(230, 230, `<ellipse cx="115" cy="222" rx="104" ry="7" fill="#0d0408" opacity=".5"/><path d="M30 204h30v16h-30zM170 204h30v16h-30z" fill="#2b1722"/>
    <rect x="12" y="10" width="206" height="198" rx="12" fill="#4a3a5c" stroke="#1f1428" stroke-width="5"/><rect x="32" y="30" width="166" height="158" rx="8" fill="#5f4b76" stroke="#e8b45a" stroke-width="4"/>
    <circle cx="96" cy="108" r="36" fill="#2b2038" stroke="#e8b45a" stroke-width="6"/><circle cx="96" cy="108" r="9" fill="#e8b45a"/><path d="M96 78v14M96 124v14M66 108h14M112 108h14" stroke="#f4e3dc" stroke-width="4"/>
    <path d="M160 82v52" stroke="#e8b45a" stroke-width="10" stroke-linecap="round"/><path d="M198 58h14v26h-14zM198 134h14v26h-14z" fill="#e8b45a"/>`),
  scales: () => svg(220, 210, `<ellipse cx="110" cy="202" rx="62" ry="6" fill="#0d0408" opacity=".5"/><path d="M66 184h88v14h-88z" fill="#8a5a3a" stroke="#3a1a0a" stroke-width="3"/>
    <path d="M110 26V186M28 56Q110 26 192 56" fill="none" stroke="#e8b45a" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="24" r="10" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/>
    <path d="M30 56L6 128h48zM190 56l-24 72h48z" fill="none" stroke="#f3cf82" stroke-width="2.5"/><path d="M2 128h56q-6 24-28 24T2 128zM162 128h56q-6 24-28 24t-28-24z" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/>`),
  ticker: () => svg(170, 240, `<ellipse cx="85" cy="232" rx="58" ry="6" fill="#0d0408" opacity=".5"/><path d="M62 130h46l12 98h-70z" fill="#6d3a2e" stroke="#2f1410" stroke-width="4"/>
    <path d="M28 128Q28 24 85 24t57 104z" fill="#b9a0d6" opacity=".35" stroke="#e9dff5" stroke-width="4"/><circle cx="85" cy="90" r="24" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/><path d="M85 74v32M69 90h32" stroke="#7a4d14" stroke-width="4"/>
    <rect x="20" y="122" width="130" height="16" rx="5" fill="#8a5a3a" stroke="#2f1410" stroke-width="3"/><path d="M34 112q-22 30-10 60t-8 48" fill="none" stroke="#f4e3dc" stroke-width="13"/><path d="M33 118q-20 28-8 54t-7 44" fill="none" stroke="#9b1f45" stroke-width="3" stroke-dasharray="7 5"/>`),
  bell: () => svg(130, 150, `<path d="M65 4v24" stroke="#e8b45a" stroke-width="7"/><path d="M65 22c34 0 34 52 44 84H21c10-32 10-84 44-84z" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/><path d="M44 44q-6 24-9 48" stroke="#fbe6b4" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="14" y="104" width="102" height="13" rx="6" fill="#c98f3c" stroke="#7a4d14" stroke-width="3"/><circle cx="65" cy="129" r="11" fill="#7a4d14"/>`),
  hourglass: () => svg(110, 180, `<ellipse cx="55" cy="174" rx="46" ry="5" fill="#0d0408" opacity=".5"/><path d="M22 20Q22 66 50 88 22 110 22 158h66q0-48-28-70 28-22 28-68z" fill="#e9dff5" opacity=".5" stroke="#f4e3dc" stroke-width="4"/><path d="M34 48h42q-6 22-21 34-15-12-21-34zM28 156q4-26 27-34 23 8 27 34z" fill="#d39aa3"/><path d="M8 8h94v14H8zM8 156h94v14H8z" fill="#8a5a3a" stroke="#3a1a0a" stroke-width="3"/>`),
  moneybag: () => svg(150, 160, `<ellipse cx="75" cy="152" rx="64" ry="7" fill="#0d0408" opacity=".5"/><path d="M52 14q22 12 46 0l-10 34q56 30 50 78-3 24-63 24t-63-24q-6-48 50-78z" fill="#b98a70" stroke="#4a2a1c" stroke-width="4" stroke-linejoin="round"/><path d="M56 48q19 9 38 0" stroke="#b9a0d6" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="75" cy="102" r="22" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/><path d="M75 90l9 12-9 12-9-12z" fill="#7a4d14"/>`),
  candelabra: () => svg(170, 290, `<ellipse cx="85" cy="282" rx="52" ry="6" fill="#0d0408" opacity=".5"/><path d="M85 110V262M28 104Q28 156 85 156t57-52" fill="none" stroke="#e8b45a" stroke-width="8"/><path d="M44 278q8-24 41-24t41 24z" fill="#e8b45a" stroke="#7a4d14" stroke-width="3"/>
    ${[28, 85, 142].map((x) => `<rect x="${x - 9}" y="54" width="18" height="50" rx="3" fill="#f4e3dc"/><path d="M${x} 16q13 18 6 30-6 8-12 0-7-12 6-30z" fill="#e8b45a"/><path d="M${x - 15} 102h30v9h-30z" fill="#c98f3c"/>`).join("")}`),
  chartboard: () => svg(300, 190, `<rect x="5" y="5" width="290" height="180" rx="6" fill="#2c1220" stroke="#e8b45a" stroke-width="9"/><path d="M22 60H278M22 100H278M22 140H278" stroke="#6b4a5c" stroke-width="2"/>
    ${[[46, 118, 40, 1], [82, 96, 34, 1], [118, 88, 30, 0], [154, 64, 44, 1], [190, 58, 38, 0], [226, 76, 40, 0], [258, 50, 60, 1]].map(([x, y, h, up]) => `<path d="M${x} ${y - 12}v${h + 24}" stroke="${up ? "#f3cf82" : "#b9a0d6"}" stroke-width="3"/><rect x="${x - 10}" y="${y}" width="20" height="${h}" fill="${up ? "#2c1220" : "#b9a0d6"}" stroke="${up ? "#f3cf82" : "#b9a0d6"}" stroke-width="3"/>`).join("")}`),

  candle: () => svg(60, 130, `
    <g class="flame"><path d="M30 4 Q46 30 40 44 Q36 54 30 54 Q24 54 20 44 Q14 30 30 4Z" fill="#e8b45a"/><path d="M30 24 Q38 38 35 46 Q30 52 25 46 Q22 38 30 24Z" fill="#fff3d0"/></g>
    <path d="M30 50 V62" stroke="#2a0e1b" stroke-width="3"/>
    <path d="M18 62 Q30 56 42 62 V118 H18Z" fill="#f4e3dc"/><path d="M18 62 Q22 80 18 90 M42 62 Q36 76 42 84" fill="none" stroke="#d9b9b0" stroke-width="3"/>
    <path d="M4 116 H56 Q52 128 30 128 Q8 128 4 116Z" fill="#b98a3e"/>`),

  flame: () => svg(32, 44, `<path d="M16 2 Q30 22 26 34 Q22 42 16 42 Q10 42 6 34 Q2 22 16 2Z" fill="#e8b45a"/><path d="M16 20 Q22 30 19 36 Q16 39 13 36 Q10 30 16 20Z" fill="#fff3d0"/>`),
  smoke: () => svg(32, 44, `<path d="M16 42 Q8 34 16 26 Q24 18 14 8" fill="none" stroke="#9a7f8c" stroke-width="3" stroke-linecap="round"/>`),
  rose: () => svg(48, 48, `<circle cx="24" cy="22" r="17" fill="#9b1f45"/><path d="M24 11a11 11 0 1 1-9 17M24 17a5 5 0 1 1-4 8" fill="none" stroke="#e7a3b0" stroke-width="2.4" stroke-linecap="round"/><path d="M8 34q-6 8 4 11 6-2 6-8zM40 34q6 8-4 11-6-2-6-8z" fill="#54614a"/>`),
  bow: () => svg(120, 60, `<g fill="#b9a0d6" stroke="#6b4e8c" stroke-width="2.5" stroke-linejoin="round"><path d="M56 32 L40 58 L54 52 L60 36 L66 52 L80 58 L64 32Z"/><path d="M60 26C42 0 8 2 10 26c2 22 34 20 50 0zM60 26c18-26 52-24 50 0-2 22-34 20-50 0z"/><ellipse cx="60" cy="27" rx="9" ry="11"/></g>`),
  star: () => svg(48, 48, `<path d="M24 3l6.2 13.4 14.6 1.8-10.8 10 2.9 14.5L24 35.4 11.1 42.7 14 28.2 3.2 18.2l14.6-1.8z" fill="#f0c063" stroke="#8a5a1a" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 10l3.6 8.4" stroke="#fff5d8" stroke-width="3" stroke-linecap="round"/>`),
  lock: () => svg(32, 40, `<path d="M8 18 V12 a8 8 0 0 1 16 0 V18" fill="none" stroke="#e8b45a" stroke-width="4"/><rect x="3" y="17" width="26" height="21" rx="4" fill="#e8b45a"/><circle cx="16" cy="26" r="3" fill="#3a1a0a"/><path d="M14.5 27h3l1 7h-5z" fill="#3a1a0a"/>`),
};

export function art(name) {
  return DRAWINGS[name]();
}
