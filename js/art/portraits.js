// portraits.js
// The four suspects in matching gold frames. Only the person changes.

const PEOPLE = {
  sybil: `
    <path d="M30 152 Q36 118 75 118 Q114 118 120 152 Q100 171 75 171 Q50 171 30 152Z" fill="#1c0a12"/>
    <path d="M58 116 Q75 132 92 116 L90 130 Q75 140 60 130Z" fill="#f7eae3"/>
    <ellipse cx="75" cy="86" rx="22" ry="28" fill="#e6c4ba"/>
    <path d="M50 86 Q46 46 75 44 Q104 46 100 86 Q94 64 75 62 Q56 64 50 86Z" fill="#8d8390"/><circle cx="75" cy="40" r="13" fill="#8d8390"/>
    <path d="M62 84 h8 M80 84 h8 M68 103 h14" stroke="#4a1530" stroke-width="2.6" stroke-linecap="round"/>`,
  finch: `
    <path d="M28 152 Q34 118 75 118 Q116 118 122 152 Q100 171 75 171 Q50 171 28 152Z" fill="#3a2440"/>
    <path d="M62 116 L75 140 L88 116Z" fill="#f7eae3"/><path d="M75 126 l-13 -7 v14z M75 126 l13 -7 v14z" fill="#9b1f45"/>
    <ellipse cx="75" cy="86" rx="21" ry="29" fill="#e2bfae"/>
    <path d="M52 82 Q48 48 80 48 Q104 50 98 82 Q96 68 88 64 Q68 70 58 66 Q54 72 52 82Z" fill="#2f1a1c"/>
    <path d="M64 100 Q70 94 75 98 Q80 94 86 100 Q80 103 75 101 Q70 103 64 100Z" fill="#2f1a1c"/>
    <circle cx="67" cy="85" r="2.4" fill="#2a0e1b"/><circle cx="83" cy="85" r="2.4" fill="#2a0e1b"/><path d="M61 78 l10 2 M89 78 l-10 2" stroke="#2f1a1c" stroke-width="2.4"/>`,
  crane: `
    <path d="M28 152 Q34 118 75 118 Q116 118 122 152 Q100 171 75 171 Q50 171 28 152Z" fill="#d8cfc9"/>
    <path d="M62 116 L75 146 L88 116Z" fill="#54415f"/><path d="M58 120 Q54 150 70 156 M92 120 Q96 146 86 154" fill="none" stroke="#2a0e1b" stroke-width="3"/><circle cx="85" cy="156" r="5" fill="#b9a0d6"/>
    <ellipse cx="75" cy="84" rx="24" ry="30" fill="#ecccbf"/>
    <path d="M51 92 Q44 74 54 66 L56 90Z M99 92 Q106 74 96 66 L94 90Z" fill="#b9aeb4"/>
    <g fill="none" stroke="#2a0e1b" stroke-width="2.2"><circle cx="65" cy="85" r="8"/><circle cx="85" cy="85" r="8"/><path d="M73 85h4M68 104q7 3 14 0"/></g>
    <circle cx="65" cy="85" r="2" fill="#2a0e1b"/><circle cx="85" cy="85" r="2" fill="#2a0e1b"/>`,
  clementine: `
    <path d="M30 152 Q36 120 75 120 Q114 120 120 152 Q100 171 75 171 Q50 171 30 152Z" fill="#c98a94"/>
    <path d="M56 118 Q75 134 94 118 L92 130 Q75 140 58 130Z" fill="#fff6ef"/>
    <g fill="#a35f3c"><circle cx="75" cy="62" r="25"/><circle cx="51" cy="78" r="14"/><circle cx="99" cy="78" r="14"/><circle cx="49" cy="98" r="12"/><circle cx="101" cy="98" r="12"/></g>
    <ellipse cx="75" cy="88" rx="21" ry="27" fill="#f4dccb"/>
    <path d="M54 82 Q58 62 75 64 Q92 62 96 82 Q86 72 75 73 Q64 72 54 82Z" fill="#a35f3c"/>
    <circle cx="67" cy="88" r="2.6" fill="#2a0e1b"/><circle cx="83" cy="88" r="2.6" fill="#2a0e1b"/><path d="M68 102q7 5 14 0" fill="none" stroke="#9b1f45" stroke-width="2.6" stroke-linecap="round"/>`,
};

export function portraitSVG(person, note = "") {
  return `
<svg viewBox="0 0 150 190" class="art" aria-hidden="true" focusable="false">
  <ellipse cx="75" cy="98" rx="70" ry="88" fill="#e8b45a" stroke="#7a4d14" stroke-width="4"/>
  <ellipse cx="75" cy="98" rx="56" ry="73" fill="#4a1f45"/>
  ${PEOPLE[person]}
  <path d="M75 4 l-14 -2 q-6 10 14 8 q20 2 14 -8z" fill="#9b1f45"/>
  ${note}
</svg>`;
}
