import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(206,
'Bordură de piscină Pierra — profilat special pentru marginea bazinului, antiderapantă, rezistentă la apă și agenți de piscină. Montaj cu adeziv flexibil.',
`<p><strong>Bordura de piscină Pierra</strong> este elementul de finisare al marginii bazinului — piesa care face tranziția dintre bazin și plajă, protejează muchia placării și oferă zona de apucare la ieșirea din apă. Este primul detaliu pe care îl vezi și îl atingi la fiecare baie.</p>
<p>O bordură de piscină bună nu e doar estetică: trebuie să reziste la apă tratată, UV, îngheț și trafic descălț, să nu alunece și să preia colțul dintre peretele și fundul bazinului sau muchia de preaplin, după sistemul constructiv al piscinei.</p>
<h3>De ce bordură dedicată de piscină</h3>
<ul>
<li><strong>Profil de piscină</strong> — forma rotunjită/dreaptă este gândită pentru muchia bazinului: protejează colțul și dirijează apa de preaplin corect.</li>
<li><strong>Suprafață antiderapantă</strong> — zona marginală e mereu udă și mereu călcată descălț.</li>
<li><strong>Rezistență la agenți de piscină</strong> — suportă clorul, algicidele și variațiile de pH ale apei.</li>
<li><strong>Rezistență la îngheț</strong> — pentru piscine exterioare rămase montate peste iarnă.</li>
<li><strong>Finisaj uniform</strong> — conturează estetic bazinul și îl leagă de <a href="/categorie-produs/dale-si-borduri/">plaja și dalele</a> din jur.</li>
</ul>
<h3>Montaj</h3>
<p>Se lipește cu <a href="/produse/?category=adezivi">adeziv flexibil de piscină</a> (clasă C2 — AK-20, AK-MEGARAPID sau Keraflex), peste structura betonă finisată și hidroizolată. Rosturile dintre piese se execută cu <a href="/categorie-produs/chit-de-rosturi/">chit flexibil</a>, iar rostul perimetral de dilatație cu <a href="/categorie-produs/hidroizolatii/">mastic poliuretanic</a>.</p>
<h3>Recomandări</h3>
<p>La proiectare ia în calcul: lățimea și grosimea trebuie să se potrivească muchiei bazinului; pentru sistem cu preaplin, bordura lucrează împreună cu grătarul de preaplin. Pentru plajă, combin-o cu dalele antiderapante din aceeași categorie.</p>
<p>Notă: Pierra nu publică fișă tehnică online — pentru dimensiuni exacte și disponibilitatea culorilor, întreabă-ne prin <a href="/contact">formularul de contact</a>.</p>`);

h(1030,
'Dală de pavaj Traverstone Smoke 60x30x3 cm — Star Stone România, textură travertin vein-cut, antiderapantă, rezistentă la îngheț, trafic auto.',
`<p><strong>Dala de pavaj Traverstone Smoke 60×30×3 cm</strong> este produsă de Star Stone România și reproduce fidel textura <strong>travertinului tăiat pe fuga firului (vein-cut)</strong> — cu detalii greu de obținut prin alte materiale, dar cu rezistența unui vibropresat de beton de înaltă clasă.</p>
<p>Nuanța <strong>Smoke</strong> (gri fumuriu) e din ce în ce mai aleasă pentru plajile de piscină moderne: contrastează elegant cu apa, nu se murdărește vizibil ca bej-urile deschise și rămâne răcoroasă sub picior vara.</p>
<h3>De ce să alegi Traverstone</h3>
<ul>
<li><strong>Antiderapantă certificată</strong> — suprafață sigură pentru zona umedă a plajei de piscină.</li>
<li><strong>Rezistentă la îngheț și intemperii</strong> — compoziție tehnică avansată, pentru exterior permanent.</li>
<li><strong>Rezistă la trafic auto</strong> — grosimea de 3 cm și rezistența la uzură permit parcări, alei și accese auto.</li>
<li><strong>Stabilitate dimensională</strong> — montaj precis în scheme modulare: cărămidă, spic, orizontal, vertical.</li>
<li><strong>Curățare ușoară</strong> — suprafață compactă, se spală cu jet de apă.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Plaja și căile de acces ale piscinei, terase, alei pietonale și auto, spații comerciale exterioare. Se combină natural cu <a href="/categorie-produs/dale-si-borduri/">bordurile Traverstone</a> dedicate (bordură de pavaj, trepte și contratrepte, plintă) pentru o terasă unitară. Montaj pe pat de nisip/balast compactat sau pe <a href="/produse/?category=adezivi">adeziv</a> pentru poziții fixe.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Dimensiune: <strong>60 × 30 × 3 cm</strong> · Greutate: 65 kg/m²</li>
<li>Textură: travertin vein-cut · Culoare: Smoke (disponibile și White, Beige, Silver)</li>
<li>Proprietăți: antiderapant, rezistent la îngheț, trafic auto, interior/exterior</li>
<li>Paletizare: 16,20 m²/palet</li>
<li>Garanție producător: 2 ani</li>
</ul>
<p>Pentru rosturi de dilatație folosește <a href="/categorie-produs/hidroizolatii/">mastici flexibili</a>; finisarea marginilor — cu borduri Traverstone pereche. ${L('Pagina oficială Star Stone Traverstone →','https://www.starstone.ro/produse/dale-de-pavaj/traverstone')}</p>`);

h(1088,
'Gresie ceramică pentru plaja piscinei Beige Stone BS-1569 — antiderapantă, rezistentă la apă și îngheț, pentru zona umedă din jurul bazinului.',
`<p><strong>Gresia ceramică Beige Stone BS-1569</strong> este placa de finisare pentru <strong>plaja piscinei</strong> — zona de circulație descălț din jurul bazinului, unde cerințele sunt specifice: antiderapant obligatoriu, rezistentă la apă, clor, îngheț și soare, și confortabilă sub picior.</p>
<p>Nuanța <strong>Beige Stone</strong> — bej pietros — e alegerea clasică pentru piscine: reflectă lumina naturală, arată curată chiar și cu picături de apă și se combină cu aproape orice culoare de bazin sau de <a href="/categorie-produs/mozaic/">mozaic</a>.</p>
<h3>De ce gresie dedicată de plajă</h3>
<ul>
<li><strong>Suprafață antiderapantă</strong> — esențială pe traseul umed bazin → vestiar; o gresie de interior devine patinoar la primul strop.</li>
<li><strong>Rezistentă la agenți de piscină</strong> — suportă clorul și substanțele de tratare fără degradare de suprafață.</li>
<li><strong>Rezistență la îngheț</strong> — pentru plaje exterioare care rămân montate iarna.</li>
<li><strong>Aspect de piatră</strong> — finisaj natural, potrivit lângă <a href="/categorie-produs/dale-si-borduri/">dalele și bordurile</a> din piatră sau vibropresat.</li>
<li><strong>Entreținere simplă</strong> — se spală cu apă și detergent slab; nu cere tratamente speciale.</li>
</ul>
<h3>Montaj</h3>
<p>Pe plajele exterioare se montează cu <a href="/produse/?category=adezivi">adeziv flexibil exterior C2</a> pe șapă drenată cu pante, sau în sistem flotant pe suporturi reglabile pentru terase tehnice. Rosturile: <a href="/categorie-produs/chit-de-rosturi/">chit flexibil hidrofug</a>; marginea către bazin se finisează cu bordură dedicată.</p>
<h3>Recomandare de proiectare</h3>
<p>Calculează plaja cu lățime minimă 1,2–1,5 m în jurul bazinului și prevede panta de 1–2% spre exterior — apa nu trebuie să se întoarcă spre bazin. Pentru dimensiuni și stocul actual, întreabă-ne prin <a href="/contact">contact</a>.</p>`);

h(7,
'Hidroizolație bicomponentă ISOMAT AQUAMAT-ELASTIC — mortar cimentos extra-flexibil pentru piscine, rezervoare și suprafețe cu fisuri. 35 kg A+B.',
`<p><strong>ISOMAT AQUAMAT-ELASTIC</strong> este hidroizolația cimentică bicomponentă, extra-flexibilă, a ISOMAT — soluția clasică pentru <strong>bazinul piscinei</strong>: un mortar armat cu rășini care formează o membrană continuă, impermeabilă, aplicată sub placare.</p>
<p>Față de versiunea standard AQUAMAT, ELASTIC e îmbunătățit pentru suporturile care <strong>prezintă sau se așteaptă să prezinte fisuri capilare</strong> — dilatări, contracții, vibrații: exact condiția structurii de beton a unei piscine umplute/golite sezonier.</p>
<h3>De ce să alegi AQUAMAT-ELASTIC</h3>
<ul>
<li><strong>Recomandată oficial pentru piscine</strong> — bazin, rezervoare de apă, tuneluri, acoperișuri-terasă.</li>
<li><strong>Extra-flexibilă</strong> — pune o „punte" peste microfisurile existente și viitoare, fără să crape cu ele.</li>
<li><strong>Sub placare</strong> — concepută să primească direct <a href="/produse/?category=adezivi">adezivul de plăci</a> și <a href="/categorie-produs/mozaic/">mozaicul</a>: sistem complet certificat.</li>
<li><strong>Bicomponentă (A+B)</strong> — praf cimentic + latex lichid: aderență superioară și elasticitate reală.</li>
<li><strong>Aplicare simplă</strong> — cu pensula, trafaletul sau peria, în 2 straturi încrucișate.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Standardul pentru hidroizolarea bazinului din beton/BCA/tencuială înainte de placare: pereți, fund, trepte, canale. Se aplică pe suport stabil, umezit, în două straturi, cu armare de bandă/plasă la colțuri și treceri — unde se combină cu <a href="/categorie-produs/hidroizolatii/">masticii și benzile de etanșare</a> (Mapeband, FLEX PU).</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mortar hidroizolant cimentos, <strong>bicomponent, extra-flexibil</strong></li>
<li>Consum: <strong>2,0–4,0 kg/m²</strong> (în 2 straturi)</li>
<li>Culori: gri / alb</li>
<li>Conform: EN 1504-2 · DoP disponibil</li>
<li>Ambalaj: 35 kg (A+B) — există și set de 7 kg</li>
</ul>
<p>Schema completă: AQUAMAT-ELASTIC → adeziv flexibil → <a href="/categorie-produs/mozaic/">mozaic</a> → <a href="/categorie-produs/chit-de-rosturi/">chit epoxidic</a>. ${L('Fișa oficială ISOMAT AQUAMAT-ELASTIC →','https://www.isomat.ro/product/aquamat-elastic-2-ro/')}</p>`);

h(256,
'Mastic poliuretanic ISOMAT FLEX PU-50 S — lipire și etanșare, rosturi 5–30 mm, aderență pe beton, metal, lemn, ceramică. Cartuș 310 ml.',
`<p><strong>ISOMAT FLEX PU-50 S</strong> este masticul poliuretanic universal de lipire și etanșare din gama ISOMAT — elasticitate ridicată și aderență perfectă pe practic orice material de construcție: beton, zidărie, piatră naturală, metal, aluminiu, lemn, plăci ceramice.</p>
<p>În jurul piscinei e masticul „de toate": etanșează rosturile de dilatație, lipește elemente care lucrează (grătare, profile, borduri) și sigilează treceri — acolo unde un chit rigid s-ar fisa la prima mișcare a structurii.</p>
<h3>De ce să alegi FLEX PU-50 S</h3>
<ul>
<li><strong>Rosturi 5–30 mm</strong> — intervalul larg acoperă și rosturi de dilatație, și etanșări de elemente.</li>
<li><strong>Dublă funcție: lipire + etanșare</strong> — elasticitate poliuretanică cu forță de adeziune ridicată.</li>
<li><strong>Aderență pe toate materialele</strong> — combinații beton–metal–lemn–ceramică fără primer pe majoritatea suporturilor.</li>
<li><strong>Interior și exterior</strong> — rezistă la intemperii și UV.</li>
<li><strong>Cartuș 310 ml</strong> — aplicare rapidă cu pistolul standard.</li>
</ul>
<h3>Unde se folosește în piscină</h3>
<p>Rostul perimetral dintre <a href="/categorie-produs/dale-si-borduri/">bordură</a> și placare, etanșarea grătarelor de preaplin, lipirea elementelor din <a href="/categorie-produs/liner-si-accesorii/">PVC/accesorii</a> pe structuri mixte, sigilări de profile și îmbinări care lucrează. Pentru imersiune permanentă în apă folosește DOMOSIL-POOL; pentru rosturi de beton masive — FLEX PU-2K.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mastic poliuretanic monocomponent, cu solvenți</li>
<li>Rosturi: <strong>5–30 mm</strong> lățime</li>
<li>Consum: 310 ml ≈ 3 m de rost 10×10 mm (12 m la 5×5 mm)</li>
<li>Culori: gri / alb</li>
<li>Ambalaj: 310 ml (disponibil și 600 ml)</li>
</ul>
<p>Sistemul complet de etanșare a bazinului: <a href="/categorie-produs/hidroizolatii/">bandă + hidroizolație + mastic</a>. ${L('Fișa oficială ISOMAT FLEX PU-50 S →','https://www.isomat.ro/product/flex-pu-50-s-2-ro/')}</p>`);

h(257,
'Silicon pentru imersiune permanentă ISOMAT DOMOSIL-POOL — pentru piscine și acvarii, rosturi 3–40 mm, transparent, 280 ml.',
`<p><strong>ISOMAT DOMOSIL-POOL</strong> este siliconul conceput special pentru <strong>imersiune permanentă în apă</strong> — singurul tip de sigilant pe care îl poți folosi cu încredere în interiorul bazinului: piscine, acvarii, bazine, zone umede permanente.</p>
<p>Siliconii sanitari obișnuiți nu sunt făcuți pentru presiune continuă de apă și agenți de tratare — se deslipesc sau se deteriorează în câteva sezoane. DOMOSIL-POOL e formulat exact pentru acest regim și aderă perfect pe porțelan, sticlă, aluminiu și plăci ceramice.</p>
<h3>De ce să alegi DOMOSIL-POOL</h3>
<ul>
<li><strong>Imersiune permanentă</strong> — creat pentru piscine și acvarii, nu doar „zone umede ocazionale".</li>
<li><strong>Rosturi 3–40 mm</strong> — de la fugă subțire la goluri late, cu același produs.</li>
<li><strong>Aderență pe materialele piscinei</strong> — <a href="/categorie-produs/mozaic/">mozaic</a>, gresie porțelanată, sticlă, aluminiu.</li>
<li><strong>Transparent</strong> — discret, nu rupe linia placării; potrivit și pentru bărci și structuri de sticlă.</li>
<li><strong>Elastic durabil</strong> — urmărește mișcările rostului sub presiunea apei.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Sigilarea rosturilor perimetrale în jurul skimmerelor, duzelor și spoturilor, rostul dintre bazin și <a href="/categorie-produs/dale-si-borduri/">bordură</a>, detalii de vitraj și elemente de sticlă, tranzacții dintre materiale diferite în zonă umedă. Notă oficială: <strong>nu poate fi vopsit</strong> după aplicare.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: silicon de etanșare pentru imersiune permanentă</li>
<li>Rosturi: <strong>3–40 mm</strong></li>
<li>Consum: 280 ml ≈ 3 m rost 10×10 mm (12 m la 5×5 mm)</li>
<li>Culoare: transparent</li>
<li>Ambalaj: cartuș 280 ml</li>
</ul>
<p>Se aplică pe suport curățat și uscat; la rosturi structurale de beton folosește <a href="/categorie-produs/hidroizolatii/">mastici poliuretanici FLEX PU</a>. ${L('Fișa oficială ISOMAT DOMOSIL-POOL →','https://www.isomat.ro/product/domosil-pool-2-ro/')}</p>`);

h(258,
'Vopsea hidroizolantă elastică ISOMAT FLEXCOAT 3 kg — membrană lichidă elastică pentru pereți și fațade, alb sau paletar, interior/exterior.',
`<p><strong>ISOMAT FLEXCOAT</strong> este vopseaua hidroizolantă elastică premium din gama ISOMAT — o membrană lichidă care uscată formează un film continuu, impermeabil și elastic, pentru protecția și finisarea suprafețelor exterioare și interioare.</p>
<p>Spre deosebire de o vopsea decorativă obișnuită, FLEXCOAT <strong>pune pod peste microfisuri</strong> și oprește infiltrarea apei prin porii suprafeței — combină în același produs funcția de hidroizolație și cea de vopsea de finisaj.</p>
<h3>De ce să alegi FLEXCOAT</h3>
<ul>
<li><strong>Vopsea + hidroizolație într-un singur produs</strong> — film elastic continuu, fără rosturi, fără puncte slabe.</li>
<li><strong>Elasticitate ridicată</strong> — acoperă fisurile capilare și le urmărește la dilatare.</li>
<li><strong>Alb certificat „vopsea rece"</strong> — reflectă radiația solară și reduce încălzirea suprafeței.</li>
<li><strong>Interior și exterior</strong> — ziduri, pereți din azbest, protecția straturilor bituminoase.</li>
<li><strong>Paletă largă de culori</strong> — alb + culori selectate din sistemul ISOMAT COLOR.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Anotimpul și finisajul suprafețelor verticale din jurul piscinei: ziduri de anexe tehnice, pereți exteriori, socluri. <strong>Notă importantă:</strong> pentru interiorul bazinului (contact permanent cu apa tratată) folosește <a href="/produse/?category=vopsea-pentru-piscina">vopseaua epoxidică de piscină</a> — FLEXCOAT e pentru suprafețe expuse la apă meteorică, nu pentru imersiune continuă.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: vopsea hidroizolantă elastică, aplicabilă la rece</li>
<li>Randament: <strong>8–12 m²/l/strat</strong></li>
<li>Culori: alb + paletar ISOMAT COLOR SYSTEM</li>
<li>Aplicare: pensulă, trafalet sau pulverizare</li>
<li>Ambalaj: 3 l (acest produs), și 9 l / 25 l</li>
</ul>
<p>Pentru fisuri >1 mm sigilează întâi cu <a href="/categorie-produs/hidroizolatii/">mastic FLEX PU</a>; substratul absorbant se amorsează înainte. ${L('Fișa oficială ISOMAT FLEXCOAT →','https://www.isomat.ro/product/isomat-flexcoat-2-ro/')}</p>`);

console.log(Object.keys(U).length);
await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
await c.end();
