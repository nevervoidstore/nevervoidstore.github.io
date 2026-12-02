/* Header: mobile menu and product search. The search index (/search.json) loads only when search is first opened. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = (document.querySelector('link[href*="assets/store.css"]') || {}).getAttribute ? document.querySelector('link[href*="assets/store.css"]').getAttribute("href").replace(/assets\/store\.css.*$/, "") : "";

  // mobile menu
  var mb = $(".hmenu"), dr = $("#hdrawer");
  if (mb && dr) {
    mb.addEventListener("click", function () { var open = dr.hidden; dr.hidden = !open; mb.setAttribute("aria-expanded", String(open)); });
    dr.addEventListener("click", function (e) { if (e.target.closest("a")) { dr.hidden = true; mb.setAttribute("aria-expanded", "false"); } });
  }

  // search
  var css = document.createElement("style");
  css.textContent =
    ".srch{position:fixed;inset:0;z-index:80;background:rgba(28,36,32,.35);display:flex;justify-content:center;align-items:flex-start;padding:10px}" +
    ".srch[hidden]{display:none}" +
    ".srch-box{background:var(--cream,#fbf6ec);width:100%;max-width:620px;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.2);overflow:hidden;margin-top:6vh}" +
    ".srch-in{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line,#e6dfd0)}" +
    ".srch-in input{flex:1;border:0;background:none;font:inherit;font-size:17px;outline:none;color:var(--ink,#1c2420)}" +
    ".srch-in button{border:0;background:none;font-size:15px;font-weight:600;color:var(--green,#1f4d36);cursor:pointer}" +
    ".srch-list{max-height:65vh;overflow-y:auto}" +
    ".srch-list a{display:flex;align-items:center;gap:12px;padding:10px 16px;text-decoration:none;color:inherit}" +
    ".srch-list a:hover,.srch-list a.on{background:#fff}" +
    ".srch-list img{width:48px;height:48px;object-fit:cover;border-radius:6px;background:#fff;flex:none}" +
    ".srch-list b{display:block;font-size:15px;font-weight:600}.srch-list span{font-size:13px;color:var(--muted,#5d6862)}.srch-list s{margin-left:6px}" +
    ".srch-none{padding:18px 16px;color:var(--muted,#5d6862);font-size:15px}";
  document.head.appendChild(css);

  var SYN = { dog: ["pup", "puppy", "puppies", "dachshund", "retriever"], dogs: ["pup", "puppies"], puppy: ["pup", "dog"], cat: ["kitten", "kitty"], cats: ["cat"], mobile: ["phone", "case"], cover: ["case"], amma: ["mom", "mother"], mom: ["amma", "mother"], ajji: ["grandma", "paati", "nani"], grandma: ["ajji", "paati", "nani"], xmas: ["christmas"] };
  var data = null, ov = null, inp, list, sel = 0;
  function norm(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " "); }
  function load() {
    if (data) return Promise.resolve(data);
    return fetch(root + "search.json").then(function (r) { return r.json(); }).then(function (d) { data = d.map(function (x) { x.t = norm(x.n + " " + x.k); x.nn = norm(x.n); return x; }); return data; });
  }
  function render() {
    var q = norm(inp.value).trim(), words = q.split(/\s+/).filter(Boolean);
    if (!data) return;
    var res = !words.length ? data.slice(0, 6) : data.map(function (x) {
      var sc = 0;
      for (var i = 0; i < words.length; i++) { var w = words[i], alts = [w].concat(SYN[w] || []), hit = false;
        for (var j = 0; j < alts.length && !hit; j++) hit = x.t.indexOf(alts[j]) >= 0 || (alts[j].length > 3 && x.t.indexOf(alts[j].slice(0, -1)) >= 0);
        if (!hit) return null; sc += x.nn.indexOf(w) >= 0 ? 3 : 1; }
      return { x: x, sc: sc };
    }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 30).map(function (r) { return r.x; });
    sel = 0;
    list.innerHTML = res.length ? res.map(function (x, i) {
      return '<a href="' + root + x.u + '"' + (i === 0 ? ' class="on"' : "") + '><img src="' + x.i + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><div><b>' + x.n.replace(/</g, "&lt;") + "</b><span>" + (x.p ? x.p + (x.w ? "<s>" + x.w + "</s>" : "") : "Personalise it") + "</span></div></a>";
    }).join("") : '<div class="srch-none">No matches. Try “dog”, “Santa”, “cat” or “case”.</div>';
  }
  function open() {
    if (!ov) {
      ov = document.createElement("div"); ov.className = "srch"; ov.hidden = true;
      ov.innerHTML = '<div class="srch-box" role="dialog" aria-label="Search products"><div class="srch-in"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" placeholder="Search mugs, cases, pets, Santa…" aria-label="Search products" autocomplete="off"><button type="button">Close</button></div><div class="srch-list"></div></div>';
      document.body.appendChild(ov);
      inp = $("input", ov); list = $(".srch-list", ov);
      $("button", ov).addEventListener("click", close);
      ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
      inp.addEventListener("input", render);
      inp.addEventListener("keydown", function (e) {
        var as = list.querySelectorAll("a"); if (!as.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); as[sel].classList.remove("on"); sel = (sel + (e.key === "ArrowDown" ? 1 : as.length - 1)) % as.length; as[sel].classList.add("on"); as[sel].scrollIntoView({ block: "nearest" }); }
        if (e.key === "Enter") { e.preventDefault(); location.href = as[sel].href; }
      });
    }
    ov.hidden = false; inp.value = ""; inp.focus();
    list.innerHTML = '<div class="srch-none">Loading…</div>';
    load().then(render).catch(function () { list.innerHTML = '<div class="srch-none">Search isn’t available right now.</div>'; });
    try { if (window.gtag) gtag("event", "search_open"); } catch (e) {}
  }
  function close() { if (ov) ov.hidden = true; }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-search]")) { e.preventDefault(); open(); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); if (e.key === "/" && !/input|textarea|select/i.test((e.target.tagName || ""))) { e.preventDefault(); open(); } });
})();
