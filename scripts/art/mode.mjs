import { frame, wax, WAX, shade } from "./lib.mjs";

const bg = "#FDE7EF", bg2 = "#F8C8DA";

export const robeSatin = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 676, rx: 190, ry: 20 },
    defs: `<linearGradient id="sat" x1="250" y1="0" x2="552" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#9E1B2F"/><stop offset=".35" stop-color="#D93A55"/><stop offset=".55" stop-color="#E9596F"/><stop offset=".8" stop-color="#B8213A"/><stop offset="1" stop-color="#8E1628"/></linearGradient>`,
    body: `
    <path d="M352 130 L366 262 M448 130 L434 262" stroke="#8E1628" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M346 250 Q400 296 454 250 L441 344 C476 426 526 542 554 652 Q504 680 452 660 Q400 682 348 660 Q296 680 246 652 C274 542 324 426 359 344 Z" fill="url(#sat)"/>
    <path d="M359 344 L441 344 L446 364 Q400 378 354 364 Z" fill="#7F1324"/>
    <path d="M346 250 Q400 296 454 250 L452 262 Q400 312 348 262 Z" fill="#7F1324" opacity=".55"/>
    <g fill="none" stroke-linecap="round">
      <path d="M392 380 C376 470 352 566 316 664" stroke="#FFB3C0" stroke-opacity=".38" stroke-width="16"/>
      <path d="M424 380 C438 474 468 570 506 666" stroke="#FFB3C0" stroke-opacity=".28" stroke-width="12"/>
      <path d="M372 372 C350 470 320 560 282 658" stroke="#6E0F20" stroke-opacity=".28" stroke-width="10"/>
      <path d="M452 372 C478 470 514 560 540 654" stroke="#6E0F20" stroke-opacity=".3" stroke-width="10"/>
    </g>`,
  });

export const ensemblePagne = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 688, rx: 175, ry: 18 },
    defs: wax("w1", WAX.indigo, 0.62) + `<clipPath id="top"><path d="M292 196 L352 168 Q400 204 448 168 L508 196 L548 262 L488 290 L464 254 L464 336 L336 336 L336 254 L312 290 L252 262 Z"/></clipPath>`,
    body: `
    <path d="M292 196 L352 168 Q400 204 448 168 L508 196 L548 262 L488 290 L464 254 L464 336 L336 336 L336 254 L312 290 L252 262 Z" fill="url(#w1)"/>
    <path d="M352 168 Q400 204 448 168 L440 164 Q400 192 360 164 Z" fill="#F2A900"/>
    <path d="M336 330 L464 330 L464 342 L336 342 Z" fill="#F2A900"/>
    <path d="M338 372 L462 372 L538 676 Q400 704 262 676 Z" fill="url(#w1)"/>
    <path d="M338 372 L462 372 L465 394 L335 394 Z" fill="#F2A900"/>
    <path d="M362 394 L330 684 M438 394 L470 684" stroke="#0B1440" stroke-opacity=".22" stroke-width="8" fill="none"/>
    <path d="M292 196 L252 262 L312 290 M508 196 L548 262 L488 290" stroke="#14205F" stroke-opacity=".28" stroke-width="5" fill="none"/>`,
  });

export const chemiseLin = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 616, rx: 170, ry: 16 },
    body: `
    <path d="M296 220 L358 182 L400 230 L442 182 L504 220 L574 352 L510 394 L474 336 L474 606 Q400 626 326 606 L326 336 L290 394 L226 352 Z" fill="#D8C39B"/>
    <path d="M296 220 L226 352 L290 394 L326 336 Z" fill="#C9B185"/>
    <path d="M504 220 L574 352 L510 394 L474 336 Z" fill="#C9B185"/>
    <path d="M358 182 L400 230 L374 278 L330 218 Z" fill="#F6EEDC"/>
    <path d="M442 182 L400 230 L426 278 L470 218 Z" fill="#EBE0C8"/>
    <path d="M400 230 L400 614" stroke="#BCA473" stroke-width="3"/>
    <g fill="#8C7647"><circle cx="400" cy="300" r="6"/><circle cx="400" cy="368" r="6"/><circle cx="400" cy="436" r="6"/><circle cx="400" cy="504" r="6"/><circle cx="400" cy="570" r="6"/></g>
    <path d="M342 372 h56 v58 h-56 z" fill="none" stroke="#BCA473" stroke-width="3"/>
    <g stroke="#BCA473" stroke-width="3" stroke-linecap="round" opacity=".75" fill="none">
      <path d="M340 480 q40 14 56 -6"/><path d="M418 520 q36 12 48 -4"/><path d="M344 556 q34 12 52 0"/><path d="M422 452 q28 10 42 -2"/>
      <path d="M244 352 l40 24"/><path d="M556 352 l-40 24"/>
    </g>`,
  });

export const robeSoiree = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 692, rx: 190, ry: 18 },
    defs: `<linearGradient id="blk" x1="240" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#101116"/><stop offset=".45" stop-color="#2B2E38"/><stop offset=".6" stop-color="#1A1C23"/><stop offset="1" stop-color="#0C0D11"/></linearGradient>`,
    body: `
    <path d="M400 128 L350 258 M400 128 L450 258" stroke="#C99416" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M346 256 L454 256 L450 350 C442 424 452 484 492 562 C522 616 546 656 562 690 Q400 712 238 690 C254 656 278 616 308 562 C348 484 358 424 350 350 Z" fill="url(#blk)"/>
    <path d="M346 256 Q400 288 454 256 L454 270 Q400 304 346 270 Z" fill="#2F3340"/>
    <path d="M350 334 L450 334 L449 362 L351 362 Z" fill="#E0A526"/>
    <path d="M350 334 L450 334 L450 340 L350 340 Z" fill="#F7D36B" opacity=".8"/>
    <g fill="none" stroke-linecap="round">
      <path d="M398 380 C390 470 378 570 352 686" stroke="#4A4E5E" stroke-opacity=".55" stroke-width="12"/>
      <path d="M432 380 C446 470 470 570 508 686" stroke="#4A4E5E" stroke-opacity=".4" stroke-width="10"/>
    </g>
    <path d="M498 574 C522 616 546 656 562 690 L520 696 C512 650 496 610 478 580 Z" fill="#E0A526" opacity=".0"/>`,
  });

export const costumeSlim = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 700, rx: 150, ry: 16 },
    body: `
    <path d="M306 452 L494 452 L482 702 L414 702 L400 540 L386 702 L318 702 Z" fill="#1B3358"/>
    <path d="M400 452 L400 540" stroke="#0F2038" stroke-width="3"/>
    <path d="M346 470 L340 700 M454 470 L460 700" stroke="#2C4B7A" stroke-width="5" opacity=".6"/>
    <path d="M300 218 L350 184 L400 272 L450 184 L500 218 L534 452 L266 452 Z" fill="#1F3D6B"/>
    <path d="M300 218 L254 428 L288 440 L326 266 Z" fill="#183159"/>
    <path d="M500 218 L546 428 L512 440 L474 266 Z" fill="#183159"/>
    <path d="M350 184 L400 272 L450 184 L428 178 L400 214 L372 178 Z" fill="#F7F7F4"/>
    <path d="M390 212 L410 212 L418 330 L400 352 L382 330 Z" fill="#D8372B"/>
    <path d="M350 184 L400 272 L384 344 L336 262 Z" fill="#15294A"/>
    <path d="M450 184 L400 272 L416 344 L464 262 Z" fill="#15294A"/>
    <path d="M400 352 L400 452" stroke="#0F2038" stroke-width="3"/>
    <g fill="#0F2038"><circle cx="404" cy="396" r="6"/><circle cx="404" cy="430" r="6"/></g>
    <path d="M318 360 h42" stroke="#0F2038" stroke-width="5" stroke-linecap="round"/>`,
  });

export const sacMain = () =>
  frame({
    bg, bg2, scale: 1.12,
    shadow: { cx: 400, cy: 636, rx: 200, ry: 18 },
    defs: `<linearGradient id="cuir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D68A33"/><stop offset="1" stop-color="#A9601C"/></linearGradient>`,
    body: `
    <path d="M300 300 C300 150 500 150 500 300" fill="none" stroke="#7A4413" stroke-width="22" stroke-linecap="round"/>
    <path d="M250 318 L550 318 L586 628 L214 628 Z" fill="url(#cuir)"/>
    <path d="M250 318 L550 318 L560 408 Q400 470 240 408 Z" fill="#E39B45"/>
    <path d="M240 408 Q400 470 560 408" stroke="#8C5116" stroke-width="5" fill="none"/>
    <path d="M262 334 L538 334" stroke="#F6C37A" stroke-width="3" stroke-dasharray="10 9" opacity=".9"/>
    <circle cx="400" cy="446" r="25" fill="#F2C94C" stroke="#B88A12" stroke-width="5"/>
    <circle cx="400" cy="446" r="9" fill="#B88A12"/>
    <path d="M232 574 H568" stroke="#F6C37A" stroke-width="3" stroke-dasharray="10 9" opacity=".7"/>`,
  });

export const MODE = { robeSatin, ensemblePagne, chemiseLin, robeSoiree, costumeSlim, sacMain };
