"""Fetch photos/videos attached to APPROVED reviews (Show = yes) and make web-sized copies.

Runs after sheet.js. A review's photo/video cell holds a Google Drive link (the Google Form's file-upload
question fills this in). The file must be shared "Anyone with the link" for the build to fetch it: the admin
does that when approving (Drive: right-click > Share > Anyone with the link).
Output goes to src/.reviewmedia/ (copied to /images/reviews/ by build.js); admin-data.json gets the file names.
Anything that fails is skipped, so a bad link never breaks the build. Unapproved media is never downloaded.
"""
import json, os, re, hashlib, subprocess, sys, tempfile, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "admin-data.json")
OUT = os.path.join(HERE, ".reviewmedia")
YES = re.compile(r"^(y|yes|true|1|show|✓|✔)$", re.I)

def drive_id(u):
    m = re.search(r"(?:id=|/d/)([A-Za-z0-9_-]{20,})", u or "")
    return m.group(1) if m else None

def fetch(u, dest, limit):
    i = drive_id(u)
    url = f"https://drive.google.com/uc?export=download&id={i}" if i else u
    if not url.startswith("https://"): raise ValueError("not a link")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
        n = 0
        while True:
            b = r.read(1 << 16)
            if not b: break
            n += len(b)
            if n > limit: raise ValueError("file too large")
            f.write(b)
    with open(dest, "rb") as f: head = f.read(64)
    if head.lstrip().startswith((b"<!DOCTYPE", b"<html")): raise ValueError("not shared publicly (got a sign-in page)")

def photo(u, name):
    from PIL import Image, ImageOps
    with tempfile.NamedTemporaryFile() as t:
        fetch(u, t.name, 25 << 20)
        im = ImageOps.exif_transpose(Image.open(t.name)).convert("RGB")
        im.thumbnail((900, 900), Image.LANCZOS)
        im.save(os.path.join(OUT, name + ".webp"), "WEBP", quality=80, method=6)   # re-encoding also drops location data
    return name + ".webp"

def video(u, name):
    with tempfile.NamedTemporaryFile() as t:
        fetch(u, t.name, 200 << 20)
        mp4, jpg = os.path.join(OUT, name + ".mp4"), os.path.join(OUT, name + ".jpg")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", t.name, "-t", "20", "-an", "-map_metadata", "-1", "-vf", "scale='min(720,iw)':-2",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1", "-i", mp4, "-frames:v", "1", "-q:v", "5", jpg], check=True)
    return name + ".mp4", name + ".jpg"

def main():
    try: data = json.load(open(DATA))
    except Exception: return
    os.makedirs(OUT, exist_ok=True)
    n = 0
    for r in data.get("reviews", []):
        for k in ("photo_local", "video_local", "poster_local"): r.pop(k, None)
        if not YES.match(str(r.get("show", "")).strip()): continue
        key = hashlib.sha1((str(r.get("name")) + str(r.get("review"))).encode()).hexdigest()[:12]
        if r.get("photo"):
            try: r["photo_local"] = photo(r["photo"].split(",")[0].strip(), "rv-" + key); n += 1
            except Exception as e: print(f"review media: photo for {r.get('name')!r} skipped ({e})")
        if r.get("video"):
            try: r["video_local"], r["poster_local"] = video(r["video"].split(",")[0].strip(), "rv-" + key + "-v"); n += 1
            except Exception as e: print(f"review media: video for {r.get('name')!r} skipped ({e})")
    json.dump(data, open(DATA, "w"), indent=1)
    print(f"review media: {n} file(s) ready")

if __name__ == "__main__":
    main()
