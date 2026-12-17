// Applies changes made with "Edit site" in the website admin (cms/content.json) to the built pages:
// picture swaps (on one page or every page) and text changes. Runs after apply_admin.js.
const fs = require("fs"), path = require("path");
const { C, img } = require("./cms.js");
const OUT = path.join(__dirname, "..", "site");
const status = { skipped: [], applied: 0 };
const fileFor = pg => path.join(OUT, decodeURIComponent(pg).replace(/^\/+/, "").replace(/(^|\/)$/, "$1index.html"));
const htmlFiles = (function walk(d, acc) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) { if (f !== "admin") walk(p, acc); } else if (f.endsWith(".html")) acc.push(p); } return acc; })(OUT, []);
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// 1. picture swaps: src="old" (with or without ?v=...) -> the new picture
for (const sw of C.images) {
  if (!sw || !sw.find || !sw.src) continue;
  const files = sw.page === "*" ? htmlFiles : [fileFor(sw.page)].filter(f => fs.existsSync(f));
  const re = new RegExp(`((?:src|data-src)=")${reEsc(sw.find.replace(/\?.*$/, ""))}(?:\\?[^"]*)?"`, "g");
  let hit = 0;
  for (const f of files) { const s = fs.readFileSync(f, "utf8"), t = s.replace(re, (_, a) => { hit++; return a + img(sw.src) + '"'; }); if (t !== s) fs.writeFileSync(f, t); }
  if (hit) status.applied++; else status.skipped.push({ page: sw.page, what: "picture", find: sw.find });
}

// 2. text changes, page by page, in a browser with scripts off (so only the saved HTML is changed)
const byPage = {};
for (const e of C.edits) if (e && e.page && typeof e.find === "string" && typeof e.html === "string") (byPage[e.page] = byPage[e.page] || []).push(e);
(async () => {
  const pages = Object.keys(byPage).filter(pg => { const ok = fs.existsSync(fileFor(pg)); if (!ok) byPage[pg].forEach(e => status.skipped.push({ page: pg, what: "text", find: e.find.slice(0, 80) })); return ok; });
  if (pages.length) {
    const { chromium } = require("playwright");
    const b = await chromium.launch(), ctx = await b.newContext({ javaScriptEnabled: false }), p = await ctx.newPage();
    await p.route("**/*", r => r.abort());
    for (const pg of pages) {
      const f = fileFor(pg), src = fs.readFileSync(f, "utf8");
      await p.setContent(src, { waitUntil: "domcontentloaded" });
      const res = await p.evaluate(edits => {
        const norm = s => s.replace(/\s+/g, " ").trim(), out = [];
        for (const e of edits) {
          let el = null; try { el = document.querySelector(e.sel); } catch (x) {}
          if (!el || norm(el.innerHTML) !== norm(e.find)) {
            const tag = ((e.sel || "").split(">").pop().trim().match(/^[a-z0-9]+/i) || ["*"])[0];
            el = [...document.querySelectorAll(tag)].find(x => norm(x.innerHTML) === norm(e.find)) || null;
          }
          if (el) { el.innerHTML = e.html; out.push(true); } else out.push(false);
        }
        const dt = document.doctype ? "<!DOCTYPE " + document.doctype.name + ">\n" : "";
        return { html: dt + document.documentElement.outerHTML + "\n", ok: out };
      }, byPage[pg]);
      res.ok.forEach((ok, i) => { if (ok) status.applied++; else status.skipped.push({ page: pg, what: "text", find: byPage[pg][i].find.replace(/<[^>]+>/g, "").slice(0, 80) }); });
      if (res.ok.some(Boolean)) fs.writeFileSync(f, res.html);
    }
    await b.close();
  }
  fs.mkdirSync(path.join(OUT, "admin"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "admin", "status.json"), JSON.stringify(status));
  console.log(`site edits: ${status.applied} applied${status.skipped.length ? ", " + status.skipped.length + " no longer match (shown in the admin)" : ""}`);
})().catch(e => { console.error(e); process.exit(1); });
