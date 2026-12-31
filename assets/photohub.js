// NevervoidStore homepage "Start with your photo": the shopper picks a photo and sees it on a 3D mug (drag to spin)
// or a glass phone case, then carries on to the pet mug / case pages to finish it. The photo never leaves the browser:
// it is handed to the next page through sessionStorage in this tab only.
(function () {
  var root = document.getElementById("hub"); if (!root) return;
  var file = root.querySelector("#hub-file"), stage = root.querySelector(".hub-stage"), box = root.querySelector(".hub-3d"),
      flat = root.querySelector(".hub-flat"), cse = root.querySelector(".hub-case"), go = root.querySelector(".hub-go"),
      pick = root.querySelector(".hub-pick"), again = root.querySelector(".hub-again"), tabs = root.querySelectorAll(".hub-tab");
  var kind = "mug", photo = null, viewer = null, loadingViewer = null;
  var LINKS = { mug: "/products/custom-pet-portrait-mug.html", case: "/products/custom-pet-iphone-case.html" };
  function track(n, d) { try { if (window.nvTrack) window.nvTrack(n, d || {}); } catch (e) {} }

  // 3D only where it runs well (same test as the product pages)
  var can3d = false;
  try { var c0 = document.createElement("canvas"), gl = c0.getContext("webgl2"); can3d = !!gl; if (gl) { var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } } catch (e) {}
  var n = navigator, cn = n.connection || {};
  if ((n.hardwareConcurrency || 4) < 4 || (n.deviceMemory && n.deviceMemory < 4) || cn.saveData || /(^|-)(2g|3g)$/.test(cn.effectiveType || "")) can3d = false;
  if (!can3d) root.classList.add("no3d");

  function mount3d() {
    if (!can3d || viewer || loadingViewer) return loadingViewer;
    loadingViewer = import("/assets/mug3d.js").then(function (m) {
      viewer = m.mount(box, photo ? wrapFor(photo) : box.dataset.wrap, 0, null, { front: true, amp: 0.75, dist: 1.3 });
      return viewer;
    }).catch(function () { can3d = false; root.classList.add("no3d"); });
    return loadingViewer;
  }
  // build the mug print (8.5 x 3.8 in) with the photo in the middle panel, the side that faces away from the handle
  function wrapFor(im) {
    var W = 1700, H = 760, c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    var pw = Math.round(H * 0.94), ph = Math.round(H * 0.9), px = (W - pw) / 2, py = (H - ph) / 2;
    var r = Math.max(pw / im.width, ph / im.height), dw = im.width * r, dh = im.height * r;
    g.save(); g.beginPath(); if (g.roundRect) g.roundRect(px, py, pw, ph, 40); else g.rect(px, py, pw, ph); g.clip();
    g.imageSmoothingQuality = "high"; g.drawImage(im, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh); g.restore();
    return c;
  }
  function show() {
    root.classList.toggle("is-case", kind === "case"); root.classList.toggle("has-photo", !!photo);
    tabs.forEach(function (t) { var on = t.dataset.k === kind; t.classList.toggle("on", on); t.setAttribute("aria-pressed", on ? "true" : "false"); });
    go.textContent = photo ? (kind === "mug" ? "Finish your mug →" : "Finish your case →") : (kind === "mug" ? "See pet mug options →" : "See pet case options →");
    go.href = LINKS[kind];
    if (kind === "mug") { if (can3d) { mount3d(); if (viewer) viewer.wake(); } }
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { kind = t.dataset.k; show(); }); });
  pick.addEventListener("click", function () { file.click(); });
  if (again) again.addEventListener("click", function () { file.click(); });
  file.addEventListener("change", function () {
    var f = file.files && file.files[0]; if (!f) return;
    if (!/^image\//.test(f.type) && !/\.(heic|heif)$/i.test(f.name)) { alert("Please choose a photo (JPG or PNG)."); return; }
    root.classList.add("busy");
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      URL.revokeObjectURL(url);
      var k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); photo = c;
      var d = c.toDataURL("image/jpeg", 0.9);
      cse.style.backgroundImage = "url(" + d + ")"; flat.style.backgroundImage = "url(" + d + ")";
      try { sessionStorage.setItem("nv_hub_photo", d); } catch (e) { try { sessionStorage.setItem("nv_hub_photo", c.toDataURL("image/jpeg", 0.7)); } catch (e2) {} }
      if (viewer) { viewer.setImage(wrapFor(c)); } else if (kind === "mug") mount3d();
      root.classList.remove("busy"); show(); track("CustomizeProduct", { content_name: "home_photo_" + kind });
    };
    im.onerror = function () { URL.revokeObjectURL(url); root.classList.remove("busy"); alert("Sorry, that photo couldn't be opened. Please try a JPG or PNG."); };
    im.src = url; file.value = "";
  });
  go.addEventListener("click", function () { track("HubContinue", { kind: kind, photo: !!photo }); });
  // load the 3D mug only once the panel is close to the screen
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); show(); } }, { rootMargin: "200px" });
    io.observe(stage);
  } else show();
  document.addEventListener("contextmenu", function (ev) { if (ev.target.closest(".hub-stage")) ev.preventDefault(); });
})();
