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
      viewer = m.mount(box, photo ? wrapFor(photo) : mugSample ? wrapFor(mugSample) : box.dataset.wrap, 0, null, { front: true, amp: 0.75, dist: 1.3 });
      return viewer;
    }).catch(function () { can3d = false; root.classList.add("no3d"); });
    return loadingViewer;
  }
  // build the mug print (8.5 x 3.8 in) with the photo in the middle panel, the side that faces away from the handle
  function wrapFor(im) {
    var W = 1700, H = 760, c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    // the photo panel fits the side of the mug you see at once (about 42% of the wrap), so a landscape photo shows whole
    var ar = im.width / im.height, ph = Math.round(H * 0.9), pw = Math.round(ph * Math.max(1.04, Math.min(1.7, ar)));
    var land = ar > 1.04;
    if (land) { ph = Math.round(H * 0.86); pw = Math.round(Math.min(W * 0.62, ph * ar)); }   // landscape: one big photo across the front, plain white mug around it
    var px = (W - pw) / 2, py = (H - ph) / 2;
    var r = Math.max(pw / im.width, ph / im.height), dw = im.width * r, dh = im.height * r;
    g.save(); g.beginPath(); if (g.roundRect && !land) g.roundRect(px, py, pw, ph, 40); else g.rect(px, py, pw, ph); g.clip();
    g.imageSmoothingQuality = "high"; g.drawImage(im, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh); g.restore();
    return c;
  }
  // the photo on a real phone case: the same frame and mask photos the product pages use
  var FR = "iphone-16-pro", caseCv = null;
  function img(u) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = u; }); }
  function sampleTop(im) { try { var c = document.createElement("canvas"); c.width = 8; c.height = 2; var g = c.getContext("2d"); g.drawImage(im, 0, 0, im.width, im.height * 0.03, 0, 0, 8, 2); var d = g.getImageData(0, 0, 8, 2).data, r = 0, gg = 0, b = 0; for (var i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; } var n = d.length / 4; return "rgb(" + Math.round(r / n) + "," + Math.round(gg / n) + "," + Math.round(b / n) + ")"; } catch (e) { return "#f5d23a"; } }
  function drawCase(ph) {
    var v = "?v=8";
    Promise.all([fetch("/images/cases/frames/rects.json" + v).then(function (r) { return r.json(); }), img("/images/cases/frames/" + FR + "-frame.webp" + v), img("/images/cases/frames/" + FR + "-mask.png" + v)]).then(function (r) {
      var R = r[0][FR], fr = r[1], mk = r[2];
      if (!caseCv) { caseCv = document.createElement("canvas"); caseCv.className = "hub-casecv"; cse.appendChild(caseCv); }
      caseCv.width = 900; caseCv.height = 1200; var k = 900 / 1200, g = caseCv.getContext("2d");
      g.clearRect(0, 0, 900, 1200);
      var rx = R[0] * k, ry = R[1] * k, rw = (R[2] - R[0]) * k, rh = (R[3] - R[1]) * k, sc = Math.max(rw / ph.width, rh / ph.height), dw = ph.width * sc, dh = ph.height * sc;
      g.imageSmoothingQuality = "high";
      if (ph.width / ph.height > rw / rh * 1.08) {
        // wider than the case: blurred fill behind, the full-width photo on top, so nothing important is cut off
        g.save(); g.filter = "blur(28px)"; g.drawImage(ph, rx + (rw - dw) / 2 - 30, ry + (rh - dh) / 2 - 30, dw + 60, dh + 60); g.restore();
        var fw = rw, fh = ph.height * rw / ph.width, fx = rx, fy = ry + (rh - fh) / 2;
        if (ph === sample) {
          // the sample dog: trim only the plain yellow at the sides (ears stay whole), sit it on the bottom edge, extend the yellow above
          fw = rw / 0.8; fh = ph.height * fw / ph.width; fx = rx + rw / 2 - fw * 0.525; fy = ry + rh - fh;
          g.fillStyle = sampleTop(ph); g.fillRect(rx, ry, rw, rh);
        }
        g.drawImage(ph, fx, fy, fw, fh);
      } else g.drawImage(ph, rx + (rw - dw) / 2, ry + (rh - dh) / 2, dw, dh);
      g.globalCompositeOperation = "destination-in"; g.drawImage(mk, 0, 0, 900, 1200);
      g.globalCompositeOperation = "source-over"; g.drawImage(fr, 0, 0, 900, 1200);
      root.classList.add("case-ready");
    }).catch(function () {});
  }
  // before a photo is chosen: an edge-to-edge placeholder on the real case, so it reads as "your photo fills the case"
  function placeholder() {
    var c = document.createElement("canvas"); c.width = 720; c.height = 1500; var g = c.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 720, 1500); gr.addColorStop(0, "#efe4d2"); gr.addColorStop(.55, "#e3d3bb"); gr.addColorStop(1, "#cdb999"); g.fillStyle = gr; g.fillRect(0, 0, 720, 1500);
    g.fillStyle = "rgba(31,77,54,.85)"; g.textAlign = "center";
    g.font = "64px Prata, Georgia, serif"; g.fillText("Your photo", 360, 790);
    g.font = "600 34px 'Josefin Sans', sans-serif"; g.fillText("EDGE TO EDGE", 360, 860);
    g.strokeStyle = "rgba(31,77,54,.55)"; g.lineWidth = 6; g.strokeRect(300, 560, 120, 96); g.beginPath(); g.arc(360, 608, 26, 0, 6.283); g.stroke();
    return c;
  }
  function show() {
    root.classList.toggle("is-case", kind === "case"); root.classList.toggle("has-photo", !!photo);
    tabs.forEach(function (t) { var on = t.dataset.k === kind; t.classList.toggle("on", on); t.setAttribute("aria-pressed", on ? "true" : "false"); });
    go.textContent = photo ? (kind === "mug" ? "Finish your mug →" : "Finish your case →") : (kind === "mug" ? "See pet mug options →" : "See pet case options →");
    go.href = LINKS[kind];
    if (kind === "mug") { if (can3d) { mount3d(); if (viewer) viewer.wake(); } }
  }
  // sample photo (free stock image, labelled "Representation only") until the shopper picks their own
  var sample = null, mugSample = null;
  img("/images/sample-dog.jpg").then(function (i) { sample = i; if (!photo) drawCase(i); }).catch(function () {});
  img("/images/sample-puppy.jpg").then(function (i) { mugSample = i; if (!photo) { flat.style.backgroundImage = "url(/images/sample-puppy.jpg)"; if (viewer) viewer.setImage(wrapFor(i)); } }).catch(function () {});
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
      flat.style.backgroundImage = "url(" + d + ")"; drawCase(c);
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
