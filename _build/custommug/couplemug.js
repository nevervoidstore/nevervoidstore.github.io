// Couple mugs (/valentines-couple-mugs/): two mugs that belong together, four designs, drawn live.
// Mug 1 is shown handle-left and mug 2 handle-right, so the designs meet in the middle. The design lives in the page
// address, so the order carries a link that rebuilds both prints (add &admin=1 to download the two 2550x1140 print files).
(function () {
  "use strict";
  var M = window.NVMug; if (!M) return;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var ZONES = [Math.round(0.78 * M.PW), Math.round(0.205 * M.PW)];   // the design is printed on both sides of each mug

  // fonts for names in Indian scripts (shipped with the page, so the preview and the print always match)
  var SCRIPTS = [["NVKn", "baloo-tamma-2-kannada"], ["NVTa", "baloo-thambi-2-tamil"], ["NVMl", "baloo-chettan-2-malayalam"], ["NVTe", "baloo-tammudu-2-telugu"], ["NVDv", "baloo-2-devanagari"], ["NVBaloo", "baloo-2-latin"]];
  var ready = Promise.all([M.fontsReady].concat(SCRIPTS.map(function (f) {
    try { return new FontFace(f[0], "url(/assets/fonts/" + f[1] + "-700-normal.woff2)", { weight: "700" }).load().then(function (x) { document.fonts.add(x); }).catch(function () {}); } catch (e) { return Promise.resolve(); }
  })));
  var ROUND = "700 #px NVBaloo, NVKn, NVTa, NVMl, NVTe, NVDv, sans-serif", HAND = "700 #px NVDancing, NVKn, NVTa, NVMl, NVTe, NVDv, cursive";

  var PAL = {
    red:    { label: "Red & blush",   ink: "#b3202a", soft: "#e98f8a", text: "#4a2a2a", wear: ["#b3202a", "#2f5d62"], gold: "#d9a441" },
    kaapi:  { label: "Filter kaapi",  ink: "#7a4326", soft: "#d69a62", text: "#4a3222", wear: ["#c4622d", "#5b6b3a"], gold: "#d9a441" },
    night:  { label: "Midnight",      ink: "#233a66", soft: "#e0a83e", text: "#2a3142", wear: ["#8c2f5a", "#233a66"], gold: "#e0a83e" }
  };
  var TOLD = {
    kn: ["ಕನ್ನಡ", "ನಾನು ಹೇಳ್ಲಿಲ್ವಾ?", "Naanu helilva?", "ಸರಿ, ಸರಿ", "Sari, sari"],
    ta: ["தமிழ்", "நான் சொன்னேன்ல?", "Naan sonnen-la?", "சரி, சரி", "Seri, seri"],
    ml: ["മലയാളം", "ഞാൻ പറഞ്ഞില്ലേ?", "Njan paranjille?", "ശരി, ശരി", "Sheri, sheri"],
    te: ["తెలుగు", "చెప్పానా లేదా?", "Cheppana leda?", "సరే, సరే", "Sare, sare"],
    hi: ["हिन्दी", "मैंने कहा था ना?", "Maine kaha tha na?", "हाँ जी, हाँ जी", "Haan ji, haan ji"],
    en: ["English", "Told you so.", "", "Okay, okay.", ""]
  };
  var DESIGNS = {
    us:    { label: "The two of us", note: "You, drawn as a pair" },
    told:  { label: "Told you so", note: "For the one who is always right" },
    heart: { label: "One heart", note: "Your names, in your language" },
    miles: { label: "Two cities", note: "For long distance" }
  };
  var SKIN = ["#f3cfae", "#dfaa7c", "#c58a5c", "#a06a42", "#734a2e"];
  var HAIR = [["long", "Long"], ["wavy", "Wavy"], ["bun", "Bun"], ["braid", "Braid"], ["bob", "Bob"], ["short", "Short"], ["curly", "Curly"], ["none", "Bald"]];
  var WEAR = [["saree", "Saree"], ["kurta", "Kurta"], ["shirt", "Shirt"], ["tee", "T-shirt"], ["hoodie", "Hoodie"]];
  var EXTRA = [["g", "Glasses"], ["b", "Beard"], ["d", "Bindi"]];

  // ---------- state (from the address) ----------
  var q = new URLSearchParams(location.search), ADMIN = q.get("admin") === "1";
  function look(s, d) { var p = String(s || "").split("."); return { skin: SKIN[+p[0]] && p[0] !== "" ? +p[0] : d.skin, hair: has(HAIR, p[1]) ? p[1] : d.hair, wear: has(WEAR, p[2]) ? p[2] : d.wear, x: p.length > 3 ? p[3].replace(/[^gbd]/g, "") : d.x }; }
  function has(list, k) { return list.some(function (x) { return x[0] === k; }); }
  var S = {
    d: DESIGNS[q.get("d")] ? q.get("d") : "us", p: PAL[q.get("p")] ? q.get("p") : "red", g: TOLD[q.get("g")] ? q.get("g") : "kn", sw: q.get("sw") === "1",
    n: [q.get("a") || "Meera", q.get("b") || "Arjun"], c: [q.get("ca") || "Bengaluru", q.get("cb") || "Chennai"], y: q.get("y") || "", t: q.has("a") ? [q.get("na") || "", q.get("nb") || ""] : ["You are the best part of my mornings", "Save the last sip for me"], turn: false,
    l: [look(q.get("la"), { skin: 1, hair: "long", wear: "saree", x: "d" }), look(q.get("lb"), { skin: 2, hair: "short", wear: "kurta", x: "b" })], view: "both"
  };
  var NAME = /^[\p{L}\p{M}][\p{L}\p{M}\u200c\u200d .'-]{0,13}$/u, CITY = /^[\p{L}\p{M}][\p{L}\p{M}\u200c\u200d .'-]{0,19}$/u, NOTE = /^[\p{L}\p{M}\p{N}\u200c\u200d .,'’!?&:;()-]{0,60}$/u, DATE = /^[\p{L}\p{M}\p{N} .,/-]{0,18}$/u;

  // ---------- drawing helpers ----------
  function fit(ctx, text, font, max, min, w) { var s = max; ctx.font = font.replace("#", s); while (ctx.measureText(text).width > w && s > min) { s -= 3; ctx.font = font.replace("#", s); } return s; }
  function heartPath(ctx, x, y, s) {   // whole heart: centre x, notch near y - s*0.55, tip at y + s
    ctx.beginPath(); ctx.moveTo(x, y - s * 0.5);
    ctx.bezierCurveTo(x - s * 0.28, y - s * 1.08, x - s * 1.18, y - s * 0.95, x - s * 1.12, y - s * 0.18);
    ctx.bezierCurveTo(x - s * 1.06, y + s * 0.42, x - s * 0.35, y + s * 0.72, x, y + s);
    ctx.bezierCurveTo(x + s * 0.35, y + s * 0.72, x + s * 1.06, y + s * 0.42, x + s * 1.12, y - s * 0.18);
    ctx.bezierCurveTo(x + s * 1.18, y - s * 0.95, x + s * 0.28, y - s * 1.08, x, y - s * 0.5); ctx.closePath();
  }
  function halfHeart(ctx, x, y, s, who, col) { ctx.save(); ctx.beginPath(); ctx.rect(who ? x : x - s * 1.4, y - s * 1.4, s * 1.4, s * 2.8); ctx.clip(); heartPath(ctx, x, y, s); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function shade(hex, a) { var n = parseInt(hex.slice(1), 16); return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map(function (c) { return Math.round(a > 0 ? c + (255 - c) * a : c * (1 + a)); }).join(",") + ")"; }
  function ell(ctx, x, y, rx, ry, col, rot) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 7); ctx.fill(); }
  function blob(ctx, col, pts) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.bezierCurveTo.apply(ctx, pts[i]); ctx.closePath(); ctx.fill(); }

  // ---------- 1. the two of us ----------
  function person(ctx, cx, top, L, col, T) {   // 460 wide, about 620 tall
    var skin = SKIN[L.skin], dark = shade(skin, -0.16), hair = "#2b1d18", x = cx, hy = top + 205;
    ctx.save(); ctx.translate(x, 0); ctx.lineCap = "round"; ctx.lineJoin = "round";
    // hair behind the head
    if (L.hair === "long") blob(ctx, hair, [[-150, hy], [-165, hy - 210, 165, hy - 210, 150, hy], [158, hy + 130, 190, hy + 250, 150, hy + 330], [60, hy + 350, -60, hy + 350, -150, hy + 330], [-190, hy + 250, -158, hy + 130, -150, hy]]);
    if (L.hair === "wavy") { blob(ctx, hair, [[-150, hy], [-170, hy - 215, 170, hy - 215, 150, hy], [230, hy + 80, 150, hy + 130, 205, hy + 200], [240, hy + 270, 130, hy + 310, 80, hy + 285], [20, hy + 300, -20, hy + 300, -80, hy + 285], [-130, hy + 310, -240, hy + 270, -205, hy + 200], [-150, hy + 130, -230, hy + 80, -150, hy]]); }
    if (L.hair === "bob") blob(ctx, hair, [[-150, hy], [-168, hy - 212, 168, hy - 212, 150, hy], [165, hy + 80, 178, hy + 130, 150, hy + 150], [90, hy + 165, -90, hy + 165, -150, hy + 150], [-178, hy + 130, -165, hy + 80, -150, hy]]);
    if (L.hair === "bun") { ell(ctx, 0, hy - 190, 78, 68, hair); ctx.strokeStyle = T.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, hy - 150, 46, 3.6, 5.8); ctx.stroke(); }
    if (L.hair === "curly") [[-128, -40], [-138, 20], [128, -40], [138, 20], [-104, -108], [104, -108], [-48, -152], [48, -152], [0, -164]].forEach(function (p) { ell(ctx, p[0], hy + p[1], 56, 54, hair); });
    // body
    var by = hy + 185, bot = top + 640, wear = col;
    ctx.save(); ctx.beginPath(); ctx.moveTo(-235, bot); ctx.bezierCurveTo(-235, by + 90, -190, by + 40, -70, by + 8); ctx.lineTo(70, by + 8); ctx.bezierCurveTo(190, by + 40, 235, by + 90, 235, bot); ctx.closePath();
    ctx.fillStyle = L.wear === "saree" ? shade(wear, -0.28) : wear; ctx.fill(); ctx.clip();
    if (L.wear === "saree") {
      ctx.fillStyle = wear; ctx.beginPath(); ctx.moveTo(60, by - 10); ctx.lineTo(240, by + 60); ctx.lineTo(240, bot + 5); ctx.lineTo(-240, bot + 5); ctx.lineTo(-240, by + 215); ctx.quadraticCurveTo(-40, by + 170, 60, by - 10); ctx.fill();
      ctx.strokeStyle = T.gold; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(-250, by + 222); ctx.quadraticCurveTo(-40, by + 176, 62, by - 12); ctx.stroke();
      ctx.fillStyle = T.gold; [[90, 90], [165, 130], [40, 170], [115, 205], [-60, 235], [190, 235]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], by + p[1], 7, 0, 7); ctx.fill(); });
    }
    if (L.wear === "kurta") { ctx.fillStyle = shade(wear, 0.16); ctx.fillRect(-24, by, 48, 190); ctx.fillStyle = T.gold; [60, 105, 150].forEach(function (d) { ctx.beginPath(); ctx.arc(0, by + d, 8, 0, 7); ctx.fill(); }); }
    if (L.wear === "hoodie") { ctx.strokeStyle = shade(wear, -0.25); ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-110, by + 10); ctx.quadraticCurveTo(0, by + 120, 110, by + 10); ctx.stroke(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-34, by + 72); ctx.lineTo(-38, by + 160); ctx.moveTo(34, by + 72); ctx.lineTo(38, by + 150); ctx.stroke(); }
    if (L.wear === "shirt") { ctx.strokeStyle = shade(wear, -0.22); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, by + 60); ctx.lineTo(0, bot); ctx.stroke(); ctx.fillStyle = "#fff"; [105, 165, 225].forEach(function (d) { ctx.beginPath(); ctx.arc(14, by + d, 6, 0, 7); ctx.fill(); }); }
    ctx.restore();
    // neck and neckline
    ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(-50, hy + 100); ctx.lineTo(50, hy + 100); ctx.lineTo(54, by + 14); ctx.quadraticCurveTo(0, by + (L.wear === "saree" ? 78 : 50), -54, by + 14); ctx.closePath(); ctx.fill();
    if (L.wear === "shirt") { ctx.fillStyle = shade(wear, 0.28); [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(s * 58, by - 6); ctx.lineTo(0, by + 58); ctx.lineTo(s * 74, by + 78); ctx.lineTo(s * 96, by + 12); ctx.closePath(); ctx.fill(); }); }
    if (L.wear === "kurta") { ctx.strokeStyle = shade(wear, 0.16); ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(-60, by + 6); ctx.quadraticCurveTo(0, by + 58, 60, by + 6); ctx.stroke(); }
    if (L.wear === "saree") { ctx.strokeStyle = T.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-52, by + 4); ctx.quadraticCurveTo(0, by + 58, 52, by + 4); ctx.stroke(); }
    // head
    ell(ctx, -132, hy + 12, 24, 32, dark); ell(ctx, 132, hy + 12, 24, 32, dark);
    blob(ctx, skin, [[-132, hy - 20], [-132, hy - 185, 132, hy - 185, 132, hy - 20], [134, hy + 80, 70, hy + 148, 0, hy + 148], [-70, hy + 148, -134, hy + 80, -132, hy - 20]]);
    if (L.wear === "saree") { ctx.fillStyle = T.gold; [-134, 134].forEach(function (e) { ctx.beginPath(); ctx.arc(e, hy + 52, 13, 0, 7); ctx.fill(); }); }
    // beard under the mouth
    if (L.x.indexOf("b") >= 0) { blob(ctx, hair, [[-133, hy + 4], [-120, hy + 40, -108, hy + 48, -72, hy + 44], [-40, hy + 34, 40, hy + 34, 72, hy + 44], [108, hy + 48, 120, hy + 40, 133, hy + 4], [138, hy + 96, 74, hy + 164, 0, hy + 164], [-74, hy + 164, -138, hy + 96, -133, hy + 4]]); ell(ctx, 0, hy + 80, 50, 23, skin); }
    // face
    ell(ctx, -76, hy + 44, 25, 15, "rgba(226,92,84,.28)"); ell(ctx, 76, hy + 44, 25, 15, "rgba(226,92,84,.28)");
    ctx.strokeStyle = "#2b1d18"; ctx.lineWidth = 9;
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(s * 54, hy + 12, 19, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(s * 30, hy - 32); ctx.quadraticCurveTo(s * 54, hy - 46, s * 80, hy - 30); ctx.stroke(); ctx.lineWidth = 9; });
    ctx.strokeStyle = shade(skin, -0.32); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-9, hy + 38); ctx.quadraticCurveTo(0, hy + 46, 10, hy + 38); ctx.stroke();
    ctx.fillStyle = "#8f2a2a"; ctx.beginPath(); ctx.moveTo(-34, hy + 72); ctx.quadraticCurveTo(0, hy + 118, 34, hy + 72); ctx.quadraticCurveTo(0, hy + 80, -34, hy + 72); ctx.fill();
    if (L.x.indexOf("d") >= 0) ell(ctx, 0, hy - 48, 9, 10, "#b3202a");
    // hair in front
    if (L.hair === "long" || L.hair === "bun" || L.hair === "braid" || L.hair === "wavy") blob(ctx, hair, [[0, hy - 112], [-50, hy - 88, -112, hy - 62, -138, hy + 24], [-176, hy - 200, 176, hy - 200, 138, hy + 24], [112, hy - 62, 50, hy - 88, 0, hy - 112]]);
    if (L.hair === "bob") blob(ctx, hair, [[-138, hy + 20], [-176, hy - 205, 176, hy - 205, 138, hy + 20], [130, hy - 20, 124, hy - 52, 108, hy - 66], [40, hy - 52, -40, hy - 52, -108, hy - 66], [-124, hy - 52, -130, hy - 20, -138, hy + 20]]);
    if (L.hair === "short") blob(ctx, hair, [[-139, hy - 4], [-168, hy - 130, -92, hy - 196, 14, hy - 190], [122, hy - 196, 164, hy - 120, 139, hy - 4], [132, hy - 44, 122, hy - 62, 108, hy - 82], [30, hy - 74, -40, hy - 92, -78, hy - 118], [-96, hy - 90, -130, hy - 60, -139, hy - 4]]);
    if (L.hair === "curly") [[-96, -92], [-52, -118], [0, -122], [52, -118], [96, -92], [-124, -52], [124, -52]].forEach(function (p) { ell(ctx, p[0], hy + p[1], 40, 36, hair); });
    if (L.hair === "braid") { for (var i = 0; i < 6; i++) ell(ctx, 146 + (i % 2 ? 6 : -6) - i * 3, hy + 60 + i * 44, 32 - i * 2.4, 29, i % 2 ? hair : "#3a2720"); ctx.fillStyle = T.ink; ctx.beginPath(); ctx.arc(126, hy + 322, 15, 0, 7); ctx.fill(); }
    if (L.x.indexOf("g") >= 0) { ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 8; [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(s * 56, hy + 8, 41, 0, 7); ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * 97, hy); ctx.lineTo(s * 130, hy - 6); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-15, hy + 4); ctx.quadraticCurveTo(0, hy - 8, 15, hy + 4); ctx.stroke(); }
    ctx.restore();
  }
  function dUs(ctx, cx, who, T) {
    var top = 118, L = S.l[who], inner = who ? -1 : 1;
    ell(ctx, cx, top + 330, 300, 300, shade(T.soft, 0.72));
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 330, 0, 660, top + 628); ctx.clip(); person(ctx, cx, top, L, T.wear[who], T); ctx.restore();
    halfHeart(ctx, cx + inner * 392, top + 300, 92, who, T.ink);
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = T.ink;
    fit(ctx, S.n[who], HAND, 180, 90, 620); ctx.fillText(S.n[who], cx, 922);
    if (S.y) { ctx.fillStyle = T.text; fit(ctx, S.y, ROUND, 56, 34, 560); ctx.fillText(S.y, cx, 1000); }
  }
  // ---------- 2. told you so ----------
  function dTold(ctx, cx, who, T) {
    var right = S.sw ? 1 : 0, say = who === right, t = TOLD[S.g], big = say ? t[1] : t[3], small = say ? t[2] : t[4], w = 640, h = 400, x = cx - w / 2, y = 165, inner = who ? -1 : 1, r = 70;
    ctx.fillStyle = say ? T.ink : "#fff"; ctx.strokeStyle = T.ink; ctx.lineWidth = 12; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    var tx = cx + inner * 130; ctx.lineTo(tx + 60, y + h); ctx.lineTo(tx - inner * 90, y + h + 105); ctx.lineTo(tx - 50, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = say ? "#fff" : T.ink;
    var one = fit(ctx, big, ROUND, 150, 60, w - 90), words = big.split(" "), lines = [big], sz = one;
    if (one < 112 && words.length > 1) { var cut = Math.ceil(words.length / 2), l2 = [words.slice(0, cut).join(" "), words.slice(cut).join(" ")]; sz = Math.min(fit(ctx, l2[0], ROUND, 104, 60, w - 90), fit(ctx, l2[1], ROUND, 104, 60, w - 90)); lines = l2; }
    ctx.font = ROUND.replace("#", sz); var lh = sz * 1.16, mid = y + (small ? 158 : 205);
    lines.forEach(function (l, i) { ctx.fillText(l, cx, mid + (i - (lines.length - 1) / 2) * lh); });
    if (small) { ctx.fillStyle = say ? "#fff" : T.text; fit(ctx, small, HAND, 70, 44, w - 100); ctx.fillText(small, cx, y + h - 54); }
    ctx.textBaseline = "alphabetic"; ctx.fillStyle = T.ink; fit(ctx, S.n[who], HAND, 180, 90, 620); ctx.fillText(S.n[who], cx, 858);
    ctx.fillStyle = T.text; var s2 = say ? "always right" : "has learnt to agree"; fit(ctx, s2, ROUND, 62, 40, 600); ctx.fillText(s2, cx, 948);
  }
  // ---------- 3. one heart ----------
  function dHeart(ctx, cx, who, T) {
    var s = 430, edge = cx + (who ? -250 : 250), cy = 470;
    halfHeart(ctx, edge, cy, s, who, who ? T.soft : T.ink);
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = who ? T.text : "#fff";
    var tx = edge + (who ? 1 : -1) * 222; fit(ctx, S.n[who], ROUND, 150, 54, 385); ctx.fillText(S.n[who], tx, cy - 92);
    ctx.textBaseline = "alphabetic"; ctx.fillStyle = T.text;
    var foot = S.y || (who ? "half" : "my other"); fit(ctx, foot, S.y ? ROUND : HAND, S.y ? 66 : 100, 40, 420); ctx.fillText(foot, cx + (who ? 90 : -90), 985);
  }
  // ---------- 4. two cities ----------
  function dMiles(ctx, cx, who, T) {
    var inner = who ? -1 : 1, other = S.c[1 - who];
    ctx.strokeStyle = T.soft; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.setLineDash([2, 34]);
    ctx.beginPath(); ctx.moveTo(cx, 330); ctx.quadraticCurveTo(cx + inner * 190, 120, cx + inner * 440, 150); ctx.stroke(); ctx.setLineDash([]);
    // map pin with a heart
    ctx.fillStyle = T.ink; ctx.beginPath(); ctx.arc(cx, 330, 92, Math.PI * 0.86, Math.PI * 0.14); ctx.quadraticCurveTo(cx + 55, 430, cx, 505); ctx.quadraticCurveTo(cx - 55, 430, cx - 87, 368); ctx.closePath(); ctx.fill();
    heartPath(ctx, cx, 332, 42); ctx.fillStyle = "#fff"; ctx.fill();
    ell(ctx, cx, 528, 74, 13, shade(T.soft, 0.45));
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = T.ink; fit(ctx, S.c[who], ROUND, 170, 74, 640); ctx.fillText(S.c[who], cx, 712);
    ctx.fillStyle = T.text; fit(ctx, S.n[who] + " is here.", ROUND, 64, 40, 600); ctx.fillText(S.n[who] + " is here.", cx, 806);
    ctx.fillStyle = T.ink; fit(ctx, "Half my heart is in", HAND, 82, 48, 600); ctx.fillText("Half my heart is in", cx, 918); fit(ctx, other, HAND, 100, 56, 600); ctx.fillText(other, cx, 1024);
  }
  var DRAW = { us: dUs, told: dTold, heart: dHeart, miles: dMiles };
  // the other side of each mug: a note from the other person, in handwriting
  function dNote(ctx, cx, who, T) {
    var text = S.t[who].trim(), size = 150, lines, lh;
    for (; size > 60; size -= 4) {
      ctx.font = HAND.replace("#", size); lines = []; var cur = "";
      text.split(/\s+/).forEach(function (w) { var t = cur ? cur + " " + w : w; if (cur && ctx.measureText(t).width > 620) { lines.push(cur); cur = w; } else cur = t; }); lines.push(cur); lh = size * 1.14;
      if (lines.length * lh <= 560 && lines.every(function (l) { return ctx.measureText(l).width <= 640; })) break;
    }
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = T.ink;
    var top = 500 - lines.length * lh / 2 + size * 0.78;
    lines.forEach(function (l, i) { ctx.fillText(l, cx, top + i * lh); });
    ctx.fillStyle = T.soft; heartPath(ctx, cx, Math.max(118, top - size * 0.78 - 78), 34); ctx.fill();
    ctx.fillStyle = T.text; fit(ctx, "love, " + S.n[1 - who], HAND, 92, 48, 560); ctx.fillText("love, " + S.n[1 - who], cx, Math.min(1010, top + (lines.length - 1) * lh + 150));
  }
  function drawPrint(cv, who, d) {
    var ctx = cv.getContext("2d"), T = PAL[S.p]; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, M.PW, M.PH);
    ZONES.forEach(function (z, i) { ctx.save(); (S.t[who].trim() && i === who ? dNote : DRAW[d || S.d])(ctx, z, who, T); ctx.restore(); });
  }

  // ---------- preview ----------
  var prints = [0, 1].map(function () { var c = document.createElement("canvas"); c.width = M.PW; c.height = M.PH; return c; });
  var out = [$("#cp-a"), $("#cp-b")], busy = false, again = false, thumbsFor = "";
  function render() {
    sync(); if (busy) { again = true; return; } busy = true;
    ready.then(function () { drawPrint(prints[0], 0); drawPrint(prints[1], 1); return M.wrapMug(prints[S.turn ? 1 : 0], "l", out[0], "white"); })
      .then(function () { return M.wrapMug(prints[S.turn ? 0 : 1], "r", out[1], "white"); })
      .then(function () { thumbs(); document.documentElement.dataset.cpReady = "1"; busy = false; if (again) { again = false; render(); } }).catch(function () { busy = false; });
  }
  function thumbs() {   // the four designs with the couple's own names
    var key = JSON.stringify([S.p, S.n, S.c, S.l, S.g, S.sw, S.y]); if (key === thumbsFor) return; thumbsFor = key;
    var big = document.createElement("canvas"); big.width = 1640; big.height = 1140;
    $$(".cp-d canvas").forEach(function (cv) {
      var ctx = big.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, big.width, big.height);
      [0, 1].forEach(function (w) { ctx.save(); DRAW[cv.dataset.d](ctx, w ? 1210 : 430, w, PAL[S.p]); ctx.restore(); });
      var c = cv.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(big, 0, 0, cv.width, cv.height);
    });
  }
  function link() {
    var p = new URLSearchParams({ d: S.d, a: S.n[0].trim(), b: S.n[1].trim(), p: S.p });
    if (S.d === "us") { S.l.forEach(function (l, i) { p.set(i ? "lb" : "la", [l.skin, l.hair, l.wear, l.x || "n"].join(".")); }); }
    if (S.d === "told") { p.set("g", S.g); if (S.sw) p.set("sw", "1"); }
    if (S.d === "miles") { p.set("ca", S.c[0].trim()); p.set("cb", S.c[1].trim()); }
    if (S.y.trim() && (S.d === "us" || S.d === "heart")) p.set("y", S.y.trim());
    if (S.t[0].trim()) p.set("na", S.t[0].trim()); if (S.t[1].trim()) p.set("nb", S.t[1].trim());
    return location.origin + location.pathname + "?" + p.toString();
  }
  function sync() {
    var okN = S.n.every(function (n) { return NAME.test(n.trim()); }), okC = S.d !== "miles" || S.c.every(function (n) { return CITY.test(n.trim()); }), okY = DATE.test(S.y.trim()), okT = S.t.every(function (n) { return NOTE.test(n.trim()); });
    var warn = $("#cp-warn"), btn = $("#cp-order [data-order]"), ok = okN && okC && okY && okT;
    warn.hidden = ok; warn.textContent = !okN ? "Please add both names, letters only, up to 14 each." : !okC ? "Please add both cities, letters only, up to 20 each." : !okY ? "Please use letters and numbers only for the date line." : !okT ? "Please keep each note to 60 letters, numbers and simple punctuation (no emoji)." : "";
    btn.disabled = !ok;
    btn.dataset.name = "Couple Mugs (set of 2) | " + DESIGNS[S.d].label + " | " + S.n[0].trim() + " & " + S.n[1].trim() + (S.d === "miles" ? " | " + S.c[0].trim() + " & " + S.c[1].trim() : "") + " | " + PAL[S.p].label + " | Design: " + link();
    $$("[data-for]").forEach(function (el) { el.hidden = el.dataset.for.split(" ").indexOf(S.d) < 0; });
    $$(".cp-d").forEach(function (b) { var on = b.dataset.d === S.d; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    if (!window.NV_PREVIEW) try { history.replaceState(null, "", link().replace(location.origin, "") + (ADMIN ? "&admin=1" : "")); } catch (e) {}
  }

  // ---------- controls ----------
  function chips(el, list, cur, set) {
    el.innerHTML = list.map(function (x) { var on = cur() === x[0]; return '<button type="button" class="cm-chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("");
    el.onclick = function (e) { var b = e.target.closest("[data-v]"); if (!b) return; set(b.dataset.v); chips(el, list, cur, set); render(); };
  }
  function lookUi(i) {
    var L = S.l[i], box = $("#cp-look" + i), sk = box.querySelector(".cp-skin"), ex = box.querySelector(".cp-extra");
    sk.innerHTML = SKIN.map(function (c, k) { return '<button type="button" class="cp-sw' + (L.skin === k ? " on" : "") + '" aria-pressed="' + (L.skin === k) + '" aria-label="Skin tone ' + (k + 1) + '" data-k="' + k + '" style="background:' + c + '"></button>'; }).join("");
    sk.onclick = function (e) { var b = e.target.closest("[data-k]"); if (b) { L.skin = +b.dataset.k; lookUi(i); render(); } };
    chips(box.querySelector(".cp-hair"), HAIR, function () { return L.hair; }, function (v) { L.hair = v; });
    chips(box.querySelector(".cp-wear"), WEAR, function () { return L.wear; }, function (v) { L.wear = v; });
    ex.innerHTML = EXTRA.map(function (x) { var on = L.x.indexOf(x[0]) >= 0; return '<button type="button" class="cm-chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-x="' + x[0] + '">' + x[1] + "</button>"; }).join("");
    ex.onclick = function (e) { var b = e.target.closest("[data-x]"); if (!b) return; var k = b.dataset.x; L.x = L.x.indexOf(k) >= 0 ? L.x.replace(k, "") : L.x + k; lookUi(i); render(); };
  }
  function names() { [0, 1].forEach(function (i) { $("#cp-lookn" + i).textContent = S.n[i].trim() || (i ? "Mug 2" : "Mug 1"); $("#cp-tn" + i).textContent = "On " + (S.n[i].trim() || "this") + "’s mug, from " + (S.n[1 - i].trim() || "you"); }); }
  [["#cp-n0", "n", 0, 14], ["#cp-n1", "n", 1, 14], ["#cp-c0", "c", 0, 20], ["#cp-c1", "c", 1, 20]].forEach(function (f) { var el = $(f[0]); el.value = S[f[1]][f[2]]; el.addEventListener("input", function () { S[f[1]][f[2]] = el.value.slice(0, f[3]); names(); render(); }); });
  var y = $("#cp-y"); y.value = S.y; y.addEventListener("input", function () { S.y = y.value.slice(0, 18); render(); });
  $("#cp-designs").addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (b) { S.d = b.dataset.d; render(); } });
  chips($("#cp-lang"), Object.keys(TOLD).map(function (k) { return [k, TOLD[k][0]]; }), function () { return S.g; }, function (v) { S.g = v; });
  chips($("#cp-pal"), Object.keys(PAL).map(function (k) { return [k, '<i style="background:' + PAL[k].ink + '"></i><i style="background:' + PAL[k].soft + '"></i>' + PAL[k].label]; }), function () { return S.p; }, function (v) { S.p = v; });
  $("#cp-swap").addEventListener("click", function () { S.sw = !S.sw; render(); });
  function side(turned) { S.turn = turned; $$(".cp-view").forEach(function (x) { var on = (x.dataset.v === "note") === turned; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); render(); }
  $$(".cp-view").forEach(function (b) { b.addEventListener("click", function () { side(b.dataset.v === "note"); }); });
  // notes: typing one turns the mugs round to show it
  var last = 0;
  [0, 1].forEach(function (i) { var el = $("#cp-t" + i); el.value = S.t[i]; el.addEventListener("focus", function () { last = i; if (!S.turn) side(true); }); el.addEventListener("input", function () { S.t[i] = el.value.slice(0, 60); render(); }); });
  $("#cp-ideas").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; S.t[last] = $("#cp-t" + last).value = b.textContent; last = 1 - last; side(true); });
  ["#cp-designs", "#cp-look0", "#cp-look1"].forEach(function (s) { $(s).addEventListener("click", function () { if (S.turn) side(false); }); });
  lookUi(0); lookUi(1); names();
  // no Razorpay item for the set yet: say plainly that this opens WhatsApp
  var ob = $("#cp-order [data-order]");
  if (!ob.dataset.rzp) { ob.textContent = "Order on WhatsApp · ₹" + ob.dataset.price; $$("#cp-order .wa-icon, #cp-order .pay-note").forEach(function (x) { x.remove(); }); }
  // the Valentine's order-by line goes away once the date has passed
  var by = $("#cp-by"); if (by && Date.now() > Date.parse(by.dataset.until)) by.hidden = true;
  if (ADMIN) [0, 1].forEach(function (i) {
    var d = document.createElement("button"); d.type = "button"; d.className = "ask"; d.textContent = "Download print file: mug " + (i + 1);
    d.addEventListener("click", function () { ready.then(function () { drawPrint(prints[i], i); var a = document.createElement("a"); a.href = prints[i].toDataURL("image/png"); a.download = "couple-" + S.d + "-mug" + (i + 1) + "-print.png"; a.click(); }); });
    $("#cp-order").after(d);
  });
  render();
})();
