// NevervoidStore /new-employee-welcome-mugs/: live preview of a welcome mug (logo + new joiner's name + a line) on the 3D mug.
// The logo stays in the browser; it is never uploaded. The quote goes out as a WhatsApp message.
(function () {
  var C = window.NV_WELCOME || {}, $ = function (id) { return document.getElementById(id); };
  var nameI = $("wl-name"), lineI = $("wl-line"), coI = $("wl-co"), logoI = $("wl-logo"), box = $("wl-3d"), flat = $("wl-flat"), quote = $("wl-quote");
  if (!nameI || !box) return;
  var stage = box.parentElement, logo = null, viewer = null, loading = false;

  var can3d = false;
  try { var c0 = document.createElement("canvas"), gl = c0.getContext("webgl2"); can3d = !!gl; if (gl) { var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } } catch (e) {}
  var n = navigator, cn = n.connection || {};
  if ((n.hardwareConcurrency || 4) < 4 || (n.deviceMemory && n.deviceMemory < 4) || cn.saveData) can3d = false;
  if (!can3d) stage.classList.add("no3d");

  function fit(g, text, font, max, size) { var s = size; do { g.font = font.replace("{s}", s); s -= 4; } while (g.measureText(text).width > max && s > 20); }
  function wrap() {
    var W = 1700, H = 760, c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    var cx = W / 2, name = (nameI.value || "").trim() || "Your name", line = lineI.value, co = (coI.value || "").trim();
    g.textAlign = "center"; g.textBaseline = "alphabetic";
    // logo (or company name) at the top of the front panel
    if (logo) { var lh = 150, lw = Math.min(520, logo.width * lh / logo.height); if (lw === 520) lh = logo.height * lw / logo.width; g.drawImage(logo, cx - lw / 2, 70 + (150 - lh) / 2, lw, lh); }
    else { g.fillStyle = "#1f4d36"; fit(g, co || "YOUR LOGO", "700 {s}px 'Josefin Sans', sans-serif", 520, 64); g.fillText((co || "YOUR LOGO").toUpperCase(), cx, 170); }
    g.strokeStyle = "#d9a441"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 70, 262); g.lineTo(cx + 70, 262); g.stroke();
    g.fillStyle = "#1c2420"; fit(g, name, "400 {s}px Prata, Georgia, serif", 620, 150); g.fillText(name, cx, 455);
    g.fillStyle = "#1f4d36"; fit(g, line, "400 {s}px Parisienne, cursive", 640, 84); g.fillText(line, cx, 590);
    return c;
  }
  function drawFlat(c) { if (!flat) return; flat.width = 900; flat.height = 760; flat.getContext("2d").drawImage(c, 400, 0, 900, 760, 0, 0, 900, 760); }
  var t = 0;
  function update() {
    clearTimeout(t); t = setTimeout(function () {
      var c = wrap();
      if (viewer) viewer.setImage(c); else drawFlat(c);
      var msg = "Hi! I'd like welcome mugs for new joiners.\nName on the mug: " + (nameI.value || "").trim() + "\nLine: " + lineI.value +
        (coI.value.trim() ? "\nCompany: " + coI.value.trim() : "") + "\nHow many mugs: \nJoining date: \n" + (logo ? "I'll send our logo in this chat." : "");
      quote.href = "https://wa.me/" + (C.wa || "") + "?text=" + encodeURIComponent(msg);
    }, 120);
  }
  function mount() {
    if (!can3d || viewer || loading) return; loading = true;
    import("/assets/mug3d.js").then(function (m) { viewer = m.mount(box, wrap(), 0, null, { front: true, amp: 0.7, dist: 1.35 }); }).catch(function () { can3d = false; stage.classList.add("no3d"); update(); });
  }
  [nameI, coI].forEach(function (i) { i.addEventListener("input", update); });
  lineI.addEventListener("change", update);
  logoI.addEventListener("change", function () {
    var f = logoI.files && logoI.files[0]; if (!f) return;
    var u = URL.createObjectURL(f), im = new Image();
    im.onload = function () { URL.revokeObjectURL(u); logo = im; update(); };
    im.onerror = function () { URL.revokeObjectURL(u); alert("Sorry, that logo couldn't be opened. Please try a PNG or JPG."); };
    im.src = u; logoI.value = "";
  });
  quote.addEventListener("click", function () { try { if (window.nvTrack) window.nvTrack("Lead", { content_name: "welcome_mug" }); } catch (e) {} });
  var ready = document.fonts && document.fonts.load ? Promise.all(["400 80px Prata", "400 80px Parisienne", "700 60px 'Josefin Sans'"].map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve();
  ready.then(function () {
    update();
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); mount(); } }, { rootMargin: "200px" }); io.observe(stage); } else mount();
  });
})();
