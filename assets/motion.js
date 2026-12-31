// NevervoidStore: subtle motion. Things fade up gently as they scroll into view; nothing moves if the visitor asks for reduced motion.
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = ".hp-hero>div:first-child>*, .hp-hg a, .hub-tx>*, .hub-stage, .hp-h, .hp-cat, .hp-fp>*, .hp-note, .real, .hp-psg>div:first-child>*, .hp-mk a, .hp-xm, .hp-oc a, .hp-sec>.hp-why>*, .grid .card, .related .card, .rvs, .pdp .buybox, .post-body>h2, .faq details, .wl-grid>div, .wl-p, .wl-steps li, .wl-stage";
  var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
  if (!els.length) return;
  document.documentElement.classList.add("mo");
  var vh = window.innerHeight;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("nv-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
  var seen = new Map();
  els.forEach(function (el) {
    var p = el.parentElement, i = seen.get(p) || 0; seen.set(p, i + 1);
    el.classList.add("nv-rv"); el.style.setProperty("--d", Math.min(i, 6) * 70 + "ms");
    io.observe(el);
  });
  // fast scrolling can skip past an element: anything already above the fold gets shown
  var t = 0; window.addEventListener("scroll", function () { if (t) return; t = setTimeout(function () { t = 0;
    els.forEach(function (el) { if (!el.classList.contains("nv-in") && el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add("nv-in"); }); }, 150); }, { passive: true });
  // safety: never leave anything hidden
  setTimeout(function () { els.forEach(function (el) { if (el.getBoundingClientRect().top < vh) el.classList.add("nv-in"); }); }, 2500);
})();

// ---- lively layer: glow, float, tilt, sparkles (all off with reduced motion) ----
(function () {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  function sparkles(host, n) {
    var c = document.createElement("canvas"); c.className = "nv-spark"; c.setAttribute("aria-hidden", "true"); host.prepend(c);
    var g = c.getContext("2d"), P = [], w = 0, h = 0, dpr = Math.min(2, window.devicePixelRatio || 1), on = true, raf = 0;
    function size() { w = host.clientWidth; h = host.clientHeight; c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function seed() { P = []; for (var i = 0; i < n; i++) P.push({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.8, v: .08 + Math.random() * .25, t: Math.random() * 6.28, gold: Math.random() < .55 }); }
    function draw() {
      if (!on) { raf = 0; return; }
      g.clearRect(0, 0, w, h);
      for (var i = 0; i < P.length; i++) { var p = P[i]; p.y -= p.v; p.t += .03; if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        var a = .35 + .45 * Math.sin(p.t); g.globalAlpha = Math.max(0, a); g.fillStyle = p.gold ? "#d9a441" : "#2f7a55";
        g.beginPath(); g.arc(p.x + Math.sin(p.t * .7) * 6, p.y, p.r, 0, 6.283); g.fill();
        if (p.r > 1.9) { g.globalAlpha = Math.max(0, a * .5); g.fillRect(p.x + Math.sin(p.t * .7) * 6 - p.r * 2.4, p.y - .4, p.r * 4.8, .8); g.fillRect(p.x + Math.sin(p.t * .7) * 6 - .4, p.y - p.r * 2.4, .8, p.r * 4.8); } }
      raf = requestAnimationFrame(draw);
    }
    size(); seed(); new ResizeObserver(function () { size(); }).observe(host);
    new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(host);
  }
  var hero = document.querySelector(".hp-hero");
  if (hero) {
    var au = document.createElement("div"); au.className = "nv-aura"; au.setAttribute("aria-hidden", "true"); au.innerHTML = "<i></i><i></i><i></i>"; hero.prepend(au);
    sparkles(hero, window.innerWidth < 700 ? 22 : 46);
  }
  var hub = document.querySelector(".hub-stage");
  if (hub) {
    var halo = document.createElement("div"); halo.className = "nv-halo"; halo.setAttribute("aria-hidden", "true"); hub.prepend(halo);
    sparkles(hub, 18);
    var f = document.getElementById("hub-file");
    if (f) f.addEventListener("change", function () { hub.classList.remove("nv-flash"); void hub.offsetWidth; setTimeout(function () { hub.classList.add("nv-flash"); }, 350); });
  }
  // gentle 3D tilt toward the pointer (mouse only)
  if (fine) document.querySelectorAll(".hp-hg a, .card, .hp-cat .hp-ph, .hub-case").forEach(function (el) {
    el.classList.add("nv-tilt");
    el.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); el.style.setProperty("--ry", (x * 9).toFixed(2) + "deg"); el.style.setProperty("--mx", (x * 100 + 50) + "%"); el.style.setProperty("--my", (y * 100 + 50) + "%"); });
    el.addEventListener("pointerleave", function () { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
  });
  // design counts tick up when they appear
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target);
    var el = e.target, m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return; var to = +m[1], t0 = performance.now();
    (function step(t) { var k = Math.min(1, (t - t0) / 1100), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + m[2]; if (k < 1) requestAnimationFrame(step); })(t0); }); });
  document.querySelectorAll(".hp-cnt").forEach(function (el) { io.observe(el); });
})();
