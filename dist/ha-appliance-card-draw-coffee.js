// Built by tools/build.mjs from the files of src/: edit those, not this file.
// The coffee drawing and its CSS, loaded by the card the first time it shows one.
export default function defineDrawing(deps) {
// A page still running the card of an earlier release: an arrow to reload.
if (!deps || deps.__v !== "5.49.3") return { draw: () => '<div class="machine" style="display:flex;align-items:center;justify-content:center;font-size:28px;opacity:.5">\u21bb</div>', css: "" };
let { ARC_BUTTONS, ARC_COLORS, BATTERY_LAYOUTS, BBQ_LAYOUTS, BLANKET_COLORS, CABINET_COLORS, CAMERA_LAYOUTS, CANDLE_COLORS, CHARGER_MODES, CO2_ALERT, CO2_COLORS, CO2_WARN, CONVECTOR_LAYOUTS, DIFFUSER_LAYOUTS, DOOR_TRANS_S, EV_FLOW_DEFAULT, FT_FLAVORS, GAS_COLORS, HRV_LAYOUTS, LAMP_LAYOUTS, LAMP_SPOTS, LAMP_WARM, LAPTOP_COLORS, MAILBOX_LAYOUTS, MAILBOX_MAX_LETTERS, MB3_PAL, MOWER_COLORS, MW_DISHES, NETATMO_COLORS, NET_LAYOUTS, OVEN_DISHES, RACK_TRANS_S, ROBOT_FLOORS, ROBOT_FLOOR_COLORS, ROBOT_LAYOUTS, SCREEN_LAYOUTS, SCREEN_LIT, SCREEN_TABLETS, SHADE_COLORS, SHELTER_COLORS, SOFA_COLORS, SOLAR_LAYOUTS, STAIR_MATERIALS, STAR_LAYOUTS, T, TANK_COLORS, TOASTER_LAYOUTS, TOOL_PACK_COLORS, TREE_PALETTES, TV_LIFT_LAYOUTS, VACUUM_COLORS, VEHICLE_COLORS, co2LevelOf, cvF, esc, hueFinishOf, lampColorOf, ntPhotoArea, ntTint, numberOrNull, photoH, t, thsColor, zoneColumns } = deps;
// How wide the drawing is then, in px: as tall as the others, 240 px at most.
const photoBoxStyle = (ph) => photoH(ph) >= 134.9 ? "" : ` style="--ph-w: ${Math.round(Math.min(240, 108 * 120 / ph.h))}px; --ph-r: ${+(120 / ph.h).toFixed(4)}"`;
const photoBoxClass = (ph) => photoH(ph) >= 134.9 ? "" : " ph-wide";
// Five appliances drawn in volume: a cooker with a clear jug, a Japanese rice
// cooker, a wall boiler (or one with a burner window), a bean-to-cup coffee
// machine (silver, or black and chrome) and a towel warmer (a white ladder, or
// flat anthracite panels). The ids carry a number of their own, as each card
// draws its gradients again; the words on their screens stay in HTML.
let drawN = 0;
const svgGrad = (id, stops, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" style="stop-color:${c}"/>`).join("")}</linearGradient>`;
// A soft shadow on the floor with a contact line, so the appliance stands
// on it rather than floating above it.
const svgFloor = (g, cx, rx, cy) => `<radialGradient id="${g}o" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".7" stop-color="#000" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="url(#${g}o)"/><path d="M${cx - rx + 6} ${cy + 0.4} H${cx + rx - 6}" stroke="rgba(0,0,0,.16)" stroke-width="1.2" stroke-linecap="round"/>`;
const svgWisp = (cls, x, y) => `<path class="${cls}" d="M${x} ${y} c-3 -3 2 -6 -1 -9 c-2 -2 1 -5 0 -7"/>`;
// The body in the appliance's colour, white unless one is chosen.
const BODY_STOPS = [[0, "var(--ac-body-lo,#dfe4e9)"], [0.45, "var(--ac-body-hi,#ffffff)"], [0.75, "var(--ac-body,#f1f4f6)"], [1, "var(--ac-body-lo,#cdd3d8)"]];

function coffeeCup(x, y, n) {
  const c = x + 6.5;
  return `<g class="cf-cup c${n}"><ellipse cx="${c}" cy="${y + 15.3}" rx="7.4" ry="1.7" fill="#e9edf0" stroke="#b9c1c8" stroke-width=".5"/>
<path d="M${x + 13} ${y + 3.5} q4 0 4 4 q0 4 -4 4" fill="none" stroke="#c3cad1" stroke-width="1.4"/>
<path d="M${x} ${y + 1.2} L${x + 1.5} ${y + 13} Q${x + 2} ${y + 15} ${x + 4} ${y + 15} H${x + 9} Q${x + 11} ${y + 15} ${x + 11.5} ${y + 13} L${x + 13} ${y + 1.2} Z" fill="#fafafa" stroke="#c3cad1" stroke-width=".6"/>
<path class="cf-fill" d="M${x + 1.2} ${y + 3} H${x + 11.8} L${x + 11} ${y + 12.5} Q${x + 10.6} ${y + 14} ${x + 9} ${y + 14} H${x + 4} Q${x + 2.4} ${y + 14} ${x + 2} ${y + 12.5} Z" fill="#6d4126"/>
<path d="M${x + 2.2} ${y + 4} Q${x + 2.8} ${y + 9} ${x + 3.6} ${y + 12.6}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width=".9" stroke-linecap="round"/>
<ellipse cx="${c}" cy="${y + 1.2}" rx="6.5" ry="1.6" fill="#d7dde2" stroke="#c3cad1" stroke-width=".6"/>
<ellipse class="cf-crema" cx="${c}" cy="${y + 1.5}" rx="5.4" ry="1.15" fill="#b07a4f"/>
${svgWisp(`cf-steam p${n}`, x + 6, y - 1)}</g>`;
}
function coffeeWater(x, top, w, h, pct) {
  const p = pct === null || pct === undefined ? 62 : Math.max(4, Math.min(100, pct));
  const fh = Math.round(h * p) / 100;
  return `<rect class="cf-water" x="${x}" y="${(top + h - fh).toFixed(2)}" width="${w}" height="${fh.toFixed(2)}" rx="1.5" data-pct="${pct === null || pct === undefined ? "" : Math.round(p)}"/>`;
}
// The cavity the coffee runs into, drawn with its back and side walls so it
// reads as a hollow rather than a dark patch, and the drip tray on its floor.
function coffeeBay(g, l, t, r, b, wall, tray) {
  const d = 5;
  return `<path d="M${l} ${t} H${r} V${b} H${l} Z" fill="url(#${g}k)"/>
<path d="M${l} ${t} L${l + d} ${t + 4} V${b - 4} L${l} ${b} Z" fill="${wall}"/><path d="M${r} ${t} L${r - d} ${t + 4} V${b - 4} L${r} ${b} Z" fill="${wall}" opacity=".7"/>
<path d="M${l} ${t} H${r} L${r - d} ${t + 4} H${l + d} Z" fill="rgba(0,0,0,.45)"/>
<path class="cf-tray" d="M${l + d} ${b - 4} H${r - d} L${r} ${b} H${l} Z"/>
<path d="M${l + d + 3} ${b - 2.4} H${r - d - 3} M${l + d + 1} ${b - 0.9} H${r - d - 1}" stroke="rgba(0,0,0,.35)" stroke-width=".5" stroke-dasharray="1.6 1.6"/>
${tray}`;
}
// A filter machine in one piece: its tank in the column on the right, the
// filter under its head, a glass jug on the hotplate and one or two cups by it.
function coffeeDripSvg(two, pct) {
  const g = `dw${drawN++}`;
  const cup = (y) => `<path d="M7 ${y + 3} q-4 0 -4 3 q0 3 4.6 3" fill="none" stroke="#c3cad1" stroke-width="1.3"/><path d="M6.5 ${y} H18.5 L17.4 ${y + 9} Q17 ${y + 11} 15 ${y + 11} H10 Q8 ${y + 11} 7.6 ${y + 9} Z" fill="#fafafa" stroke="#b9c1c8" stroke-width=".6"/><ellipse cx="12.5" cy="${y}" rx="6" ry="1.4" fill="#d7dde2" stroke="#b9c1c8" stroke-width=".6"/>`;
  const jug = "M36 57 H54 Q61 64 61 74 Q61 84 55 88 H35 Q29 84 29 74 Q29 64 36 57 Z";
  return `<svg class="cf-svg" viewBox="0 0 96 108"><defs>${svgGrad(`${g}b`, BODY_STOPS)}${svgGrad(`${g}h`, [[0, "#a4dcf9"], [1, "#3b9fd8"]], 0, 1)}${svgGrad(`${g}f`, [[0, "#1b1e22"], [0.4, "#4a5158"], [1, "#16181b"]])}${svgGrad(`${g}c`, [[0, "#7a4a2c"], [1, "#3c2114"]], 0, 1)}<clipPath id="${g}j"><path d="${jug}"/></clipPath></defs>
${svgFloor(g, 48, 44, 100.6)}
<path d="M26 43 H70 V90 H26 Z" fill="rgba(0,0,0,.10)"/>
<path d="M90 95 V26 Q90 12 76 12 H36 Q24 12 24 24 V38 Q24 43 29 43 H64 Q69 43 69 48 V90 H27 Q23 90 23 94 V96 Q23 100 27 100 H85 Q90 100 90 95 Z" fill="url(#${g}b)" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
<path d="M27 21 Q28.4 14 36 13.6 H76 Q85 13.8 87.6 21" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1"/>
<rect x="29" y="17" width="54" height="13" rx="4" fill="#20242a"/><rect x="32" y="18.5" width="24" height="10" rx="2" fill="#0d0f12"/>
<circle class="cf-key k1" cx="62" cy="23.5" r="2.3"/><circle class="cf-key k2" cx="69.5" cy="23.5" r="2.3"/><circle class="cf-key k3 cf-alert" cx="77" cy="23.5" r="2.3"/>
<rect class="cf-tank" x="75" y="36" width="9" height="52" rx="3" fill="rgba(200,228,245,.55)" stroke="#9fb6c6" stroke-width=".8"/>
${coffeeWater(76.4, 37.5, 6.2, 49, pct).replace("<rect", `<rect fill="url(#${g}h)"`)}
<path d="M77.6 40 V84" stroke="rgba(255,255,255,.7)" stroke-width=".8" stroke-linecap="round"/>
<path d="M31 34 H59 L54.5 47 Q53.8 49 51.5 49 H38.5 Q36.2 49 35.5 47 Z" fill="url(#${g}f)"/><rect x="29.5" y="32.5" width="31" height="3.4" rx="1.7" fill="#5d6570"/>
<rect class="cf-tray cf-plate" x="28" y="88.4" width="34" height="2.6" rx="1.3"/>
<path d="M57 61 H63 Q66.4 61 66.4 65 V77 Q66.4 81 61 81.6" fill="none" stroke="#2c3136" stroke-width="3" stroke-linecap="round"/>
<path d="${jug}" fill="rgba(214,232,242,.45)"/>
<g clip-path="url(#${g}j)"><path class="cf-stream p1" d="M${two ? 42.5 : 45} 57 V87"/>${two ? '<path class="cf-stream p2" d="M47.5 57 V87"/>' : ""}
<g class="cf-brew"><rect x="28" y="63" width="34" height="26" fill="url(#${g}c)"/><path d="M28 63.6 H62" stroke="#b07a4f" stroke-width="1.2"/></g></g>
<path d="${jug}" fill="none" stroke="#8fa3b1" stroke-width=".9"/>
<path d="M33 70 Q32 77 35 83" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.3" stroke-linecap="round"/>
<path d="M34 57.4 L30.6 53.4 H55 Q57 53.4 57 55.4 V57.4 Z" fill="#2c3136"/><rect x="40" y="51.4" width="10" height="2.4" rx="1.2" fill="#2c3136"/>
${svgWisp("cf-steam p1", 29, 54)}${svgWisp("cf-steam p2", 25, 57)}
${two ? cup(79.6) : ""}${cup(89)}
<path class="cf-warn cf-warn-b" d="M27.6 30.8 H62.4 L56.6 50.8 H33.4 Z"/><rect class="cf-warn cf-warn-w" x="73" y="34" width="13" height="56" rx="4"/><rect class="cf-warn cf-warn-t" x="25" y="86.6" width="40" height="11" rx="3"/></svg>`;
}
// A filter machine with its tank on a column of its own on the left, the filter
// and the glass jug beside it. Drawn on 120 x 135, the same 8:9 as the others;
// with nothing running it is the plain picture, the jug and the tank empty.
function coffeeTowerSvg(two, pct) {
  const g = `dw${drawN++}`;
  const pen = 'stroke="#18201d" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"';
  const jug = "M60 75h35l-2 29q-1 6-7 6H68q-6 0-7-6z";
  const water = pct === null || pct === undefined ? "" : coffeeWater(16.4, 17.4, 29.2, 32.6, pct).replace("<rect", '<rect fill="#5bb3e0" fill-opacity=".75"');
  return `<svg class="cf-svg" viewBox="0 0 120 135"><defs><clipPath id="${g}j"><path d="${jug}"/></clipPath></defs>
<g ${pen}><path fill="#26352f" d="M8 111h104v13q0 3-4 3H12q-4 0-4-3z"/><path fill="#34443c" d="M12 114h96v8H12z" stroke="none"/>
<path fill="#34443c" d="M18 49h28v62H18z"/>
<path fill="#b9dbe0" fill-opacity=".32" d="M13 12q0-3 4-3h30q4 0 4 4v38q0 3-4 3H17q-4 0-4-4z"/></g>
${water}
<g ${pen}><path fill="#202522" d="M11 10q0-4 5-4h31q5 0 5 4v5H11z"/><path fill="none" stroke="#d8f2f2" stroke-width=".8" d="M16 17h30v32H16z"/><path fill="#18201d" d="M16 50h32v3H16z"/>
<path fill="#202321" d="M52 22h54q5 0 5 5v4H52z"/>
<path fill="#171a19" d="M88 34h12q4 0 4 4v12h-4V39H88z"/><path fill="#151817" d="M62 31h34q-1 13-7 23H69q-6-10-7-23z"/>
<path fill="#202321" d="M69 52h20v18H69z"/><path fill="#101312" d="M65 68h28v4H65z"/></g>
<g clip-path="url(#${g}j)"><path class="cf-stream p1" d="M${two ? 76 : 78} 76V110"/>${two ? '<path class="cf-stream p2" d="M80 76V110"/>' : ""}
<g class="cf-brew"><rect x="58" y="83" width="40" height="29" fill="#4a2a19"/><path d="M58 83.7H98" stroke="#b07a4f" stroke-width="1.4"/></g></g>
<g ${pen}><path fill="#cce5e7" fill-opacity=".22" d="${jug}"/><path fill="#171a19" d="M58 73h39v4H58zM63 70h29v4H63z"/>
<path fill="none" stroke="#181c1b" stroke-width="3" d="M95 79h8v23q0 4-4 4h-5"/><path class="cf-plate" fill="#171a19" d="M57 108h42v4H57z"/>
<rect x="18" y="116" width="10" height="4" rx="1" fill="#101312"/><rect x="34" y="116" width="10" height="4" rx="1" fill="#101312"/>
<circle cx="23" cy="118" r="1.3" fill="#b64a39" stroke="none"/><circle class="cf-alert" cx="39" cy="118" r="1.3" fill="#b64a39" stroke="none"/></g>
<g fill="none" stroke="#5d7772" stroke-width=".65" opacity=".8"><path d="M18 20v25M44 20v25M64 81v22M91 81v22"/><path d="M21 53v56M42 53v56"/></g>
${svgWisp("cf-steam p1", 56, 72)}${svgWisp("cf-steam p2", 52, 76)}
<path class="cf-warn cf-warn-b" d="M59.5 29H98.5Q97.5 45 90.5 56H67.5Q60.5 45 59.5 29Z"/><rect class="cf-warn cf-warn-w" x="10.5" y="6.5" width="43" height="49" rx="4"/><rect class="cf-warn cf-warn-t" x="54.5" y="105.5" width="47" height="9" rx="3"/></svg>`;
}
function coffeeSvg(layout, two, pct) {
  if (layout === "drip") return coffeeDripSvg(two, pct);
  if (layout === "tower") return coffeeTowerSvg(two, pct);
  const g = `dw${drawN++}`;
  const beans = (x, y) => `<g class="cf-beans">${[0, 1, 2].map((i) => `<ellipse class="cf-bean b${i + 1}" cx="${x + i * 6}" cy="${y}" rx="2.2" ry="1.5"/>`).join("")}</g>`;
  const water = `${svgGrad(`${g}h`, [[0, "#a4dcf9"], [1, "#3b9fd8"]], 0, 1)}${svgGrad(`${g}k`, [[0, "#050607"], [0.55, "#1a1d21"], [1, "#2a2e33"]], 0, 1)}${svgGrad(`${g}d`, [[0, "rgba(60,40,30,.75)"], [1, "rgba(25,20,18,.55)"]], 0, 1)}`;
  if (layout === "black") {
    const cups = two
      ? `<path class="cf-stream p1" d="M41.5 56 V73"/><path class="cf-stream p2" d="M54.5 56 V73"/>${coffeeCup(34.5, 71, 1)}${coffeeCup(48.5, 71, 2)}`
      : `<path class="cf-stream p1" d="M46 56 V73"/><path class="cf-stream p2" d="M50 56 V73"/>${coffeeCup(41.5, 71, 1)}`;
    return `<svg class="cf-svg" viewBox="0 0 96 108"><defs>${svgGrad(`${g}b`, [[0, "#14161a"], [0.5, "#2c3136"], [1, "#101215"]])}${svgGrad(`${g}c`, [[0, "#6c757d"], [0.25, "#e9edf0"], [0.5, "#aeb6bd"], [0.75, "#f1f3f4"], [1, "#6c757d"]])}${water}</defs>
${svgFloor(g, 48, 37, 101)}
<rect class="cf-tank" x="80" y="30" width="6" height="58" rx="2" fill="rgba(200,228,245,.5)" stroke="#9fb6c6" stroke-width=".7"/>
${coffeeWater(81, 31, 4, 56, pct).replace("<rect", `<rect fill="url(#${g}h)"`)}
<rect x="19" y="98" width="7" height="3.4" rx="1.2" fill="#0a0b0d"/><rect x="70" y="98" width="7" height="3.4" rx="1.2" fill="#0a0b0d"/>
<path d="M16 98 V16 Q16 8 24 8 H72 Q80 8 80 16 V98 Q80 101 77 101 H19 Q16 101 16 98 Z" fill="url(#${g}b)"/>
<path d="M19 12 Q19.4 9.6 23 9.4 H73 Q76.6 9.6 77 12" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>
<path d="M29 8.4 Q30.4 1.8 48 1.4 Q65.6 1.8 67 8.4 Z" fill="url(#${g}d)" stroke="rgba(255,255,255,.18)" stroke-width=".6"/>${beans(42, 6)}
<path d="M33 5 Q38 2.8 45 2.6" fill="none" stroke="rgba(255,255,255,.45)" stroke-width=".8" stroke-linecap="round"/>
<rect x="22" y="12" width="52" height="30" rx="5" fill="url(#${g}c)"/>
<path d="M25 13 H71" stroke="rgba(255,255,255,.8)" stroke-width=".8" stroke-linecap="round"/>
<circle cx="48" cy="26" r="10" fill="#0d0f12" stroke="#3d434a" stroke-width=".8"/>
<circle class="cf-key k1" cx="30" cy="20" r="2.2"/><circle class="cf-key k2" cx="30" cy="32" r="2.2"/><circle class="cf-key k3 cf-alert" cx="66" cy="20" r="2.2"/><circle class="cf-key k4" cx="66" cy="32" r="2.2"/>
${coffeeBay(g, 22, 46, 74, 88, "#24282d", "")}
<rect x="38" y="46" width="20" height="10" rx="3" fill="url(#${g}c)"/>
<path d="M40 47 H56" stroke="rgba(255,255,255,.8)" stroke-width=".6"/>
${cups}
<rect x="20" y="88" width="56" height="7" rx="2" fill="url(#${g}c)"/><path d="M22 89 H74" stroke="rgba(255,255,255,.75)" stroke-width=".6"/>
<path class="cf-warn cf-warn-b" d="M27.4 9.2 Q29 0.2 48 -0.2 Q67 0.2 68.6 9.2 Z"/><rect class="cf-warn cf-warn-w" x="79" y="29" width="8" height="60" rx="2.5"/><rect class="cf-warn cf-warn-t" x="19" y="83" width="58" height="13" rx="3"/></svg>`;
  }
  const cups = two
    ? `<path class="cf-stream p1" d="M39.5 50 V72"/><path class="cf-stream p2" d="M54.5 50 V72"/>${coffeeCup(33, 70, 1)}${coffeeCup(48, 70, 2)}`
    : `<path class="cf-stream p1" d="M45.5 50 V72"/><path class="cf-stream p2" d="M49.5 50 V72"/>${coffeeCup(41, 70, 1)}`;
  return `<svg class="cf-svg" viewBox="0 0 96 108"><defs>${svgGrad(`${g}s`, [[0, "var(--ac-body-lo,#8f98a2)"], [0.3, "var(--ac-body-hi,#e9edf0)"], [0.6, "var(--ac-body,#c3cad1)"], [1, "var(--ac-body-lo,#7d868f)"]])}${water}</defs>
${svgFloor(g, 48, 40, 100.6)}
<rect class="cf-tank" x="80" y="22" width="10" height="68" rx="2.5" fill="rgba(200,228,245,.5)" stroke="#9fb6c6" stroke-width=".8"/>
${coffeeWater(81.5, 23.5, 7, 65, pct).replace("<rect", `<rect fill="url(#${g}h)"`)}
<path d="M82.6 26 V86" stroke="rgba(255,255,255,.7)" stroke-width=".8" stroke-linecap="round"/>
<rect x="15" y="97" width="7" height="3.6" rx="1.2" fill="#4a5158"/><rect x="72" y="97" width="7" height="3.6" rx="1.2" fill="#4a5158"/>
<path d="M12 96 V18 Q12 12 18 12 H76 Q82 12 82 18 V96 Q82 99 78 99 H16 Q12 99 12 96 Z" fill="url(#${g}s)" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
<path d="M15 15 Q15.4 13 18 13 H76 Q78.6 13 79 15" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1"/>
<path d="M14.6 20 V92" stroke="rgba(255,255,255,.55)" stroke-width="1.2" stroke-linecap="round"/>
<path d="M17 12.4 Q18 4.2 34 3.8 Q50 4.2 51 12.4 Z" fill="url(#${g}d)" stroke="rgba(0,0,0,.3)" stroke-width=".6"/>${beans(28, 9.4)}
<path d="M21 9 Q25 6 32 5.4" fill="none" stroke="rgba(255,255,255,.5)" stroke-width=".8" stroke-linecap="round"/>
<rect x="18" y="16" width="58" height="16" rx="3" fill="#20242a"/>
<path d="M20 17 H74" stroke="rgba(255,255,255,.18)" stroke-width=".7"/>
<rect x="22" y="19" width="22" height="10" rx="2" fill="#0d0f12"/>
<circle class="cf-key k1" cx="52" cy="24" r="2.6"/><circle class="cf-key k2" cx="60" cy="24" r="2.6"/><circle class="cf-key k3 cf-alert" cx="68" cy="24" r="2.6"/>
${coffeeBay(g, 18, 38, 76, 88, "#2b2f34", "")}
<rect x="34" y="38" width="26" height="9" rx="2" fill="url(#${g}s)" stroke="rgba(0,0,0,.3)" stroke-width=".6"/>
<rect x="${two ? 38 : 44}" y="46" width="3" height="4" rx="1" fill="#8f98a2"/><rect x="${two ? 53 : 48}" y="46" width="3" height="4" rx="1" fill="#8f98a2"/>
${cups}
<rect x="16" y="88" width="62" height="7" rx="2" fill="url(#${g}s)" stroke="rgba(0,0,0,.3)" stroke-width=".6"/>
<path d="M18 89 H76" stroke="rgba(255,255,255,.7)" stroke-width=".6"/>
<path class="cf-warn cf-warn-b" d="M15.4 13.2 Q16.6 2.6 34 2.2 Q51.4 2.6 52.6 13.2 Z"/><rect class="cf-warn cf-warn-w" x="79" y="21" width="12" height="70" rx="3"/><rect class="cf-warn cf-warn-t" x="15" y="83" width="64" height="13" rx="3"/></svg>`;
}

// Your own photo for the types drawn in HTML (HACF #165): the photo in the
// same box as ntPhoto's, cut to its crop, what moves drawn over it in SVG.
function photoSvg(ph, over, bare) {
  const href = esc(ph.href), H = photoH(ph);
  let img;
  if (!ph.crop) img = `<image href="${href}" x="0" y="-10" width="120" height="${H}" preserveAspectRatio="xMidYMid slice"/>`;
  else {
    const [cx, cy, cw, ch] = ph.crop, f = (n) => +n.toFixed(2);
    img = `<image href="${href}" x="${f(-cx / cw * 120)}" y="${f(-10 - cy / ch * H)}" width="${f(12000 / cw)}" height="${f(H * 100 / ch)}" preserveAspectRatio="none"/>`;
  }
  return `<svg class="ph-svg" viewBox="0 -10 120 ${H}" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%"><defs><clipPath id="php-c"><rect x="0" y="-10" width="120" height="${H}" rx="7"/></clipPath></defs>
<g clip-path="url(#php-c)">${bare ? "" : `<rect x="0" y="-10" width="120" height="${H}" fill="#808080" opacity=".18"/>`}<g class="ph-img">${img}</g>${over}</g>${bare ? "" : `
<rect x=".3" y="-9.7" width="119.4" height="${+(H - .6).toFixed(2)}" rx="7" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".6"/>`}</svg>`;
}
// A coffee machine on its own picture, taken off with an empty jug or cup: the
// area holds the coffee, which runs in and fills it, higher for two cups. Steam
// rises by it, and a badge in the corner says what the machine wants. No tile
// behind the picture, so a cut-out one stands on the card by itself.
function coffeePhotoHtml(cls, ctx) {
  const ph = ctx.photo, H = photoH(ph), a = ph.areas[0], f = (n) => +n.toFixed(2);
  const x = f(a[0] * 1.2), y = f(-10 + a[1] * H / 100), w = f(a[2] * 1.2), h = f(a[3] * H / 100), two = ctx.cups >= 2;
  const r = Math.min(w, h) * .16, id = `dw${drawN++}`;
  const full = ctx.spinning || ctx.keepWarm || ctx.brewed, top = f(y + h * (two ? .2 : .52));
  const stream = (n, sx) => `<path class="cf-stream p${n}" d="M${f(sx)} ${y} V${f(y + h)}"/>`;
  const drops = two ? stream(1, x + w * .44) + stream(2, x + w * .56) : stream(1, x + w * .5);
  const brew = !full ? "" : `<g class="cf-pbrew"><rect x="${x}" y="${top}" width="${w}" height="${f(y + h - top)}" fill="#4b2817" opacity=".88"/><rect x="${x}" y="${top}" width="${w}" height="1.3" fill="#b07a4f"/></g>`;
  const steam = (n, sx) => `<g transform="translate(${f(sx)} ${f(y - 1)}) scale(1.25)">${svgWisp(`cf-steam p${n}`, 0, 0)}</g>`;
  const glyph = ctx.noWater ? '<path d="M0 -4.6 Q4 .4 4 2 A4 4 0 0 1 -4 2 Q-4 .4 0 -4.6 Z" fill="#fff"/>'
    : ctx.noBeans ? '<ellipse rx="3.4" ry="4.8" transform="rotate(30)" fill="#fff"/><path d="M2 -3.6 Q-1.6 -.6 .6 .6 Q1.6 1.6 -2 3.6" fill="none" stroke="#e08600" stroke-width="1.2"/>'
      : '<path d="M-5 -1 V3 H5 V-1 M0 -4.6 V.6 M-2 -1.2 L0 .8 L2 -1.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';
  const badge = ctx.noWater || ctx.noBeans || ctx.trayFull ? `<g transform="translate(108 2)"><g class="cf-badge"><circle r="9" fill="#ff9800" stroke="#fff" stroke-width="1.2"/>${glyph}</g></g>` : "";
  const over = `<defs><clipPath id="${id}"><path d="M${x} ${y} H${f(x + w)} V${f(y + h - r)} Q${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)} H${f(x + r)} Q${x} ${f(y + h)} ${x} ${f(y + h - r)} Z"/></clipPath></defs>
<g clip-path="url(#${id})">${drops}${brew}</g>${steam(1, x - 3)}${steam(2, x + w + 3)}${badge}`;
  const flags = [ctx.spinning ? "pouring" : "", ctx.keepWarm ? "warm" : "", ctx.brewed ? "brewed" : "", ctx.noWater ? "no-water" : "", ctx.noBeans ? "no-beans" : "", ctx.trayFull ? "tray-full" : ""].filter(Boolean).join(" ");
  return `
        <div class="machine ${cls} ph-machine cf-photo ${flags}${photoBoxClass(ph)}"${photoBoxStyle(ph)}>${photoSvg(ph, over, true)}</div>`;
}

return {
draw: (cls, ctx) => {
    if (ctx.photo) return coffeePhotoHtml(cls, ctx);
    const layout = ["black", "drip", "tower"].includes(ctx.coffeeLayout) ? ctx.coffeeLayout : "silver";
    const jug = layout === "drip" || layout === "tower";
    const flags = [
      `cf-l-${layout}`,
      ctx.spinning ? "pouring" : "",
      ctx.noWater ? "no-water" : "",
      ctx.noBeans ? "no-beans" : "",
      ctx.trayFull ? "tray-full" : "",
      ctx.cups >= 2 ? "two-cups" : "",
      jug && ctx.keepWarm ? "warm" : "",
      jug && ctx.brewed ? "brewed" : "",
      `st${ctx.strength || 3}`,
    ].filter(Boolean).join(" ");
    return `
        <div class="machine ${cls} ${flags}">${coffeeSvg(layout, ctx.cups >= 2, ctx.waterPct)}${ctx.display ? `<div class="cf-disp">${esc(ctx.display)}</div>` : ""}</div>`;
  },
css: (color) => `
        svg.cf-svg { position: absolute; left: 0; top: 0; width: 96px; height: 108px; overflow: visible; }
        .cf-disp {
          position: absolute; left: 22px; top: 19px; width: 22px; height: 10px; border-radius: 2px;
          color: ${color}; text-align: center; overflow: hidden; white-space: nowrap;
          font: 600 6px/10px ui-monospace, "SF Mono", monospace;
        }
        .cf-l-black .cf-disp { left: 39px; top: 21px; width: 18px; border-radius: 4px; }
        .cf-bean { fill: #8d6e63; }
        /* Empty hopper: the beans stay, greyed, so the drawing still reads as a
           bean machine rather than losing a part. */
        .machine.no-beans .cf-bean { fill: var(--disabled-text-color, #9e9e9e); opacity: 0.35; }
        /* Strength shows as how full the hopper looks. */
        .machine.st1 .cf-bean.b2, .machine.st1 .cf-bean.b3 { display: none; }
        .machine.st2 .cf-bean.b3 { display: none; }
        .cf-key { fill: #4a5158; }
        .machine.pouring .cf-key.k2 { fill: ${color}; }
        .cf-water { transform-box: fill-box; transform-origin: 50% 100%; transition: transform 0.6s; }
        .machine.no-water .cf-water { transform: scaleY(0.12); fill: var(--warning-color, #ff9800); opacity: 0.7; }
        .cf-stream { fill: none; stroke: #6d4c41; stroke-width: 1.6; stroke-linecap: round; stroke-dasharray: 3 3; opacity: 0; }
        .machine.pouring .cf-stream { opacity: 0.95; animation: cf-pour 0.4s linear infinite; animation-delay: var(--anim-offset, 0s); }
        .machine.pouring .cf-stream.p2 { animation-delay: calc(-0.2s + var(--anim-offset, 0s)); }
        @keyframes cf-pour {
          0% { stroke-dashoffset: 6; }
          100% { stroke-dashoffset: 0; }
        }
        .cf-fill { transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0); transition: transform 0.6s linear; }
        .machine.pouring .cf-fill { transform: scaleY(0.62); }
        .cf-steam { fill: none; stroke: rgba(150, 165, 180, 0.7); stroke-width: 2; stroke-linecap: round; opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
        .machine.pouring .cf-steam { animation: cf-wisp 2s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .machine.pouring .cf-steam.p2 { animation-delay: calc(-1s + var(--anim-offset, 0s)); }
        @keyframes cf-wisp {
          0% { transform: translate(0, 4px) scale(0.6); opacity: 0; }
          40% { opacity: 0.8; }
          100% { transform: translate(-1px, -8px) scale(1.2); opacity: 0; }
        }
        .cf-tray { fill: #3d434a; }
        .machine.tray-full .cf-tray { fill: #8d5a3b; }
        .cf-warn { display: none; fill: none; stroke: var(--warning-color, #ff9800); stroke-width: 1.5; }
        .machine.no-water .cf-warn-w, .machine.tray-full .cf-warn-t, .machine.no-beans .cf-warn-b { display: inline; }
        /* One of the panel dots turns orange and blinks while the machine
           wants water, beans or an empty tray. */
        .machine.no-water .cf-alert, .machine.tray-full .cf-alert, .machine.no-beans .cf-alert { fill: var(--warning-color, #ff9800); filter: drop-shadow(0 0 2.5px var(--warning-color, #ff9800)); animation: cf-blink 1.2s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        @keyframes cf-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        /* The crema shows on the coffee while it runs. */
        .cf-crema { opacity: 0; transition: opacity 0.6s; }
        .machine.pouring .cf-crema { opacity: 1; }
        /* The filter machine: its jug fills, higher for two cups, and steams
           over a red hotplate while it keeps the coffee warm. */
        .cf-l-drip .cf-disp { left: 33px; }
        .cf-l-tower .cf-disp { left: 15px; top: 46px; }
        .cf-brew { transform: translateY(27px); transition: transform 6s linear; }
        .machine.pouring .cf-brew, .machine.warm .cf-brew, .machine.brewed .cf-brew { transform: translateY(13px); }
        .machine.two-cups.pouring .cf-brew, .machine.two-cups.warm .cf-brew, .machine.two-cups.brewed .cf-brew { transform: translateY(3px); }
        .cf-l-drip.warm .cf-plate, .cf-l-tower.warm .cf-plate { fill: #ff7043; filter: drop-shadow(0 0 2px #ff7043); }
        .cf-l-drip.warm .cf-steam, .cf-l-tower.warm .cf-steam, .cf-photo.warm .cf-steam { animation: cf-wisp 3.6s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
        .cf-l-drip.warm .cf-steam.p2, .cf-l-tower.warm .cf-steam.p2, .cf-photo.warm .cf-steam.p2 { animation-delay: calc(-1.8s + var(--anim-offset, 0s)); }
        /* The same on its own picture: the coffee rises in the jug. */
        .cf-pbrew { transform-box: fill-box; transform-origin: 50% 100%; }
        .cf-photo.pouring .cf-pbrew { animation: cf-rise 9s ease-out infinite; animation-delay: var(--anim-offset, 0s); }
        @keyframes cf-rise {
          0% { transform: scaleY(0.08); }
          75%, 100% { transform: scaleY(1); }
        }
        .cf-badge { animation: cf-blink 1.2s ease-in-out infinite; animation-delay: var(--anim-offset, 0s); }
  `,
};
}
