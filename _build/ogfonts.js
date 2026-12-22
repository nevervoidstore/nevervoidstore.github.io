// Brand fonts for the share images (Prata, Parisienne, Josefin Sans), embedded so every build renders them the same way,
// with or without access to Google Fonts. Prata has one weight, so fake bold is switched off.
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "ogfonts");
const face = (fam, file, w, st) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st || "normal"};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(D, file)).toString("base64")}) format('woff2')}`;
module.exports = `<style>*{font-synthesis:style}${[face("Prata", "prata-latin-400-normal.woff2", 400), face("Parisienne", "parisienne-latin-400-normal.woff2", 400),
  face("Josefin Sans", "josefin-sans-latin-400-normal.woff2", 400), face("Josefin Sans", "josefin-sans-latin-600-normal.woff2", 600), face("Josefin Sans", "josefin-sans-latin-700-normal.woff2", 700)].join("")}</style>`;
