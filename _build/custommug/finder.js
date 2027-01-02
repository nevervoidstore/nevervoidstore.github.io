// NevervoidStore gift finder: three big taps (who · what they love · mug or case), then the three best gifts.
// Answers live in the address (#mom/coffee/mug) so the back button, refresh and sharing all work.
(function () {
  var D = window.NV_FINDER || [], root = document.getElementById("gf"); if (!root) return;
  var steps = [].slice.call(root.querySelectorAll(".gf-step")), dots = [].slice.call(root.querySelectorAll(".gf-dots i"));
  var back = root.querySelector(".gf-back"), cards = document.getElementById("gf-cards"), rh = document.getElementById("gf-rh");
  var KEYS = ["who", "love", "type"], A = {};
  var WHO = { partner: "your partner", mom: "Mom", dad: "Dad", grandma: "Grandma", friend: "your friend", pet: "a pet parent", team: "someone at work", me: "you" };
  var LOVE = { coffee: "coffee", pets: "their pet", love: "the two of you", funny: "a good laugh", flowers: "pretty things", photo: "a special photo", name: "their name", words: "sweet words" };
  function track(n, d) { try { if (window.nvTrack) window.nvTrack(n, d || {}); } catch (e) {} }
  function rupee(n) { return "₹" + Number(n).toLocaleString("en-IN"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function score(it) {
    var s = 0;
    if (it.who.indexOf(A.who) >= 0) s += 4; else s -= 5;       // never suggest a gift for the wrong person
    if (it.love.indexOf(A.love) >= 0) s += 5;
    if (A.type && A.type !== "any") { if (it.type === A.type) s += 3; else s -= 6; }
    if (it.maker) s += 1.5;                                   // made just for them beats off-the-shelf
    if ((A.love === "photo" || A.love === "pets") && /pet|photo/.test(it.id)) s += 2;
    return s;
  }
  function results() {
    var ranked = D.map(function (it, i) { return { it: it, s: score(it), i: i }; }).sort(function (a, b) { return b.s - a.s || a.i - b.i; });
    return ranked.slice(0, 3).map(function (r) { return r.it; });
  }
  function render() {
    var r = results();
    rh.textContent = "3 gifts for " + (WHO[A.who] || "them") + (A.love ? ", who loves " + (LOVE[A.love] || "") : "");
    cards.innerHTML = r.map(function (it, i) {
      return '<a class="gf-c' + (i === 0 ? " gf-top1" : "") + '" href="' + it.url + '" data-id="' + esc(it.id) + '">' +
        (i === 0 ? '<span class="gf-badge">Best match</span>' : "") +
        '<div class="gf-ci"><img src="' + esc(it.img) + '" alt="" loading="lazy">' + (/sample/.test(it.img) ? '<em class="hp2-rep">Sample photo</em>' : "") + "</div>" +
        '<div class="gf-ct"><b>' + esc(it.name) + "</b><small>" + esc(it.line || "") + "</small>" +
        '<span class="gf-pr">' + (it.was ? "<s>" + rupee(it.was) + "</s>" : "") + rupee(it.price) + "</span>" +
        '<span class="gf-go">' + esc(it.cta) + " →</span></div></a>";
    }).join("");
    track("GiftFinderResults", { who: A.who, love: A.love, type: A.type, top: r[0] && r[0].id });
  }
  function show(n) {
    steps.forEach(function (s, i) { s.classList.toggle("on", i === n); });
    dots.forEach(function (d, i) { d.classList.toggle("on", i <= Math.min(n, 2)); d.classList.toggle("done", i < n); });
    back.hidden = n === 0;
    if (n === 3) render();
    var h = steps[n].querySelector(".gf-q"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function stepNow() { for (var i = 0; i < 3; i++) if (!A[KEYS[i]]) return i; return 3; }
  function fromHash() {
    var p = (location.hash || "").replace(/^#/, "").split("/"); A = {};
    KEYS.forEach(function (k, i) { if (p[i]) A[k] = p[i]; });
    steps.forEach(function (s) { [].slice.call(s.querySelectorAll(".gf-o")).forEach(function (b) { b.classList.toggle("sel", A[s.dataset.k] === b.dataset.v); }); });
    show(stepNow());
  }
  function toHash(push) { var h = "#" + KEYS.map(function (k) { return A[k] || ""; }).join("/").replace(/\/+$/, ""); if (push) history.pushState(null, "", h); else history.replaceState(null, "", h); }

  root.addEventListener("click", function (e) {
    var b = e.target.closest(".gf-o"); if (!b) return;
    var k = b.closest(".gf-step").dataset.k; A[k] = b.dataset.v;
    var i = KEYS.indexOf(k); for (var j = i + 1; j < 3; j++) delete A[KEYS[j]];
    b.classList.add("sel", "pop");
    [].slice.call(b.parentNode.children).forEach(function (o) { if (o !== b) o.classList.remove("sel"); });
    track("GiftFinderStep", { step: k, value: b.dataset.v });
    setTimeout(function () { b.classList.remove("pop"); toHash(true); show(stepNow()); }, 260);
  });
  back.addEventListener("click", function () { history.back(); });
  root.querySelector(".gf-again").addEventListener("click", function () { A = {}; toHash(true); show(0); });
  cards.addEventListener("click", function (e) { var c = e.target.closest(".gf-c"); if (c) track("GiftFinderPick", { id: c.dataset.id }); });
  window.addEventListener("popstate", fromHash);
  fromHash();
})();
