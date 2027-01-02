// Share images (1200x630) for Send a Wish: a real-mug preview of a sample wish with the occasion's line pattern.
// Rendered with the site's own mug engine, so the picture matches what the page makes. Output: site/images/og-wish-<slug>.jpg
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..', 'site'), OCC = JSON.parse(fs.readFileSync(path.join(__dirname, 'wish', 'occasions.json'), 'utf8'));
const TYPES = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json','.svg':'image/svg+xml'};
const srv = http.createServer((q, r) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); r.end(d); } }); });
const fonts = require('./ogfonts.js');
const SAMPLE = {christmas:["Merry Christmas, Dearest Mom","Priya"], newyear:["Here's to a happy new year","Arjun"], birthday:["Happy birthday, Appa!","Meera"], anniversary:["Happy anniversary, my love","Rahul"],
  love:["You make every day brighter","Kiran"], mom:["Best Amma in the world","Ananya"], dad:["To the best dad ever","Rohan"], friend:["To my partner in crime","Divya"],
  thanks:["Thank you for everything","Sneha"], congrats:["So proud of you!","Vikram"], pets:["To the best dog mom ever","Bruno"]};
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const port = srv.address().port, b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1200, height: 630}});
  await p.goto(`http://127.0.0.1:${port}/send-a-wish-custom-mug/`); await p.waitForFunction(() => window.NVMug, null, {timeout: 20000}); await p.waitForTimeout(800);
  const jobs = [["", "christmas"], ...Object.entries(OCC).map(([k, x]) => [x.seo.slug, k])];
  for (const [slug, k] of jobs) {
    const s = SAMPLE[k] || [OCC[k].def, "Priya"];
    const imgs = await p.evaluate(async ([k, wish, by]) => { const M = window.NVMug, pr = M.newPrint(), d = {kind: "wish", occ: k, wish, by, art: "patternlabel", color: "white"};
      await M.render(pr, d); const out = []; for (const v of ["r", "l"]) { const c = document.createElement("canvas"); c.width = c.height = 620; await M.wrapMug(pr, v, c, "white"); out.push(c.toDataURL("image/png")); out.bg = out.bg || Array.from(c.getContext("2d").getImageData(4, 4, 1, 1).data.slice(0, 3)); } return out.concat([out.bg]); }, [k, s[0], s[1]]);
    const o = OCC[k], head = slug ? o.seo.h1.replace(/ wish mug$/i, "") : "Send a Wish";
    await p.setContent(`<body style="margin:0;width:1200px;height:630px;background:#fbf6ec;font-family:Jost,sans-serif;display:flex;align-items:center;overflow:hidden">${fonts}
      <div style="width:520px;padding-left:56px;flex:none;box-sizing:border-box">
        <div style="font-family:Marcellus,serif;font-weight:700;font-size:26px;color:#1a1c2e">NevervoidStore</div>
        <div style="margin-top:26px;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${o.ink}">${head}</div>
        <div style="font-family:Marcellus,serif;font-weight:700;font-size:52px;line-height:1.04;color:#1a1c2e;margin:10px 0 18px">Write your wish.<br><i style="font-family:Marcellus,serif;color:#d8613c;font-style:normal;font-weight:400;font-size:1.15em;color:#1e2347">We put it on a mug.</i></div>
        <div style="font-size:22px;color:#5d6862;line-height:1.4">Type it, add your name and see your mug live before you buy.</div>
        <div style="display:inline-block;margin-top:26px;background:#1e2347;color:#fff;font-weight:700;font-size:22px;padding:14px 26px;border-radius:12px">Try it now →</div>
      </div>
      <div style="width:600px;height:540px;margin:0 40px 0 40px;background:rgb(${imgs[2].join(",")});border-radius:28px;display:flex;align-items:center;justify-content:center;gap:0;flex:none;overflow:hidden">
        <img src="${imgs[0]}" style="width:310px;height:310px;display:block">
        <img src="${imgs[1]}" style="width:280px;height:280px;display:block;margin-top:40px">
      </div></body>`);
    await p.waitForTimeout(700);
    await p.screenshot({path: path.join(SITE, "images", `og-wish${slug ? "-" + slug : ""}.jpg`), type: "jpeg", quality: 86});
  }
  // the Send a Wish tile picture used across the site: a white mug with a sample wish (stays in step with the mug engine)
  { const url = await p.evaluate(async () => { const M = window.NVMug, pr = M.newPrint(); await M.render(pr, {kind: "wish", occ: "mom", wish: "Merry Christmas, Dearest Mom", by: "Priya", art: "patternlabel", color: "white"});
      const c = document.createElement("canvas"); c.width = c.height = 620; await M.wrapMug(pr, "r", c, "white"); return c.toDataURL("image/jpeg", 0.88); });
    fs.writeFileSync(path.join(SITE, "images", "send-a-wish.jpg"), Buffer.from(url.split(",")[1], "base64")); }
  // blog covers: two real mug previews, no text (1200x800)
  const COVERS = [["valentines-day-gifts-india-personal","love","Still my favourite person","Kiran"],["personalised-birthday-gifts-every-age","birthday","Happy birthday, Appa!","Meera"],
    ["anniversary-gift-ideas-by-year","anniversary","10 years, 0 regrets","Rahul"],["gifts-for-dog-and-cat-parents-india","pets","To the best dog mom ever","Bruno"],
    ["gifts-for-amma-appa-ajji-paati","mom","Best filter coffee in town","Arjun"],["housewarming-gifts-not-another-plant","thanks","Home sweet home","The Sharmas"],
    ["how-to-choose-wall-art-indian-home","friend","Our walls, our stories","Anu"],["thank-you-gifts-teachers-house-help-doctors","thanks","Thank you for everything, Ma'am","Aarav"],
    ["gifts-for-your-best-friend","friend","Partners in crime since 2012","Divya"],["gifts-for-her-from-him","love","You make ordinary days special","Rohan"],
    ["gifts-for-him-from-her","dad","Coffee first. Talk later.","Priya"],["gifts-for-teenagers-india","congrats","You've got this!","Amma"],["affordable-meaningful-gifts-under-500","friend","I thought of you","Sneha"],
    ["what-to-write-on-a-personalised-mug","mom","Still the best rasam in Chennai","Karthik"],["pet-photo-tips-custom-mug-case","pets","Head tilt champion","Coco"],["personalised-mug-or-phone-case","friend","One more chai and then we'll go","Ananya"],["welcome-kit-for-new-employees-india","congrats","Welcome to the team!","Everyone at work"],["what-to-write-on-a-new-joinee-mug","congrats","Fuel for your first sprint","Team Product"]];
  await p.setViewportSize({width: 1200, height: 800});
  for (const [slug, k, wish, by] of COVERS) {
    if (!OCC[k]) continue;
    const imgs = await p.evaluate(async ([k, wish, by]) => { const M = window.NVMug, pr = M.newPrint(), d = {kind: "wish", occ: k, wish, by, art: "patternlabel", color: "white"};
      await M.render(pr, d); const out = []; for (const v of ["r", "l"]) { const c = document.createElement("canvas"); c.width = c.height = 620; await M.wrapMug(pr, v, c, "white"); out.push(c.toDataURL("image/png")); } return out; }, [k, wish, by]);
    await p.setContent(`<body style="margin:0;width:1200px;height:800px;background:#f3ecdf;display:flex;align-items:center;justify-content:center;gap:0;overflow:hidden">
      <img src="${imgs[0]}" style="width:600px;height:600px;mix-blend-mode:multiply"><img src="${imgs[1]}" style="width:520px;height:520px;margin-top:60px;mix-blend-mode:multiply"></body>`);
    await p.waitForTimeout(300);
    await p.screenshot({path: path.join(SITE, "images", "cover-" + slug + ".jpg"), type: "jpeg", quality: 84});
  }
  await b.close(); srv.close(); console.log("og-wish: " + jobs.length + " share images");
})().catch(e => { console.error("og-wish failed:", e.message); srv.close(); process.exit(1); });
