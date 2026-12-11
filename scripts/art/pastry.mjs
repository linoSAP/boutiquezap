import { frame, rng, shade } from "./lib.mjs";

const bg = "#FFF0D6", bg2 = "#FFDDA6";

const ell = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;

export const gateauAnniv = () => {
  const r = rng(7);
  const sprinkles = Array.from({ length: 22 }, () => {
    const x = 245 + r() * 310, y = 292 + r() * 70, a = Math.floor(r() * 180);
    const c = ["#FFC72C", "#2E9E6B", "#4C7BE0", "#FFFFFF", "#D8372B"][Math.floor(r() * 5)];
    return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="14" height="5" rx="2.5" fill="${c}" transform="rotate(${a} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }).join("");
  return frame({
    bg, bg2, scale: 1.08,
    shadow: { cx: 400, cy: 640, rx: 270, ry: 26 },
    body: `
    ${ell(400, 604, 270, 52, "#F7E9D2")}
    ${ell(400, 596, 270, 52, "#FFF8EA")}
    <path d="M214 330 L214 560 A186 46 0 0 0 586 560 L586 330 Z" fill="#C98B4B"/>
    <path d="M214 440 L214 470 A186 46 0 0 0 586 470 L586 440 A186 46 0 0 1 214 440 Z" fill="#FFF1DC"/>
    <path d="M214 330 L214 372 A186 46 0 0 0 586 372 L586 330 Z" fill="#F4A3B6"/>
    ${ell(400, 330, 186, 50, "#F9BBC9")}
    <path d="M214 372 q14 54 34 0 q16 40 36 0 q14 70 40 0 q18 36 40 0 q14 64 42 0 q16 40 38 0 q14 58 40 0 q16 36 38 0 q10 48 30 0 L586 330 L214 330 Z" fill="#F4A3B6"/>
    ${ell(400, 330, 186, 50, "#F9BBC9")}
    ${ell(400, 330, 150, 36, "#FCD0DA")}
    ${sprinkles}
    <g>
      <rect x="318" y="222" width="14" height="82" rx="4" fill="#4C7BE0"/><rect x="318" y="238" width="14" height="10" fill="#fff" opacity=".6"/><rect x="318" y="262" width="14" height="10" fill="#fff" opacity=".6"/>
      <rect x="393" y="206" width="14" height="98" rx="4" fill="#FFC72C"/><rect x="393" y="224" width="14" height="10" fill="#fff" opacity=".6"/><rect x="393" y="250" width="14" height="10" fill="#fff" opacity=".6"/>
      <rect x="468" y="222" width="14" height="82" rx="4" fill="#2E9E6B"/><rect x="468" y="238" width="14" height="10" fill="#fff" opacity=".6"/><rect x="468" y="262" width="14" height="10" fill="#fff" opacity=".6"/>
      <path d="M325 218 q-16 -26 0 -50 q16 24 0 50z" fill="#FF8A1F"/><path d="M325 212 q-7 -14 0 -28 q7 14 0 28z" fill="#FFD84D"/>
      <path d="M400 202 q-16 -26 0 -50 q16 24 0 50z" fill="#FF8A1F"/><path d="M400 196 q-7 -14 0 -28 q7 14 0 28z" fill="#FFD84D"/>
      <path d="M475 218 q-16 -26 0 -50 q16 24 0 50z" fill="#FF8A1F"/><path d="M475 212 q-7 -14 0 -28 q7 14 0 28z" fill="#FFD84D"/>
    </g>`,
  });
};

export const pieceMontee = () => {
  const tier = (cx, top, w, h, body, trim) => `
    <path d="M${cx - w / 2} ${top} L${cx - w / 2} ${top + h} A${w / 2} ${w / 7} 0 0 0 ${cx + w / 2} ${top + h} L${cx + w / 2} ${top} Z" fill="${body}"/>
    <path d="M${cx - w / 2} ${top + h * 0.62} L${cx - w / 2} ${top + h * 0.82} A${w / 2} ${w / 7} 0 0 0 ${cx + w / 2} ${top + h * 0.82} L${cx + w / 2} ${top + h * 0.62} A${w / 2} ${w / 7} 0 0 1 ${cx - w / 2} ${top + h * 0.62} Z" fill="${trim}"/>
    ${ell(cx, top, w / 2, w / 7, shade(body, 0.45))}
    ${Array.from({ length: Math.floor(w / 34) }, (_, i) => `<circle cx="${cx - w / 2 + 22 + i * ((w - 44) / (Math.floor(w / 34) - 1))}" cy="${top + h * 0.2 + 10 + Math.sin(i * Math.PI / (Math.floor(w / 34) - 1)) * (w / 7) * 0.95}" r="5" fill="#fff" opacity=".95"/>`).join("")}`;
  const flower = (x, y, c) => `<g>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - 13}" rx="8" ry="13" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="6" fill="#FFC72C"/></g>`;
  return frame({
    bg, bg2, scale: 1.04,
    shadow: { cx: 400, cy: 668, rx: 270, ry: 24 },
    body: `
    ${ell(400, 640, 270, 40, "#F4DCB4")}
    ${ell(400, 634, 270, 40, "#FFF8EA")}
    ${tier(400, 500, 380, 130, "#FFFFFF", "#F2C94C")}
    ${tier(400, 372, 270, 112, "#FFFDF8", "#F2C94C")}
    ${tier(400, 262, 176, 96, "#FFFFFF", "#F2C94C")}
    ${flower(372, 214, "#E8445C")}${flower(428, 214, "#F59CB5")}${flower(400, 192, "#E8445C")}
    <path d="M400 160 c-18 -22 -50 0 -26 28 l26 24 l26 -24 c24 -28 -8 -50 -26 -28z" fill="#D8372B" transform="translate(0 -30) scale(1)"/>
    <g fill="#2E9E6B"><ellipse cx="344" cy="224" rx="16" ry="6" transform="rotate(-24 344 224)"/><ellipse cx="456" cy="224" rx="16" ry="6" transform="rotate(24 456 224)"/></g>`,
  });
};

export const plateauBeignets = () => {
  const r = rng(11);
  const rings = [[0, 0, 1], [92, 6, 0.0], [178, 12, 0.3]];
  const items = [];
  const place = (R, n, off) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + off;
      items.push([400 + Math.cos(a) * R, 410 + Math.sin(a) * R]);
    }
  };
  items.push([400, 410]);
  place(96, 6, 0.3);
  place(186, 12, 0.1);
  const bn = items.map(([x, y], i) => {
    const rad = 44 + r() * 5, c = ["#D9822B", "#E08E32", "#CC7420"][i % 3];
    const dots = Array.from({ length: 5 }, () => `<circle cx="${(x + (r() - 0.5) * 50).toFixed(0)}" cy="${(y + (r() - 0.5) * 50).toFixed(0)}" r="3" fill="#FFF8EA" opacity=".9"/>`).join("");
    return `<circle cx="${x.toFixed(0)}" cy="${(y + 5).toFixed(0)}" r="${rad.toFixed(0)}" fill="#8A4A12" opacity=".35"/>
      <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(0)}" fill="${c}"/>
      <ellipse cx="${(x - 12).toFixed(0)}" cy="${(y - 14).toFixed(0)}" rx="${(rad * 0.5).toFixed(0)}" ry="${(rad * 0.32).toFixed(0)}" fill="#F3B05E" opacity=".85"/>${dots}`;
  }).join("");
  return frame({
    bg, bg2,
    shadow: { cx: 400, cy: 702, rx: 250, ry: 18 },
    body: `
    <circle cx="400" cy="410" r="290" fill="#B9824B"/>
    <circle cx="400" cy="410" r="276" fill="#F6EBD9"/>
    <circle cx="400" cy="410" r="262" fill="#FFFAF0"/>
    ${bn}`,
  });
};

export const miniPizzas = () => {
  const pizza = (cx, cy, R, seed) => {
    const r = rng(seed);
    const peppers = Array.from({ length: 5 }, (_, i) => {
      const a = r() * Math.PI * 2, d = r() * R * 0.62;
      return `<circle cx="${(cx + Math.cos(a) * d).toFixed(0)}" cy="${(cy + Math.sin(a) * d).toFixed(0)}" r="${(R * 0.1).toFixed(0)}" fill="${i % 2 ? "#B3261E" : "#7A1E1E"}"/>`;
    }).join("");
    const olives = Array.from({ length: 4 }, () => {
      const a = r() * Math.PI * 2, d = r() * R * 0.6;
      const x = (cx + Math.cos(a) * d).toFixed(0), y = (cy + Math.sin(a) * d).toFixed(0);
      return `<circle cx="${x}" cy="${y}" r="${(R * 0.07).toFixed(0)}" fill="#2B2B2B"/><circle cx="${x}" cy="${y}" r="${(R * 0.025).toFixed(0)}" fill="#F1D9A8"/>`;
    }).join("");
    const greens = Array.from({ length: 4 }, () => {
      const a = r() * Math.PI * 2, d = r() * R * 0.65;
      return `<ellipse cx="${(cx + Math.cos(a) * d).toFixed(0)}" cy="${(cy + Math.sin(a) * d).toFixed(0)}" rx="${(R * 0.09).toFixed(0)}" ry="${(R * 0.05).toFixed(0)}" fill="#2E9E6B" transform="rotate(${Math.floor(r() * 180)} ${(cx + Math.cos(a) * d).toFixed(0)} ${(cy + Math.sin(a) * d).toFixed(0)})"/>`;
    }).join("");
    return `<circle cx="${cx}" cy="${cy + 6}" r="${R + 2}" fill="#000" opacity=".16"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="#D7954A"/>
      <circle cx="${cx}" cy="${cy}" r="${R - 12}" fill="#C8412B"/>
      <circle cx="${cx}" cy="${cy}" r="${R - 20}" fill="#F3C65A"/>
      <circle cx="${cx - R * 0.2}" cy="${cy - R * 0.25}" r="${R * 0.34}" fill="#F8D87E" opacity=".8"/>
      ${peppers}${olives}${greens}`;
  };
  return frame({
    bg, bg2,
    shadow: { cx: 400, cy: 706, rx: 280, ry: 14 },
    body: `
    <rect x="130" y="196" width="540" height="500" rx="36" fill="#8F5B2E"/>
    <rect x="142" y="208" width="516" height="476" rx="28" fill="#B77C45"/>
    <g stroke="#9A6532" stroke-width="3" opacity=".6" fill="none"><path d="M150 280 H650 M150 360 H650 M150 440 H650 M150 520 H650 M150 600 H650"/></g>
    ${pizza(300, 330, 118, 3)}${pizza(500, 330, 118, 8)}${pizza(400, 540, 118, 14)}`,
  });
};

export const cupcakes = () => {
  const cup = (cx, base, colorCup, colorFrost, cherry) => `
    <path d="M${cx - 64} ${base - 118} L${cx - 48} ${base} L${cx + 48} ${base} L${cx + 64} ${base - 118} Z" fill="${colorCup}"/>
    <g stroke="${shade(colorCup, -0.2)}" stroke-width="4" opacity=".55"><path d="M${cx - 40} ${base - 118} L${cx - 30} ${base}"/><path d="M${cx - 14} ${base - 118} L${cx - 10} ${base}"/><path d="M${cx + 14} ${base - 118} L${cx + 10} ${base}"/><path d="M${cx + 40} ${base - 118} L${cx + 30} ${base}"/></g>
    ${ell(cx, base - 118, 76, 24, shade(colorCup, -0.12))}
    ${ell(cx, base - 132, 84, 38, colorFrost)}
    ${ell(cx, base - 172, 64, 30, shade(colorFrost, 0.08))}
    ${ell(cx, base - 206, 42, 22, shade(colorFrost, 0.16))}
    <path d="M${cx - 6} ${base - 232} q12 -16 6 -30" stroke="${shade(colorFrost, 0.2)}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${cherry ? `<circle cx="${cx}" cy="${base - 236}" r="19" fill="#C8102E"/><circle cx="${cx - 6}" cy="${base - 242}" r="5" fill="#fff" opacity=".6"/><path d="M${cx} ${base - 254} q10 -18 24 -20" stroke="#2E7D32" stroke-width="4" fill="none"/>` : `<g fill="#FFC72C"><circle cx="${cx - 18}" cy="${base - 200}" r="5"/><circle cx="${cx + 14}" cy="${base - 188}" r="5"/><circle cx="${cx + 6}" cy="${base - 218}" r="5"/></g>`}
    <g fill="#fff" opacity=".9"><circle cx="${cx - 40}" cy="${base - 146}" r="4"/><circle cx="${cx + 38}" cy="${base - 150}" r="4"/><circle cx="${cx - 12}" cy="${base - 168}" r="4"/></g>`;
  return frame({
    bg, bg2, scale: 1.05,
    shadow: { cx: 400, cy: 612, rx: 300, ry: 20 },
    body: `
    ${ell(400, 600, 300, 34, "#F4DCB4")}
    ${ell(400, 594, 300, 34, "#FFF8EA")}
    ${cup(250, 592, "#C8412B", "#F6A9C0", true)}
    ${cup(550, 592, "#2E7D5B", "#FFE08A", false)}
    ${cup(400, 618, "#4C7BE0", "#F9F1E4", true)}`,
  });
};

export const jusMaison = () =>
  frame({
    bg, bg2,
    shadow: { cx: 400, cy: 690, rx: 240, ry: 20 },
    defs: `<linearGradient id="jus" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7E1230"/><stop offset=".5" stop-color="#B21E45"/><stop offset="1" stop-color="#7A1030"/></linearGradient>`,
    body: `
    <path d="M300 250 C300 220 320 214 330 200 L330 170 L450 170 L450 200 C460 214 480 220 480 250 L480 670 Q390 696 300 670 Z" fill="#E9F2EC" opacity=".9"/>
    <path d="M308 330 L472 330 L472 664 Q390 688 308 664 Z" fill="url(#jus)"/>
    <path d="M308 330 Q390 348 472 330" stroke="#D4496A" stroke-width="6" fill="none"/>
    <rect x="324" y="132" width="132" height="44" rx="10" fill="#2E7D5B"/>
    <rect x="324" y="132" width="132" height="12" rx="6" fill="#4DAA82"/>
    <path d="M470 270 C556 270 556 420 470 420" stroke="#E9F2EC" stroke-width="22" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M330 260 Q324 460 336 640" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45" fill="none"/>
    <g transform="translate(390 500)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-26" rx="17" ry="28" fill="#E8445C" stroke="#8E1228" stroke-width="3" transform="rotate(${a})"/>`).join("")}<circle r="9" fill="#FFC72C"/></g>
    <g transform="translate(610 560)">
      <path d="M-46 -150 L46 -150 L34 90 Q0 104 -34 90 Z" fill="#E9F2EC" opacity=".9"/>
      <path d="M-42 -90 L42 -90 L33 84 Q0 98 -33 84 Z" fill="url(#jus)"/>
      <path d="M12 -150 L34 -210" stroke="#FFC72C" stroke-width="8" stroke-linecap="round"/>
    </g>
    <g transform="translate(180 600)"><ellipse rx="54" ry="34" fill="#D9A441" transform="rotate(-18)"/><ellipse rx="34" ry="20" cx="62" cy="-22" fill="#E8B857" transform="rotate(-30 62 -22)"/><path d="M-30 -8 q16 8 34 0" stroke="#A9741E" stroke-width="4" fill="none"/></g>
    <g transform="translate(190 690)"><circle r="42" fill="#FFD84D"/><circle r="34" fill="#FFF1A8"/><g stroke="#FFD84D" stroke-width="4"><path d="M0 0 L0 -34 M0 0 L30 -17 M0 0 L30 17 M0 0 L0 34 M0 0 L-30 17 M0 0 L-30 -17"/></g></g>`,
  });

export const PASTRY = { gateauAnniv, pieceMontee, plateauBeignets, miniPizzas, cupcakes, jusMaison };
