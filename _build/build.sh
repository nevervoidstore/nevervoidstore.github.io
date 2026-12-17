#!/bin/sh
# Full site build. Always run this, never the steps on their own: build.js clears site/, so images must be regenerated after it.
set -e
cd "$(dirname "$0")"
node src/sheet.js
python3 src/review_media.py || echo "review media skipped"
NV_DUMP=src/.products.json node src/build.js
python3 src/corp.py
node src/prices.js
node src/apply_admin.js
node src/cms_apply.js
node src/images.js
node src/og_wish.js
node src/google_feed.js
node src/llms_txt.js
(cd site && python3 ../src/catalog_feed.py)
node src/version_assets.js > /dev/null
node src/check_watermarks.js
test -f site/images/og-home.jpg
n=$(ls site/images/share | wc -l); p=$(grep -L "http-equiv=\"refresh\"" site/products/*.html | wc -l)
[ "$n" -eq "$p" ] || { echo "share images: $n, product pages: $p"; exit 1; }
echo "build ok: $p products, $n share images"
