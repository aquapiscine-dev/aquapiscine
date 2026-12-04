# AQUAPICINE NOU — Stare proiect + structură completă

Snapshot: ianuarie 2027. Proiect activ, branch `payload-admin` (necombinat cu `main` încă).

---

## 1. Stack și infrastructură

| Componentă | Alegere | Stare |
|---|---|---|
| Framework | Next.js 16.4.6 + React 19.3.1 + TS + Tailwind v4 | live |
| Storefront | `src/app/(site)/` — route group (mutat când a venit Payload) | live |
| Admin CMS | **Payload CMS 3.94** în `/admin` — aceeași aplicație Next.js | funcțional pe SQLite local |
| DB veche (storefront) | Supabase Postgres — 1398 produse / 79 categorii / 75 branduri | live, folosită de storefront |
| DB Payload | `payload.db` SQLite local (gitignored) — **toate datele importate** | local |
| DB viitoare Payload | `@payloadcms/db-postgres` → Supabase, tabele `cms_*` | TODO înainte de deploy |
| Storage imagini | `media/` local acum; **Supabase Storage sau Vercel Blob** pe Vercel (filesystem read-only) | TODO |
| Deploy | Vercel — `aquapiscine-ruddy.vercel.app` (producție, branch `main`) | live |
| Repo | github.com/aquapiscine-dev/aquapiscine (**public**) | push direct |
| Plată | Netopia (planificat) | TODO |

## 2. Reguli de aur ale proiectului

- **NICIODATĂ deploy fără confirmare** cu userul (cont Vercel, proiect, commit). Precedent incident `biomet-fit`.
- **URL-urile vechi identice** — SEO: produsele/categoriile se servesc la aceleași URL ca aquapiscine.ro, NU redirecturi (mai puțin acolo unde e logic: `/cart-2`→`/cos` etc.)
- Commit-uri curate, fără atribuiri.
- Node local: **22.23.5** (nvm) — Payload cere 22.23.5+.

## 3. Ce e făcut și verificat

### Storefront
- Catalog complet: homepage, `/magazin/` + `/magazin/page/N/`, `/categorie-produs/[...slug]`, `/produse`, `/produse/[slug]`
- **URL legacy identice**: `/magazin/{categorie}/{sub}/{slug}/` rezolvă `legacy_path` din DB (864 produse); `/brand/[slug]/`; tile-urile link-uiesc la `legacy_path`
- Canonical `/produse/{slug}` → `/magazin/...` pentru produsele vechi
- Pagini: `/cos`, `/checkout`, `/cont`, `/contact`, `/servicii`
- Redirecturi 301: `/cart-2/`→`/cos/`, `/contul-meu/`→`/cont/`, `/atribut-produs/brand/[slug]`→`/brand/[slug]`
- Componente extrase: `ProductDetail.tsx`, `CatalogBrowser.tsx`, `ProductTile.tsx`, `ProduseMenu.tsx`, `HeroCategoryNav.tsx`

### Mobil (verificat Chrome 390px)
- Zero overflow orizontal (`overflow-x: clip` pe body, `min-w-0` search)
- Meniu „Produse": tap → panou categorii, `›` → accordion subcategorii inline
- Hero sidebar: același comportament accordion pe mobil, flyout hover doar desktop
- Săgeți negre (`text-ink`), iconițe telefon în nav desktop

### Payload CMS (branch `payload-admin`, commit `f2be4bb`)
- Colecții: **Utilizatori** (auth), **Categorii**, **Branduri**, **Produse**, **Media**
- Admin complet în **română** (`i18n` cu `@payloadcms/translations/languages/ro`, `fallbackLanguage: 'ro'`)
- Import: **1398 produse + 79 categorii + 75 branduri** din Supabase, 0 erori (`scripts/import-to-payload.mjs`)
- Produs: relații brand/categorie, galerie (upload `image` SAU `url` fallback), `legacyPath`, câmpuri SEO, `previewURL` → `/magazin/...` sau `/produse/{slug}`
- Upload imagini funcțional (testat: webp → `media/` + thumbnail-uri, servit `/api/media/file/`)
- Credențiale admin: `admin@aquapiscine.ro` / `Admin2026!`
- **Storefront încă citește din Supabase** — Payload e „baza paralelă" de editare

## 4. Ce LIPSEȘTE (backlog ordonat)

1. **Comutare storefront pe Payload API** — refactor `src/lib/products.ts` (filtre categorie/subcategorie, sort, count) din SQL Supabase → Payload Local/REST API. După asta editările din admin apar pe site
2. **Postgres adapter** pentru Payload (`@payloadcms/db-postgres`, tabele `cms_*` în Supabase) + re-import
3. **Media → Supabase Storage** (sau Vercel Blob) — Vercel nu are disc persistent
4. **Merge `payload-admin` → `main`** + deploy (atenție: fără `/admin` public neprotejat e ok — are auth)
5. **Pagini statice lipsă**: `/despre-noi/`, `/livrare-si-returnare/`, `/termeni-si-conditii/`, `/politica-confidentialitate/`, `/oferte/` — colecție `pages` în Payload
6. **~6300 pagini doorway** (`/tratare-apa-{localitate}/` etc.) — decizie separată: regenerare vs abandon
7. **Coș persistent + cont client** (localStorage acum)
8. **Checkout + plată Netopia**
9. **Calculator/configurator** — vezi `CALCULATOARE.md` (5 pagini, specificație completă)
10. **i18n storefront** — română single-language deocamdată

## 5. Structura deciziilor luate

- **Payload CMS > Medusa**: rulează ÎN Next.js, un singur deploy Vercel, zero infrastructură; Medusa = serviciu separat + migrare completă — respins de user
- **URL identic vs redirect**: user a cerut URL identic pentru produse → se servește la `/magazin/...`, nu 301
- **Două DB temporar**: Supabase (citire storefront) + Payload SQLite (editare) — convergență prin import unic + comutare `products.ts`
- **Route groups**: `(site)` vs `(payload)` — obligatoriu pentru că Payload are propriul `<html>`; altfel hydration error
- **SQLite acum → Postgres la deploy**: Payload are push/migrații Drizzle; pe SQLite am reparat manual 2 coloane (nu se repetă pe Postgres)

## 6. Comenzi utile

```bash
# dev server (Node 22.23.5)
source ~/.nvm/nvm.sh && nvm use 22.23.5 && npm run dev

# admin
open http://localhost:3000/admin/   # admin@aquapiscine.ro / Admin2026!

# import/reset date Payload (din Supabase)
node scripts/import-to-payload.mjs

# build check
tsc --noEmit
```

## 7. Fișiere-cheie

- `payload.config.ts` — config Payload (admin, i18n ro, sqlite, sharp)
- `src/collections/` — auth.ts, categorii.ts, branduri.ts, produse.ts, media.ts, index.ts
- `src/app/(payload)/` — admin UI + API routes + layout separat
- `src/app/(site)/` — TOT storefront-ul (layout, page, magazine, categorii, cos, cont...)
- `src/lib/products.ts` — date layer storefront (SQL Supabase — de refactorat pe Payload)
- `src/lib/db.ts` — client Postgres Supabase
- `scripts/import-to-payload.mjs` — migrare Supabase → Payload
- `CALCULATOARE.md` — specificația celor 5 calculatoare Total Water
- `URL_INVENTORY.md` — inventarul URL-urilor vechi vs noi
- `SPEC.md` / `DESIGN.md` / `PRODUCT.md` — spec inițială + identitate vizuală
