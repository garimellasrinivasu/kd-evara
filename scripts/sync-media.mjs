// Syncs the "EVARA PHOTOS AND VIDEOS" folder on the Desktop into the website gallery.
//
//   node scripts/sync-media.mjs            (or double-click sync-media.bat)
//
// - Each sub-folder becomes a gallery category (tab). Loose files go to "Clubhouse" or "Evara".
// - Photos are resized to web size; videos are compressed to 1080p if ffmpeg is installed.
// - Exact duplicates are skipped. Photos/videos you delete from the folder are removed from the site.
// - Writes src/data/gallery.generated.json, which the Gallery page reads.
//
// Set EVARA_MEDIA to use a different source folder.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = process.env.EVARA_MEDIA || path.join(os.homedir(), "Desktop", "EVARA PHOTOS AND VIDEOS");
const OUT = path.join(root, "public", "gallery");
const MANIFEST = path.join(root, "src", "data", "gallery.generated.json");

const IMG = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"]);
// iPhone HEIC photos are converted to JPG once (ask Claude); the converted file is then kept and shown.
const HEIC = new Set([".heic", ".heif"]);
const VID = new Set([".mp4", ".mov", ".m4v"]);

// Friendly names for known folders; any new folder is title-cased automatically.
const KNOWN = {
  "construction-update-november-2026": { label: "Construction Update", title: "Construction Update · November 2026", desc: "Aerial drone footage of Evara, captured in November 2026.", order: 1 },
  "villas-elevation-and-plan-east": { label: "East Villas", title: "East Villas", desc: "Elevations of the east-side villas (artist’s impressions).", order: 2 },
  "villas-elevation-and-plan-west": { label: "West Villas", title: "West Villas", desc: "Elevations of the west-side villas (artist’s impressions).", order: 3 },
  clubhouse: { label: "Clubhouse", title: "Clubhouse", desc: "The Evara clubhouse (artist’s impression).", order: 4 },
  "evara-bhoomi-pooja": { label: "Bhoomi Pooja", title: "Bhoomi Pooja", desc: "The Evara Bhoomi Pooja ceremony.", order: 6 },
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const titleCase = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const md5 = (file) => crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex");
const generic = /whatsapp|^img[_-]|^dsc|^dji_|^photo|^image|^screenshot|^\d+$/i;

if (!fs.existsSync(SRC)) {
  console.log(`Source folder not found:\n  ${SRC}\nNothing changed.`);
  process.exit(0);
}

let sharp = null;
try { sharp = (await import("sharp")).default; } catch { /* optional */ }
const ffmpegOk = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status === 0;
if (!sharp) console.log("Note: image resizer not found, photos are copied as they are.");
if (!ffmpegOk) console.log("Note: ffmpeg not installed, videos are copied without compressing. Large 4K clips will load slowly.");

function listFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(p));
    else out.push(p);
  }
  return out.sort();
}

// Collect source files per category
const groups = new Map(); // slug -> {name, files[]}
for (const e of fs.readdirSync(SRC, { withFileTypes: true })) {
  const p = path.join(SRC, e.name);
  if (e.isDirectory()) {
    const k = slug(e.name);
    groups.set(k, { name: e.name, files: listFiles(p) });
  } else {
    const k = /clubhouse/i.test(e.name) ? "clubhouse" : "evara";
    const g = groups.get(k) || { name: k === "clubhouse" ? "Clubhouse" : "Evara", files: [] };
    g.files.push(p);
    groups.set(k, g);
  }
}

const seen = new Set();
const keep = new Set();
const categories = [];
let added = 0;

for (const [k, g] of groups) {
  const meta = KNOWN[k] || { label: titleCase(g.name.replace(/\s*[-–]\s*/g, " – ")), title: titleCase(g.name.replace(/\s*[-–]\s*/g, " · ")), desc: "", order: 9 };
  const items = [];
  let vn = 0;
  const dir = path.join(OUT, k);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of g.files) {
    const ext = path.extname(f).toLowerCase();
    const isImg = IMG.has(ext), isVid = VID.has(ext);
    if (!isImg && !isVid) continue;
    const hash = md5(f);
    if (seen.has(hash)) continue; // exact duplicate
    seen.add(hash);
    const base = path.basename(f, path.extname(f));
    const name = `${generic.test(base) ? "item" : slug(base).slice(0, 36)}-${hash.slice(0, 6)}`;
    const caption = generic.test(base) ? meta.title : titleCase(base.replace(/[_-]+/g, " ").replace(/\.(jpe?g|png)\s*\(\d+\)/i, ""));
    const rel = `/gallery/${k}/${name}`;
    try {
      if (isImg) {
        const dest = path.join(dir, `${name}.jpg`);
        if (HEIC.has(ext) && !fs.existsSync(dest)) throw new Error("iPhone HEIC photo not converted yet - ask Claude to convert it");
        if (!fs.existsSync(dest)) {
          if (sharp) await sharp(f).rotate().resize({ width: 1920, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
          else fs.copyFileSync(f, dest);
          added++; console.log("  + photo", path.basename(f));
        }
        keep.add(dest);
        items.push({ type: "image", src: `${rel}.jpg`, alt: `${meta.title}`, caption });
      } else {
        const dest = path.join(dir, `${name}.mp4`);
        const poster = path.join(dir, `${name}.jpg`);
        if (!fs.existsSync(dest)) {
          if (ffmpegOk) {
            const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", f, "-vf", "scale='min(1920,iw)':-2:flags=lanczos,fps=30,format=yuv420p", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-maxrate", "3M", "-bufsize", "6M", "-movflags", "+faststart", dest], { stdio: "inherit" });
            if (r.status !== 0) throw new Error("ffmpeg failed");
          } else fs.copyFileSync(f, dest);
          added++; console.log("  + video", path.basename(f));
        }
        if (ffmpegOk && !fs.existsSync(poster)) {
          spawnSync("ffmpeg", ["-v", "error", "-y", "-ss", "2", "-i", dest, "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "4", poster], { stdio: "ignore" });
        }
        keep.add(dest);
        const hasPoster = fs.existsSync(poster);
        if (hasPoster) keep.add(poster);
        items.push({ type: "video", src: `${rel}.mp4`, ...(hasPoster ? { poster: `${rel}.jpg` } : {}), alt: `${meta.title} video`, caption: `Aerial view ${++vn}` });
      }
    } catch (err) {
      console.log("  ! skipped", path.basename(f), "-", err.message);
    }
  }
  if (items.length) categories.push({ slug: k, label: meta.label, title: meta.title, desc: meta.desc, order: meta.order, items });
}

// Hand-made extras (e.g. the photo reel) listed in src/data/gallery.extra.json are placed first in their category
try {
  const extraFile = path.join(root, "src", "data", "gallery.extra.json");
  if (fs.existsSync(extraFile)) {
    const extra = JSON.parse(fs.readFileSync(extraFile, "utf8"));
    for (const [k, list] of Object.entries(extra)) {
      const c = categories.find((x) => x.slug === k);
      if (c) c.items.unshift(...list);
    }
  }
} catch (e) { console.log("  ! could not read gallery.extra.json -", e.message); }

categories.sort((a, b) => a.order - b.order || a.label.localeCompare(b.label));

// Write manifest
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify({ categories: categories.map(({ order, ...c }) => c) }, null, 2) + "\n");

// Remove site copies of files that were deleted from the Desktop folder
let removed = 0;
if (keep.size) {
  for (const f of listFiles(OUT)) {
    if (!keep.has(f)) { fs.rmSync(f, { force: true }); removed++; }
  }
  for (const d of fs.readdirSync(OUT)) {
    const p = path.join(OUT, d);
    if (fs.statSync(p).isDirectory() && fs.readdirSync(p).length === 0) fs.rmdirSync(p);
  }
}

const total = categories.reduce((n, c) => n + c.items.length, 0);
console.log(`Gallery synced: ${total} items in ${categories.length} categories (${added} new, ${removed} removed).`);
