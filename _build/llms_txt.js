// llms.txt: a plain-text guide to the store for AI assistants and answer engines (llmstxt.org format).
// Rebuilt every build from the live pages, so names, prices and delivery info stay current.
const fs = require("fs"), path = require("path");
const ADMIN = require("./admin.js");
const SITE = path.join(__dirname, "..", "site"), BASE = "https://nevervoidstore.com";
const meta = f => { try { const s = fs.readFileSync(path.join(SITE, f), "utf8");
  const t = (s.match(/<title>([^<]*)/) || [])[1] || "", d = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const un = x => x.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s*\|\s*Nevervoid ?Store$/i, "").trim();
  return { t: un(t), d: un(d) }; } catch (e) { return null; } };
const line = (f, url) => { const m = meta(f); return m ? `- [${m.t}](${BASE}${url}): ${m.d}` : null; };
const prods = [];
for (const f of fs.readdirSync(path.join(SITE, "products")).filter(f => f.endsWith(".html")).sort()) {
  const s = fs.readFileSync(path.join(SITE, "products", f), "utf8"); let d = null;
  for (const m of s.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { const j = JSON.parse(m[1]); const p = [].concat(j).find(o => o && o["@type"] === "Product"); if (p) d = p; } catch (e) {} }
  if (d && !/noindex/.test(s)) prods.push({ name: d.name, url: `${BASE}/products/${f}`, price: d.offers && d.offers.price, desc: d.description.replace(/\.$/, ""), cas: /case/.test(d.sku), pers: /custom|pet-portrait/.test(f) });
}
const grp = (title, list) => `## ${title}\n\n` + list.map(p => `- [${p.name}](${p.url}): ₹${p.price}. ${p.desc}.`).join("\n");
const C = ADMIN.cities, sale = ADMIN.SALE;
const out = `# NevervoidStore

> NevervoidStore (nevervoidstore.com) sells personalised and ready-designed ceramic mugs and glass phone cases, made to order in India. Delivery to ${C.and}, usually in 4–9 days. Secure payment by Razorpay; free replacement or refund if an item arrives damaged, defective or wrong. A brand by Nevervoid Photography.

Key facts:
- Products: 11oz ceramic mugs (white, or with a coloured handle and inside) and glossy glass phone cases for iPhone models listed on each product page.
- Personalisation: names, family names (Ajji, Paati, Nani, Amma…), your own message, Christmas initials A–Z, and pet portraits made from a customer's photo, with a live preview before ordering.
- Delivery: ${C.and} only. Christmas orders should be placed by ${ADMIN.cutLong}.
- Prices are in Indian rupees and may change.${sale.on ? ` Current offer: ${sale.label}, ${sale.pct}% off until ${sale.ends}.` : ""}
- How to order: choose a product on the website and pay securely online. Questions: WhatsApp via the button on every page.
- Corporate and team gifting with logos is available for offices.

## Personalise your own

${[line("custom-mug/index.html", "/custom-mug/"), line("family-mug/index.html", "/family-mug/"), line("send-a-wish-custom-mug/index.html", "/send-a-wish-custom-mug/"), line("initials/index.html", "/initials/"), ...prods.filter(p => p.pers).map(p => `- [${p.name}](${p.url}): from ₹${p.price}. ${p.desc}.`)].filter(Boolean).join("\n")}

${grp("Mugs", prods.filter(p => !p.cas && !p.pers && !/Initial [A-Z] Mug/.test(p.name)))}

${grp("Phone cases", prods.filter(p => p.cas && !p.pers))}

## Gifting guides

${[line("corporate.html", "/corporate.html"), ...fs.readdirSync(path.join(SITE, "blog")).filter(f => f !== "index.html" && f.endsWith(".html")).sort().map(f => line("blog/" + f, "/blog/" + f))].filter(Boolean).join("\n")}

## Policies

${["shipping", "returns", "terms", "privacy", "contact", "about"].map(s => line(`policies/${s}.html`, `/policies/${s}.html`)).filter(Boolean).join("\n")}

## Optional

- [Sitemap](${BASE}/sitemap.xml): every page on the site.
- [Product feed](${BASE}/google-feed.xml): all products with prices and images.
`;
fs.writeFileSync(path.join(SITE, "llms.txt"), out);
console.log("llms.txt: " + prods.length + " products");
