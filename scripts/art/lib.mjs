// Outils communs pour dessiner les illustrations vectorielles (800 x 800).
export const W = 800;

// Motif wax (pagne) : tuile de 100 x 100, 4 couleurs.
export function wax(id, [c1, c2, c3, c4], scale = 1) {
  return `<pattern id="${id}" width="100" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(${scale})">
    <rect width="100" height="100" fill="${c1}"/>
    <circle cx="50" cy="50" r="35" fill="${c2}"/>
    <circle cx="50" cy="50" r="27" fill="${c1}"/>
    <circle cx="50" cy="50" r="19" fill="${c3}"/>
    <circle cx="50" cy="50" r="8" fill="${c4}"/>
    <g fill="${c2}"><circle cx="0" cy="0" r="23"/><circle cx="100" cy="0" r="23"/><circle cx="0" cy="100" r="23"/><circle cx="100" cy="100" r="23"/></g>
    <g fill="${c1}"><circle cx="0" cy="0" r="15"/><circle cx="100" cy="0" r="15"/><circle cx="0" cy="100" r="15"/><circle cx="100" cy="100" r="15"/></g>
    <g fill="${c3}"><circle cx="0" cy="0" r="7"/><circle cx="100" cy="0" r="7"/><circle cx="0" cy="100" r="7"/><circle cx="100" cy="100" r="7"/></g>
    <g fill="${c4}"><path d="M50 -9 L58 3 L50 15 L42 3Z"/><path d="M50 85 L58 97 L50 109 L42 97Z"/><path d="M-9 50 L3 42 L15 50 L3 58Z"/><path d="M85 50 L97 42 L109 50 L97 58Z"/></g>
    <g fill="${c4}"><circle cx="25" cy="25" r="3.2"/><circle cx="75" cy="25" r="3.2"/><circle cx="25" cy="75" r="3.2"/><circle cx="75" cy="75" r="3.2"/></g>
  </pattern>`;
}

export const WAX = {
  sun: ["#0F3D2E", "#FFC72C", "#D8372B", "#FFF4D6"],
  indigo: ["#1B2A6B", "#F2A900", "#FFFFFF", "#E4572E"],
  rose: ["#7A1B4D", "#F5A3C7", "#0E7C7B", "#FFF1D0"],
  leaf: ["#0B5D3B", "#F6D55C", "#E4572E", "#FFFFFF"],
  terre: ["#5A2A14", "#E8A33D", "#2E7D5B", "#FBE9C6"],
};

// Cadre commun : fond uni, grand disque plus clair, ombre au sol.
export function frame({ bg, bg2, defs = "", body, shadow = { cx: 400, cy: 700, rx: 200, ry: 22 }, scale = 1 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
  <defs>${defs}</defs>
  <rect width="800" height="800" fill="${bg}"/>
  <circle cx="400" cy="405" r="318" fill="${bg2}"/>
  <g transform="translate(400 415) scale(${scale}) translate(-400 -415)">
  <ellipse cx="${shadow.cx}" cy="${shadow.cy}" rx="${shadow.rx}" ry="${shadow.ry}" fill="#000" opacity="0.13"/>
  ${body}
  </g>
</svg>`;
}

// Assombrit ou éclaircit une couleur hexadécimale.
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

// Petits générateurs pseudo-aléatoires reproductibles.
export function rng(seed = 1) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
