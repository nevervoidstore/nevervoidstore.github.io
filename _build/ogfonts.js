// Brand fonts for the share images (Fraunces + DM Sans), embedded so every build renders them the same way,
// with or without access to Google Fonts.
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "ogfonts");
const face = (fam, file, w, st) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st || "normal"};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(D, file)).toString("base64")}) format('woff2')}`;
module.exports = `<style>${[face("Fraunces", "fraunces-latin-500-normal.woff2", 500), face("Fraunces", "fraunces-latin-700-normal.woff2", 700), face("Fraunces", "fraunces-latin-500-italic.woff2", 500, "italic"),
  face("DM Sans", "dm-sans-latin-400-normal.woff2", 400), face("DM Sans", "dm-sans-latin-500-normal.woff2", 500), face("DM Sans", "dm-sans-latin-700-normal.woff2", 700)].join("")}</style>`;
