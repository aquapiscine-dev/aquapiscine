# Total Water — Calculatoare: specificație completă

Sursa: https://www.totalwater.ro/calculatoare + parcurgere interactivă a fiecărei pagini (25 Nov 2026–ian 2027, Chrome devtools).
Scop: replicare funcțională pe platforma Aquapiscine NoU (Next.js 16 + Payload CMS + Supabase Postgres).

Hub `/calculatoare`: 5 carduri, fiecare cu titlu + descriere + „Deschide calculatorul".

---

## 1. `/configurator-piscina` — Configurator Isoblock (cel mai important: lead capture)

Estimator de preț în **4 pași**, rezultat în LEI + EUR (~curs 5.1), final = formular „Primește oferta pe email".

### Pasul 1 — Structură și C.T.

| Câmp | Tip | Opțiuni / validări |
|---|---|---|
| Tipul piscinei | `<select>` | `clasica` Piscină clasică / `overflow` Piscină overflow / `culoar` Culoar de înot. **Overflow NU adaugă câmpuri** în pasul 1 — schimbă doar calculele de structură |
| Lungime / Lățime / Adâncime | number, metri | 3 inputuri, aceleași pentru toate tipurile |
| Acces în piscină | radio `name=access`, 3 opțiuni | Trepte romane / Scară verticală din inox / Fără trepte sau scară |
| Cameră tehnică | `<select>` | Nu doresc C.T. / C.T. subterană - construită / C.T. supraterană - prefabricată |

### Pasul 2 — Finisaje și filtrare

**Finisaj** — radio `name=fcat` (3 categorii) → select dependent `cfg-ftype`:

- **Liner PVC** → `cfg-ftype`: Liner PVC standard 1.5mm / premium 1.5mm / feeling 3D 1.8mm
- **Mozaic de sticlă** → `cfg-ftype`: Pe suport de hârtie / polybond / fibră de sticlă
  - Calcul: necesar mp cu **marjă 15% inclusă**; se vinde la multiplu 1/2/4 mp în funcție de model
  - Accesorii montaj: **24 ml perimetru** (plasă pereți, colțare trepte, îmbinări) — preț separat
  - Notă: mozaic/gresie cer **hidroizolație dedicată 139 lei/mp**, evidențiată separat
- **Gresie ceramică** → `cfg-ftype`: standard / premium

**Iluminat subacvatic** — select `cfg-light`: Fără iluminat / Proiector LED alb / Proiector LED RGB.
Dacă alb sau RGB → apare **slider `cfg-light-qty` număr proiectoare, min 1, max 5, default 2**.

**Bordură perimetrală** — radio `name=border`: Fără bordură / Include bordură perimetrală.

**Echipament pompare și filtrare (OBLIGATORIU)** — NU se alege, se calculează din volum:
- Volum total estimat de apă (m³)
- Debit recirculare = tot.vol / 4h → debit minim m³/h
- Propunere automată: kit filtrare (ex. AstralPool 14 mc/h — filtru Cantabric D600 + pompă Espa Nox + nisip) + kit țeavă/fitinguri + piese încastrat (skimmer, duze, sifon, conducte) + panou electric control — fiecare cu preț defalcat

### Pasul 3 — Echipamente opționale (checkbox-uri, grupe cu limită)

**ACOPERIRE PISCINĂ (OPȚIONAL)** — 4 checkbox-uri:
- Prelată de vară (izotermă) → sub-checkbox **„Adaugă derulator telescopic (+2.099 LEI)"**
- Prelată de iernare
- Acoperire din policarbonat (glisantă)
- Acoperire lamelară (rulou)
- Fiecare afișează estimare: mp × tarif/mp + **cost fix transport 2.500 LEI**
- Disclaimer: „PREȚURILE PENTRU SISTEMELE DE ACOPERIRE SUNT PUR ESTIMATIVE"

**ÎNCĂLZIRE APĂ (OPȚIONAL)** — max **2 opțiuni**:
- Pompă de căldură → recomandare calculată: putere minimă kW + interval (ex. 11–14 kW) + preț orientativ; calcul pentru apă 28°C / aer 15°C
- Schimbător de căldură → putere minimă kW + model recomandat (ex. titan 49kW) + sub-opțiune **„Adaugă panou automatizare HeatSmart + pompă Grundfos (+3.499 LEI)"**
- Încălzitor electric → recomandare din volum (ex. titan 8kW) + preț

**TRATARE APĂ (OPȚIONAL)** — max **2 opțiuni**:
- Sistem de electroliză (apă sărată) → capacitate minimă g/h + recomandare (ex. minim 20–22 g/h) + preț
- Dozator automat (clor, pH / floculant) → preț per dozator + **select `cfg-dozator`: 1 Dozator / 2 Dozatoare**
- Sterilizator UV → recomandare lampă UV-C (ex. 55W) + preț

### Pasul 4 — Sumar și totaluri

- Defalcare pe 3 secțiuni: (1) Structură bazin și C.T., (2) Finisaje + iluminat + filtrare, (3) Echipamente opționale — fiecare linie cu cantitate + preț LEI
- **Total estimativ** (bază + opționale) în LEI + conversie EUR
- Formular lead: **Nume și prenume, Telefon, E-mail**
- Checkbox: „Doresc consultanță / montaj și doresc să fiu contactat telefonic" (opțional)
- Checkbox GDPR obligatoriu
- Buton: „Trimite oferta pe email"

---

## 2. `/calculator-liner`

- Inputuri number: **L, l, h (înălțime medie)** în metri
- Radio Da/Nu: **„Piscina are scară interioară?"** → pierderi montaj 10% standard / **15% cu scară**
- Rezultat: suprafață mp necesară; **linerul se vinde la role de 41,25 mp** (nu la mp)
- **Vizualizator 3D embedded** — iframe extern `ext.archevio.com` (furnizor Cefil, stil Mediterranean): alegere model + culoare în iframe, randare piscină placată

## 3. `/calculator-pompa-de-caldura`

- Inputuri: **Volum apei m³**, **Temperatura dorită a apei °C**, **Temperatura medie a aerului °C**
- 4 radio Da/Nu (configurația piscinei): **Are prelată termică? / Piscină overflow? / Jocuri de apă? / Zonă umbrită?**
- Rezultat: **putere minimă recomandată kW** + interval (ex. „recomandăm aproximativ 11–14 kW")
- Notă: estimare pentru menținere temperatură; încălzire rapidă = model superior

## 4. `/calculator-electroliza`

- Inputuri: **Volum piscinei m³**, **Persoane pe zi**
- **Temperatura apei** — 4 opțiuni: 18–22 °C / 22–25 °C / 25–28 °C / Peste 28 °C
- **Tipul piscinei**: Piscină privată / Piscină publică
  - Publică: filtrare continuă + ciclu producție minim 5h; dimensionare pentru ziua defavorabilă (max înotători + temp max)
- Rezultat: **capacitate clorinator g/h**
- Parametri chimici asumați (afișați ca text): clor liber 2 ppm, pH 7.2–7.4, alcalinitate 80–125 ppm, acid izocianuric 20–50 ppm, duritate 200–400 ppm, sare 4.5–5.5 g/L

## 5. `/calculator-dezumidificare`

- **Tip de utilizare**: Rezidențial / Comercial / Jacuzzi
- Inputuri: Temperatura aerului °C, Umiditatea dorită %RH, Temperatura apei °C, Suprafața oglinzii apei m², Volumul încăperii m³
- **Program 24h**: Ore în folosire / Ore nefolosită → **ore acoperită = 24 − (folosire + nefolosită)** (calculat automat)
- Rezultate: **capacitate dezumidificare l/zi** (la 30°C/60%RH) + **debit aer m³/h**
- Regula debitului: 2–4× volumul încăperii pe oră
- Exemplu randat: încărcare piscină 11.9 l/zi (0.50 l/h) → debit recomandat 300–600 m³/h

---

## Note de implementare pentru platforma noastră

- Toate calculele sunt **client-side** (estimări instant); configuratorul e un wizard cu state + validare pe pas
- Structura noastră: pagini sub `src/app/(site)/calculatoare/` + componente client per calculator
- Formulas: extrase din observații (debit = vol/4h, pierderi liner 10/15%, hidroizolație 139 lei/mp, transport acoperire 2500 lei, marjă finisaj 15%, debit aer 2–4×/h). Tarifele exacte per produs le preluăm din catalogul nostru (Payload)
- Lead capture (pasul 4) = prioritate: formular → email + posibilă salvare în Payload (colecție Leads nouă)
- Vizualizatorul de liner e iframe terț — opțional, poate rămâne embed sau se renunță
