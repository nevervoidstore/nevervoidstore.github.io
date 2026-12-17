// Website admin (nevervoidstore.com/admin/): everything the owner changes there is saved in cms/content.json
// (and uploaded pictures in cms/img/, already shrunk and watermarked in the browser). The build applies it on top of the code.
const fs = require("fs"), path = require("path");
const FILE = path.join(__dirname, "cms", "content.json");
let C = {};
try { C = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) {}
C.products = C.products || {};          // id -> { name, price, desc, long, cats, isNew, show, photos:[file], main:file }
C.newProducts = C.newProducts || [];    // [{ id, slug, type: mug|case|other, name, price, desc, long, cats, isNew, show, photos:[file] }]
C.posts = C.posts || {};                // slug -> { title, desc, excerpt, date, body, coverImg, deleted }
C.newPosts = C.newPosts || [];          // [{ slug, title, desc, excerpt, date, body, coverImg }]
C.pages = C.pages || [];                // [{ slug, title, desc, body, footer, show }]
C.edits = C.edits || [];                // [{ page, sel, find, html }] text changes made on the page itself
C.images = C.images || [];              // [{ page ("*" = every page), find, src }] picture swaps
C.settings = C.settings || {};          // sale_on, sale_percent, sale_name, sale_ends, christmas_cutoff, delivery_cities
const img = f => "/images/cms/" + f;
const src = f => path.join(__dirname, "cms", "img", f);
module.exports = { C, img, src, FILE };
