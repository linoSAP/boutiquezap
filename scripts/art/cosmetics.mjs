import { frame, wax, WAX, shade, rng } from "./lib.mjs";

const bg = "#E7F3E8", bg2 = "#C6E3CB";
const ell = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const leaf = (x, y, rot, s = 1, c = "#2F8F58") => `<path d="M0 0 C30 -40 90 -40 120 0 C90 40 30 40 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/><path d="M0 0 L112 0" stroke="${shade(c, -0.25)}" stroke-width="3" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;
const nut = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="30" ry="22" fill="#6B4425"/><ellipse rx="22" ry="14" cx="-4" cy="-4" fill="#8A5A33"/><ellipse rx="9" ry="5" cx="-10" cy="-9" fill="#B07E52" opacity=".8"/></g>`;

export const beurreKarite = () =>
  frame({
    bg, bg2, scale: 1.06,
    shadow: { cx: 400, cy: 664, rx: 250, ry: 20 },
    defs: wax("wk", WAX.terre, 0.4) + `<clipPath id="lab"><rect x="250" y="476" width="300" height="108" rx="6"/></clipPath>`,
    body: `
    ${leaf(560, 300, -50, 1.1)}${leaf(540, 330, -20, 1.0, "#3BA568")}${leaf(250, 330, 215, 1.0)}
    <path d="M260 392 L260 626 Q260 664 300 664 L500 664 Q540 664 540 626 L540 392 Z" fill="#F3E3C4"/>
    <rect x="248" y="372" width="304" height="40" rx="12" fill="#9A6A3A"/>
    <rect x="248" y="372" width="304" height="12" rx="6" fill="#B98750"/>
    <g clip-path="url(#lab)"><rect x="250" y="476" width="300" height="108" fill="url(#wk)"/></g>
    <rect x="250" y="476" width="300" height="108" rx="6" fill="none" stroke="#5A2A14" stroke-width="4"/>
    <path d="M276 420 L276 640" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>
    ${nut(180, 640, 10)}${nut(228, 670, -20)}${nut(620, 650, 30)}${nut(572, 676, 8)}`,
  });

export const huileRicin = () => {
  const r = rng(5);
  const beans = Array.from({ length: 6 }, (_, i) => {
    const x = [190, 250, 160, 610, 570, 640][i], y = [640, 676, 700, 650, 690, 700][i];
    return `<g transform="translate(${x} ${y}) rotate(${Math.floor(r() * 180)})"><ellipse rx="26" ry="16" fill="#5A4A3F"/><path d="M-18 -4 q10 -8 20 0 M-6 6 q12 -8 24 -2 M-20 6 q6 -3 12 0" stroke="#C9B8A5" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  }).join("");
  return frame({
    bg, bg2, scale: 1.08,
    shadow: { cx: 400, cy: 692, rx: 200, ry: 18 },
    defs: wax("wr", WAX.leaf, 0.34) + `<clipPath id="lab2"><rect x="312" y="440" width="176" height="150" rx="6"/></clipPath><linearGradient id="amb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A3E0A"/><stop offset=".45" stop-color="#C56A12"/><stop offset="1" stop-color="#6B3306"/></linearGradient>`,
    body: `
    <path d="M360 150 L360 190 L440 190 L440 150 Q400 128 360 150Z" fill="#14161B"/>
    <rect x="372" y="176" width="56" height="72" fill="#1E2128"/>
    <path d="M326 246 Q300 262 298 300 L298 640 Q298 690 350 692 L450 692 Q502 690 502 640 L502 300 Q500 262 474 246 Z" fill="url(#amb)"/>
    <rect x="344" y="234" width="112" height="24" rx="6" fill="#14161B"/>
    <g clip-path="url(#lab2)"><rect x="312" y="440" width="176" height="150" fill="url(#wr)"/></g>
    <rect x="312" y="440" width="176" height="150" rx="6" fill="none" stroke="#FFF4D6" stroke-width="5"/>
    <path d="M322 300 L322 640" stroke="#FFD08A" stroke-width="12" stroke-linecap="round" opacity=".45"/>
    <path d="M400 258 V250" stroke="#14161B" stroke-width="2"/>
    ${beans}`,
  });
};

export const savonNoir = () => {
  const r = rng(9);
  const bar = (x, y, w, h, rot) => {
    const sp = Array.from({ length: 10 }, () => `<circle cx="${(r() * (w - 20) + 10 - w / 2).toFixed(0)}" cy="${(r() * (h - 16) + 8 - h / 2).toFixed(0)}" r="${(2 + r() * 3).toFixed(1)}" fill="#6E5F55" opacity=".7"/>`).join("");
    return `<g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="${-w / 2}" y="${-h / 2 + 12}" width="${w}" height="${h}" rx="30" fill="#0E0A09"/>
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="#2B211D"/>
      <rect x="${-w / 2 + 12}" y="${-h / 2 + 10}" width="${w - 24}" height="${h / 3}" rx="18" fill="#4A3A33" opacity=".7"/>${sp}</g>`;
  };
  return frame({
    bg, bg2, scale: 1.04,
    shadow: { cx: 400, cy: 640, rx: 270, ry: 22 },
    body: `
    ${leaf(190, 340, 200, 1.2)}${leaf(600, 300, -30, 1.2)}${leaf(560, 340, -60, 1.0, "#3BA568")}
    <g transform="translate(560 580)"><ellipse rx="118" ry="78" fill="#CDA45B" transform="rotate(-12)"/><ellipse rx="96" ry="58" fill="#DDB872" transform="rotate(-12)"/><g fill="#B58943"><circle cx="-30" cy="-6" r="7"/><circle cx="14" cy="10" r="7"/><circle cx="40" cy="-14" r="7"/><circle cx="-6" cy="-24" r="7"/><circle cx="-50" cy="22" r="7"/></g></g>
    ${bar(330, 600, 230, 120, -8)}
    ${bar(360, 470, 220, 118, 6)}
    ${bar(310, 346, 200, 108, -4)}`,
  });
};

export const serumVisage = () => {
  const slice = (x, y, R, c1, c2) => `<g transform="translate(${x} ${y})"><circle r="${R}" fill="${c1}"/><circle r="${R - 9}" fill="${c2}"/>${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => `<path d="M0 0 L${((R - 12) * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${((R - 12) * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="${c1}" stroke-width="3"/>`).join("")}</g>`;
  return frame({
    bg, bg2, scale: 1.08,
    shadow: { cx: 400, cy: 692, rx: 210, ry: 18 },
    defs: `<linearGradient id="srm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E8A50E"/><stop offset=".5" stop-color="#FFD54A"/><stop offset="1" stop-color="#D98F0A"/></linearGradient>`,
    body: `
    ${slice(214, 610, 78, "#F28C1C", "#FFB04A")}${slice(590, 640, 66, "#FFD84D", "#FFF1A8")}
    <path d="M400 100 Q372 100 372 130 L372 196 L428 196 L428 130 Q428 100 400 100Z" fill="#2B2B2B"/>
    <ellipse cx="400" cy="120" rx="44" ry="28" fill="#E8A50E"/>
    <ellipse cx="400" cy="108" rx="44" ry="26" fill="#2B2B2B" opacity="0"/>
    <rect x="368" y="190" width="64" height="42" fill="#3A3A3A"/>
    <path d="M330 262 Q330 232 360 232 L440 232 Q470 232 470 262 L470 650 Q470 694 428 694 L372 694 Q330 694 330 650 Z" fill="url(#srm)" opacity=".96"/>
    <rect x="344" y="402" width="112" height="140" rx="8" fill="#FFF8E1"/>
    <path d="M400 432 q-22 28 0 50 q22 -22 0 -50z" fill="#F28C1C"/>
    <rect x="360" y="498" width="80" height="8" rx="4" fill="#E8A50E"/><rect x="372" y="514" width="56" height="8" rx="4" fill="#E8A50E" opacity=".7"/>
    <path d="M352 270 L352 650" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>
    <path d="M405 718 q-9 -14 0 -26 q9 12 0 26z" fill="#FFD54A" opacity="0"/>`,
  });
};

export const packCheveux = () =>
  frame({
    bg, bg2, scale: 1.04,
    shadow: { cx: 400, cy: 664, rx: 290, ry: 20 },
    defs: wax("wp", WAX.rose, 0.32) + `<clipPath id="lbl1"><rect x="206" y="462" width="124" height="110" rx="6"/></clipPath>`,
    body: `
    <rect x="198" y="260" width="140" height="404" rx="34" fill="#2F7B8F"/>
    <rect x="224" y="206" width="88" height="60" rx="14" fill="#E8ECEF"/><rect x="236" y="170" width="64" height="44" rx="12" fill="#C7CDD2"/>
    <g clip-path="url(#lbl1)"><rect x="206" y="462" width="124" height="110" fill="url(#wp)"/></g>
    <rect x="206" y="462" width="124" height="110" rx="6" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M214 290 L214 640" stroke="#fff" stroke-opacity=".4" stroke-width="10" stroke-linecap="round"/>
    <rect x="366" y="424" width="190" height="240" rx="26" fill="#7A1B4D"/>
    <rect x="356" y="386" width="210" height="52" rx="14" fill="#F5A3C7"/><rect x="356" y="386" width="210" height="14" rx="7" fill="#FAC4DB"/>
    <rect x="388" y="506" width="126" height="86" rx="8" fill="#FFF1D0"/><path d="M450 522 q-18 22 0 40 q18 -18 0 -40z" fill="#7A1B4D"/>
    <path d="M384 450 L384 640" stroke="#fff" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(640 560) rotate(8)">
      <rect x="-26" y="-220" width="52" height="260" rx="14" fill="#1E1E24"/>
      ${[-20, -6, 8, 22].map((o, i) => `<rect x="${o - 4}" y="40" width="8" height="${120 - i * 0}" rx="4" fill="#1E1E24"/>`).join("")}
      <rect x="-26" y="-220" width="52" height="40" rx="14" fill="#E0A526"/>
    </g>`,
  });

export const gommageCafe = () => {
  const r = rng(21);
  const beans = Array.from({ length: 12 }, () => {
    const x = 120 + r() * 560, y = 600 + r() * 100, a = Math.floor(r() * 180);
    if (x > 250 && x < 560 && y < 664) return "";
    return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a})"><ellipse rx="22" ry="14" fill="#4A2A14"/><path d="M-20 0 Q0 -8 20 0" stroke="#1E0F06" stroke-width="3" fill="none"/></g>`;
  }).join("");
  return frame({
    bg, bg2, scale: 1.06,
    shadow: { cx: 400, cy: 668, rx: 270, ry: 22 },
    defs: `<linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6F4426"/><stop offset="1" stop-color="#3E2312"/></linearGradient>`,
    body: `
    <path d="M250 400 Q250 360 290 360 L510 360 Q550 360 550 400 L550 630 Q550 668 510 668 L290 668 Q250 668 250 630 Z" fill="#EADBC4"/>
    <rect x="236" y="330" width="328" height="46" rx="12" fill="#8C5A2E"/><rect x="236" y="330" width="328" height="14" rx="7" fill="#AE7842"/>
    <path d="M250 440 L550 440 L550 600 Q400 640 250 600 Z" fill="url(#gm)"/>
    <g fill="#B88A5E" opacity=".85">${Array.from({ length: 26 }, (_, i) => `<circle cx="${270 + ((i * 53) % 270)}" cy="${462 + ((i * 29) % 110)}" r="3"/>`).join("")}</g>
    <path d="M276 380 L276 650" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>
    <g transform="translate(640 530) rotate(24)"><rect x="-10" y="-190" width="20" height="150" rx="9" fill="#C08A4F"/><ellipse cx="0" cy="40" rx="40" ry="62" fill="#C08A4F"/><ellipse cx="0" cy="36" rx="30" ry="50" fill="#5A3318"/></g>
    ${beans}`,
  });
};

export const COSMETICS = { beurreKarite, huileRicin, savonNoir, serumVisage, packCheveux, gommageCafe };
