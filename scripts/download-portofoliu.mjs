// Descarca lent (rate-limit) imaginile lipsa din portofoliu si regenereaza src/lib/portofoliu.ts
// Rulare: node scripts/download-portofoliu.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = join(root, "public/uploads/portofoliu");
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const PAUZA_MS = 4000;

// lista proiecte + URL-uri originale (din aquapiscine.ro/portofoliu)
const PROIECTE = JSON.parse(readFileSync(join(root, "scripts/proiecte-sursa.json"), "utf8"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const isImage = (f) => existsSync(f) && statSync(f).size > 5000 && readFileSync(f).subarray(0, 15).toString("latin1").charCodeAt(0) !== 60;

async function descarca(url, dst) {
  if (existsSync(dst) && isImage(dst)) return "skip";
  try {
    execFileSync("curl", ["-sfL", "--max-time", "60", "-A", UA, "-e", "https://www.aquapiscine.ro/portofoliu/", "-o", dst, url]);
  } catch {
    return "fail";
  }
  if (!isImage(dst)) { try { execFileSync("rm", [dst]); } catch {} return "junk"; }
  return "ok";
}

// 1) download lipsuri
let ok = 0, fail = 0;
for (const [slug, p] of Object.entries(PROIECTE)) {
  const dir = join(BASE, slug);
  mkdirSync(dir, { recursive: true });
  for (let i = 0; i < p.imagini.length; i++) {
    const u = p.imagini[i];
    const ext = u.match(/\.(jpe?g|png|webp)/)[1];
    const dst = join(dir, `${String(i + 1).padStart(2, "0")}.${ext}`);
    const r = await descarca(u, dst);
    if (r === "ok") { ok++; console.log(`ok ${slug}/${i + 1}`); await sleep(PAUZA_MS); }
    else if (r === "junk") { fail++; console.log(`JUNK ${slug}/${i + 1} (bot-check)`); await sleep(PAUZA_MS); }
    else if (r === "fail") { fail++; console.log(`FAIL ${slug}/${i + 1}`); await sleep(PAUZA_MS); }
  }
}
console.log(`\nDescarcate: ${ok} | esuate/junk: ${fail}`);

// 2) convert jpg/png -> webp (via python3+PIL daca exista)
try {
  execFileSync("python3", ["-c", `
import os
from PIL import Image
for root,_,files in os.walk(${JSON.stringify(BASE)}):
    for n in files:
        if n.lower().endswith((".jpg",".jpeg",".png")):
            f=os.path.join(root,n); im=Image.open(f).convert("RGB")
            if max(im.size)>1600:
                r=1600/max(im.size); im=im.resize((int(im.width*r),int(im.height*r)))
            im.save(os.path.splitext(f)[0]+".webp",quality=82); os.remove(f)
`]);
} catch (e) { console.log("conversie webp sarita:", e.message.slice(0, 100)); }

// 3) regenereaza src/lib/portofoliu.ts
const meta = {};
for (const [slug, p] of Object.entries(PROIECTE)) meta[slug] = p;
const lines = ["// generat din aquapiscine.ro/portofoliu — refăcut pentru noul site",
  "export type Proiect = {",
  "  slug: string; titlu: string; locatie: string;",
  "  badge: \"piscine\" | \"saune\"; cover: string; imagini: string[];",
  "};", "", "export const PROIECTE: Proiect[] = ["];
for (const [slug, p] of Object.entries(meta)) {
  const dir = join(BASE, slug);
  const imgs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".webp")).sort((a, b) => parseInt(a) - parseInt(b)) : [];
  const paths = imgs.map((f) => `/uploads/portofoliu/${slug}/${f}`);
  lines.push("  {",
    `    slug: "${slug}",`,
    `    titlu: ${JSON.stringify(p.titlu)},`,
    `    locatie: ${JSON.stringify(p.locatie)},`,
    `    badge: "${/saun/i.test(p.badge) ? "saune" : "piscine"}",`,
    `    cover: "${paths[0] ?? ""}",`,
    "    imagini: [", ...paths.map((pp) => `      "${pp}",`), "    ],",
    "  },");
}
lines.push("];");
writeFileSync(join(root, "src/lib/portofoliu.ts"), lines.join("\n") + "\n");
console.log("regenerat src/lib/portofoliu.ts");
