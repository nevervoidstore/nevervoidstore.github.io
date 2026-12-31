import json,re
B="https://nevervoidstore.com"
s=open('src/corporate-src.html').read()
title="Custom Name & Logo Mugs for Employees | Corporate Gifts & Welcome Kit Mugs, No Minimum | NevervoidStore"
desc="Custom mugs with your logo and each employee's name, for welcome kits, joining kits and team gifts in Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. No minimum order, preview before print, from ₹319 a mug for bigger teams."
faq=[("Can each employee get a different design?","Yes. With team pet mugs, every person gets their own pet and name. We collect the photos through a simple form, so you don't have to."),
("Can you ship to remote employees?","Yes, anywhere in Bengaluru, Chennai, Mumbai, Hyderabad and Kochi. Send us a list of addresses and we'll ship to each person directly. Shipping is quoted per address. Other cities are coming soon."),
("What if a mug arrives broken?","Send a photo within 48 hours of delivery and we'll replace that piece free."),
("Do you provide an invoice?","Yes, every order comes with a bill for your records. We’re a new business and not GST-registered yet, so our bills don’t include GST and can’t be used to claim input tax credit. Ask us if your finance team needs a GST invoice."),
("What is the minimum order for corporate gifts?","There is no minimum. You can order a single mug for one new joiner. For more than 20 mugs we offer team pricing: a discount or a few mugs free. Bulk prices go from ₹379 a mug for 25–49 pieces down to ₹319 for 100 or more."),
("Can you add our logo and each person's name?","Yes. Every mug can carry your company logo and the person's name, and you see a preview of each one before anything is printed.")]
import json as _j, subprocess as _sp
CITIES=_j.loads(_sp.run(["node","-e","console.log(JSON.stringify(require('./src/admin.js').cities.names))"],capture_output=True,text=True,cwd=__import__("os").path.dirname(__import__("os").path.abspath(__file__))+"/..").stdout)
ld=[{"@context":"https://schema.org","@type":"Service","name":"Corporate gifts and employee welcome mugs","serviceType":"Custom printed corporate gifts","areaServed":[{"@type":"City","name":c} for c in CITIES],
 "provider":{"@type":"Organization","name":"NevervoidStore","url":B+"/","founder":{"@type":"Person","name":"Antony Pratap"},"parentOrganization":{"@type":"Organization","name":"Nevervoid Photography"},"sameAs":["https://instagram.com/nevervoidstore"]},
 "offers":{"@type":"AggregateOffer","priceCurrency":"INR","lowPrice":"319","highPrice":"549","offerCount":"3"}},
 {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]},
 {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Shop","item":B+"/"},{"@type":"ListItem","position":2,"name":"Corporate gifting","item":B+"/corporate.html"}]}]
esc=lambda t:t.replace('&','&amp;').replace('"','&quot;')
headextra=f'''<link rel="stylesheet" href="assets/festive.css">
<script defer src="assets/festive.js"></script>
<script defer src="assets/chat.js"></script>
<link rel="canonical" href="{B}/corporate.html">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#1f4d36">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nevervoid Store">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{B}/corporate.html">
<meta property="og:image" content="{B}/images/og-corporate.jpg">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{B}/images/og-corporate.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231f4d36'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='Georgia' font-weight='700' font-size='18' fill='%23fbf6ec'%3EN%3C/text%3E%3C/svg%3E">
''' + "\n".join(f'<script type="application/ld+json">{json.dumps(j,ensure_ascii=False)}</script>' for j in ld)
reps=[
 ('<html lang="en">','<html lang="en-IN">'),
 (re.search(r'<title>.*?</title>',s).group(0), f'<title>{title}</title>'),
 (re.search(r'<meta name="description"[^>]*>',s).group(0), f'<meta name="description" content="{esc(desc)}">\n'+headextra),
 ('Corporate gifting · Christmas 2026','Corporate gifts · Welcome kits · Team mugs'),
 ('<details><summary>Do you provide an invoice?</summary><p>Yes, every order comes with a bill for your records. We’re a new business and not GST-registered yet, so our bills don’t include GST and can’t be used to claim input tax credit. Ask us if your finance team needs a GST invoice.</p></details>',
  '<details><summary>Do you provide an invoice?</summary><p>Yes, every order comes with a bill for your records. We’re a new business and not GST-registered yet, so our bills don’t include GST and can’t be used to claim input tax credit. Ask us if your finance team needs a GST invoice.</p></details>\n          <details><summary>What is the minimum order for corporate gifts?</summary><p>The minimum order is 25 pieces. Prices start at ₹379 per mug for 25–49 pieces and drop to ₹319 per mug for 100 or more.</p></details>'),
 ('<footer>\n  <span style=','<footer>\n  <p style="max-width:720px;margin:0 auto 14px">Nevervoid Store makes custom corporate gifts for teams in Bengaluru, Chennai, Mumbai, Hyderabad and Kochi: logo and name mugs for employees and clients, welcome mugs for new joiners, team mugs with each person\'s own pet and printed glass phone cases. No minimum order, and bulk pricing from ₹319 a piece.</p>\n  <span style='),
 ('<a class="hide-sm" href="index.html">Shop</a>','<a class="hide-sm" href="index.html">Shop</a>\n      <a class="hide-sm" href="blog/index.html">Blog</a>'),
 ('<a href="index.html">Shop individual gifts</a>','<a href="index.html">Shop individual gifts</a> · <a href="new-employee-welcome-mugs/">Welcome mugs for new joiners</a> · <a href="blog/welcome-kit-for-new-employees-india.html">Welcome kit guide</a><br><span style="display:inline-block;margin-top:10px"><a style="font-weight:400" href="policies/about.html">About us</a> · <a style="font-weight:400" href="policies/contact.html">Contact</a> · <a style="font-weight:400" href="policies/shipping.html">Shipping</a> · <a style="font-weight:400" href="policies/returns.html">Returns &amp; refunds</a> · <a style="font-weight:400" href="policies/privacy.html">Privacy</a> · <a style="font-weight:400" href="policies/terms.html">Terms</a></span>'),
]
for a,b in reps:
  assert a in s, a[:60]; s=s.replace(a,b,1)
import re as _re
s=_re.sub(r'(<p class="fine">Shipping is quoted per delivery address\.[^<]*</p>)', r'\1\n      <div class="cta-team" style="margin-top:18px;padding:16px;border:1px dashed #cdbfa6;border-radius:14px;background:#fffaf1;font-size:15px"><b>Name mugs for everyone?</b> Paste your team list and see a real preview of every person’s mug before you order. <a href="team/" style="font-weight:700">Make team mugs →</a></div>', s, count=1)
assert 'cta-team' in s
_wa=_re.search(r'whatsapp: "([0-9]*)"', open('src/policies.js').read()).group(1)
s=s.replace('whatsapp: "",            // e.g.', 'whatsapp: "%s",            // e.g.' % _wa)
# same trust strip as every other page (markup and styles taken from the built homepage)
_home=open('site/index.html').read()
_bar=_re.search(r'<div class="trustbar".*?</div></div>', _home, _re.S).group(0).replace('href="../','href="')
_css=_re.search(r'\.trustbar\{.*?@media \(max-width:640px\)\{[^}]*\}[^}]*\}[^}]*\}', open('site/assets/store.css').read(), _re.S)
s=s.replace('</header>', '</header>\n'+_bar, 1)
if _css and '.trustbar{' not in s: s=s.replace('</head>', '<style>'+_css.group(0)+'</style>\n</head>', 1)
s=s.replace(' · <a id="igFoot"', ' · <a style="font-weight:400" href="policies/contact.html#report">Report an issue</a> · <a id="igFoot"', 1)
open('site/corporate.html','w').write(s)
print("ok")
