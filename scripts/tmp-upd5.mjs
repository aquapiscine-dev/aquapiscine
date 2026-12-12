import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(259,
'Impermeabilizant siliconic transparent ISOMAT PS-20, 1 l — protecție invizibilă pentru piatră, zidărie, beton și rosturi. 0,2–0,4 l/m².',
`<p><strong>ISOMAT PS-20</strong> este impermeabilizantul siliconic transparent al ISOMAT — o soluție incoloră care pătrunde în porii materialului și îl face <strong>hidrofug fără să-i schimbe aspectul</strong>: piatra, cărămida, betonul sau tencuiala arată identic, dar apa nu mai intră.</p>
<p>Ca sigilare împotriva efectului dăunător al ploii, PS-20 protejează pe termen lung fațadele, cărămizile decorative, țiglele, piatra naturală sau sintetică, tencuiala nevopsită și — relevant pentru piscină — <strong>rosturile dintre plăci</strong>.</p>
<h3>De ce să alegi PS-20</h3>
<ul>
<li><strong>Complet invizibil</strong> — fără film lucios, fără schimbare de culoare: ideal pentru piatră naturală și finisaje nobile.</li>
<li><strong>Hidrofug real</strong> — transformă suprafața absorbantă într-una care respinge apa, împiedicând petele și degradarea prin umiditate.</li>
<li><strong>Anti-îngheț indirect</strong> — suporturile uscate nu îngheață din interior: mai puține fisuri și exfolieri.</li>
<li><strong>Pe multe materiale</strong> — piatră naturală/sintetică, zidărie, cărămizi decorative, țiglă, plăci ceramice, beton.</li>
<li><strong>Aplicare simplă</strong> — pensulă, trafalet sau pulverizare, 0,2–0,4 l/m².</li>
</ul>
<h3>Unde se folosește în piscină</h3>
<p>Protecția plajei din <a href="/categorie-produs/dale-si-borduri/">piatră naturală sau dale vibropresate</a>, impregnarea rosturilor după <a href="/categorie-produs/chit-de-rosturi/">chitire</a>, sigilarea zidurilor decorativе și a soclurilor expuse stropirilor. <strong>Nu înlocuiește</strong> hidroizolația de bazin — e un tratament de suprafață pentru exterior, nu un strat de baraj sub presiune de apă.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: soluție siliconică transparentă, pătrunzătoare</li>
<li>Consum: <strong>0,2–0,4 l/m²</strong></li>
<li>Aspect: invizibil după uscare</li>
<li>Suporturi: piatră, zidărie, tencuială nevopsită, plăci ceramice, beton, țiglă</li>
<li>Ambalaj: 1 l (disponibil și 3 l / 20 l)</li>
</ul>
<p>Pe piatră sensibilă testează întâi o zonă mică; pentru interiorul bazinului — sistemele <a href="/categorie-produs/hidroizolatii/">AQUAMAT/Mapelastic</a>. ${L('Fișa oficială ISOMAT PS-20 →','https://www.isomat.ro/product/ps-20-2-ro/')}</p>`);

h(261,
'Mastic elastomeric ISOMAT FLEX PU-40 fără solvenți — lipire și etanșare universală, 310 ml, gri/alb/maro. Interior/exterior.',
`<p><strong>ISOMAT FLEX PU-40</strong> este masticul elastomeric <strong>fără solvenți</strong> pentru lipire și etanșare — varianta „curată" din gama FLEX PU, potrivită și pentru spații închise și substraturi sensibile unde mirosul de solvenți e o problemă.</p>
<p>Aderă perfect pe toate materialele de construcție — beton, zidărie, piatră naturală sau artificială, metal, aluminiu, lemn, plăci ceramice și chiar <strong>plastic</strong> — ceea ce îl face extrem de util în instalațiile de piscină, pline de componente din PVC și ABS.</p>
<h3>De ce să alegi FLEX PU-40</h3>
<ul>
<li><strong>Fără solvenți</strong> — aplicare confortabilă în camera tehnică, vestiare și spații închise.</li>
<li><strong>Aderență și pe plastic</strong> — singurul dintre FLEX PU care menționează plasticul printre suporturi: ideal lângă <a href="/categorie-produs/liner-si-accesorii/">accesorii PVC</a>, skimmere și fitinguri.</li>
<li><strong>Lipire + etanșare</strong> — un singur produs pentru fixarea și sigilarea elementelor care lucrează.</li>
<li><strong>Trei culori</strong> — gri, alb, maro: discret pe beton, curat pe plăci, invizibil pe lemn.</li>
<li><strong>Interior și exterior</strong> — rezistă la intemperii.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Fixarea și etanșarea accesoriilor de piscină, sigilarea golurilor în jurul fitingurilor, lipirea profilelor și elementelor mixte beton–plastic–metal, rosturi generale de construcție în zona piscinei. Pentru rosturi în imersiune permanentă: DOMOSIL-POOL; pentru rosturi structurale mari de beton: FLEX PU-2K.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mastic elastomeric monocomponent, <strong>fără solvenți</strong></li>
<li>Aderență: beton, zidărie, piatră, metal, aluminiu, lemn, ceramică, plastic</li>
<li>Consum: 310 ml ≈ 3 m rost 10×10 mm</li>
<li>Culori: gri / alb / maro</li>
<li>Ambalaj: 310 ml (disponibil și 600 ml)</li>
</ul>
<p>Etanșările completă se fac în sistem cu <a href="/categorie-produs/hidroizolatii/">hidroizolația</a> și <a href="/categorie-produs/chit-de-rosturi/">chitul</a> de rosturi. ${L('Fișa oficială ISOMAT FLEX PU-40 →','https://www.isomat.ro/product/flex-pu-40-2-ro/')}</p>`);

h(263,
'Mastic poliuretanic bicomponent ISOMAT FLEX PU-2K — rosturi în beton, lucrări hidrotehnice, rezervoare și canale. 5 kg (A+B).',
`<p><strong>ISOMAT FLEX PU-2K</strong> este masticul poliuretanic <strong>bicomponent</strong> pentru rosturi structurale din beton — soluția de clasă inginerească pentru lucrări civile și <strong>hidrotehnice</strong>: canale, rezervoare și bazine, unde rosturile stau sub presiune permanentă de apă.</p>
<p>Bicomponent înseamnă întărire controlată și performanță uniformă în profunzime — spre deosebire de masticii monocomponent, care se vulezează doar în contact cu umezeala aerului și rămân moi în rosturile adânci.</p>
<h3>De ce să alegi FLEX PU-2K</h3>
<ul>
<li><strong>Pentru lucrări hidrotehnice</strong> — recomandat oficial pentru rezervoare, canale de irigații și structuri de reținere a apei: exact regimul bazinului de piscină.</li>
<li><strong>Bicomponent A+B</strong> — întărire completă în rosturi adânci, fără zone moi.</li>
<li><strong>Două versiuni</strong> — <strong>PU-2KV</strong> pentru suprafețe verticale, <strong>PU-2KH</strong> pentru orizontale.</li>
<li><strong>Rosturi mari</strong> — pentru goluri structurale unde un cartuș de 310 ml e insuficient.</li>
<li><strong>Elasticitate permanentă</strong> — urmărește mișcările structurii de beton.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Rosturile de contracție/dilatație din pereții și radierul bazinului de beton, îmbinările dintre secțiunile de turnare, etanșarea masivă a rosturilor în rezervoare și canale de preaplin — înainte de <a href="/categorie-produs/hidroizolatii/">hidroizolația</a> de suprafață. Pentru rosturi mici/de detaliu: FLEX PU-50 S sau DOMOSIL-POOL.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mastic poliuretanic <strong>bicomponent</strong> pentru rosturi</li>
<li>Variante: PU-2KV (vertical) / PU-2KH (orizontal)</li>
<li>Consum: <strong>1,45 kg per litru de volum de rost</strong></li>
<li>Culoare: gri</li>
<li>Ambalaj: 5 kg (A+B)</li>
</ul>
<p>Sistemul clasic de etanșare a rostului structural: FLEX PU-2K în gol + bandă Mapeband peste + membrană <a href="/categorie-produs/hidroizolatii/">AQUAMAT-ELASTIC/Mapelastic</a>. ${L('Fișa oficială ISOMAT FLEX PU-2K →','https://www.isomat.ro/product/flex-pu-2k-ro/')}</p>`);

h(264,
'Mastic poliuretanic de etanșare ISOMAT FLEX PU-30 S — elasticitate ridicată, rosturi 5–50 mm, pentru beton și toate materialele. 310 ml.',
`<p><strong>ISOMAT FLEX PU-30 S</strong> este masticul poliuretanic dedicat <strong>exclusiv etanșării</strong> din gama ISOMAT — proiectat special pentru rosturi care cer <strong>elasticitate ridicată</strong>: intervalul cel mai larg din serie, de la 5 la 50 mm lățime.</p>
<p>Unde FLEX PU-50 S e „lipire + etanșare", FLEX PU-30 S e etanșantul pur: compoziția lui maximizează capacitatea de alungire și recuperare, calitatea decisivă la rosturile care se mișcă mult și des.</p>
<h3>De ce să alegi FLEX PU-30 S</h3>
<ul>
<li><strong>Rosturi 5–50 mm</strong> — cel mai larg interval din gama FLEX PU: acoperă și rosturi de dilatație late.</li>
<li><strong>Elasticitate maximizată</strong> — formulat să întindă și să revină, nu să lipească rigid.</li>
<li><strong>Toate suporturile</strong> — beton, zidărie, piatră, metal, aluminiu, lemn, plăci ceramice.</li>
<li><strong>Interior și exterior</strong> — rezistență la intemperii.</li>
<li><strong>Două culori</strong> — gri pentru beton/rosturi mascate, alb pentru zone vizibile.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Rosturi de dilatație în <a href="/categorie-produs/dale-si-borduri/">plaje și dale</a> din jurul piscinei, îmbinări perimetrale, goluri lângă <a href="/categorie-produs/liner-si-accesorii/">PVC/accesorii</a>, sigilări unde materialele dilată diferit. Pentru interiorul bazinului în imersiune: DOMOSIL-POOL; pentru rosturi structurale hidrotehnice: FLEX PU-2K.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mastic poliuretanic monocomponent, etanșare (cu solvenți)</li>
<li>Rosturi: <strong>5–50 mm</strong></li>
<li>Consum: 310 ml ≈ 3 m rost 10×10 mm</li>
<li>Culori: gri / alb</li>
<li>Ambalaj: 310 ml (și 600 ml)</li>
</ul>
<p>Rosturile adânci se umplu întâi cu suport de rost (fond de etanșare), apoi FLEX PU-30 S; sistemul complet la <a href="/categorie-produs/hidroizolatii/">hidroizolații</a>. ${L('Fișa oficială ISOMAT FLEX PU-30 S →','https://www.isomat.ro/product/flex-pu-30-s-2-ro/')}</p>`);

h(269,
'Mastic elastomeric ISOMAT FLEX MS-45 — lipire foarte puternică + etanșare, antifungic, aderă și pe suporturi umede. 280 ml.',
`<p><strong>ISOMAT FLEX MS-45</strong> este masticul elastomeric hibrid (tehnologie MS-polymer) al ISOMAT — cel mai puternic lipici-etanșant din gamă: rezistență mecanică ridicată, anti-fungic și, unic în serie, <strong>aderă chiar și pe suporturi umede</strong>.</p>
<p>MS-polymerul combină ce e mai bun din poliuretan și silicon: forță mare de lipire, elasticitate, fără solvenți și fără izocianați, și — un avantaj real pe șantier — <strong>se poate vopsi după uscare</strong>.</p>
<h3>De ce să alegi FLEX MS-45</h3>
<ul>
<li><strong>Lipire foarte puternică</strong> — rezistență mecanică ridicată pentru elemente care trebuie să stea fix și să se miște puțin.</li>
<li><strong>Aderă pe suporturi umede</strong> — lucrează și când suprafața nu e perfect uscată: realitatea de pe orice șantier de piscină.</li>
<li><strong>Antifungic</strong> — previne dezvoltarea fungilor în rost: punct forte în zone umede permanente.</li>
<li><strong>Vopsibil</strong> — poți finisa culoarea rostului peste mastic, la orice nuanță.</li>
<li><strong>Pe toate materialele</strong> — sticlă, aluminiu, lemn, PVC, beton — lipiri mixte dificile.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Lipirea accesoriilor de piscină (<a href="/categorie-produs/liner-si-accesorii/">profile PVC, fitinguri</a>), etanșarea îmbinărilor în zone umede, fixarea elementelor pe <a href="/categorie-produs/dale-si-borduri/">dale și borduri</a>, orice combinație dificilă metal–plastic–sticlă. Pentru rosturi structurale de beton: FLEX PU-2K; pentru imersiune continuă în apă: DOMOSIL-POOL.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: mastic elastomeric MS-polymer, fără solvenți</li>
<li>Aderență: inclusiv pe suporturi umede; sticlă, aluminiu, lemn, PVC, beton</li>
<li>Proprietăți: antifungic, rezistență mare, vopsibil, rezistență la îmbătrânire</li>
<li>Consum: 280 ml ≈ 10 m liniari de rost</li>
<li>Ambalaj: 280 ml (și 600 ml); culori: gri / alb / cărămiziu</li>
</ul>
<p>Detaliile de etanșare ale bazinului le găsești la <a href="/categorie-produs/hidroizolatii/">hidroizolații</a>. ${L('Fișa oficială ISOMAT FLEX MS-45 →','https://www.isomat.ro/product/flex-ms-45-2-ro/')}</p>`);

h(1115,
'Bandă de etanșare Mapei Mapeband 50 m — cauciuc alcalino-rezistent cu fetru, pentru colțuri și rosturi în sisteme de hidroizolare.',
`<p><strong>Mapei Mapeband</strong> este banda de etanșare cu cauciuc rezistent la alcali, laminată cu fetru, dedicată sistemelor de hidroizolare cimentică — piesa care <strong>armează și sigilează punctele critice</strong> unde membranele cedează: colțuri pereți–fund, rosturi de dilatație, treceri, coturi.</p>
<p>O hidroizolație aplicată direct peste un colț de 90° se fisurază la prima mișcare a structurii. Mapeband absoarbe aceste mișcări în elasticitatea cauciucului — Mapei o listează oficial printre soluțiile de hidroizolare pentru <strong>piscine</strong>.</p>
<h3>De ce să folosești Mapeband</h3>
<ul>
<li><strong>Elimină punctele de fisurare</strong> — cauciuc elastic + fetru ancorabil în mortar: mișcarea structurii nu mai crape membrana.</li>
<li><strong>Colțuri, rosturi, treceri</strong> — îmbinările pereți–fund, rosturi de dilatație, tranzacții între materiale diferite.</li>
<li><strong>Rezistentă la alcali</strong> — mediul cimentos din AQUAMAT/Mapelastic nu îi afectează performanța.</li>
<li><strong>Montaj rapid</strong> — se îmbedează direct în primul strat proaspăt de hidroizolație, fără adeziv suplimentar.</li>
<li><strong>Rolă de 50 m</strong> — acoperă perimetrele complete de piscine mari.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Schema tipică a bazinului: primul strat de <a href="/categorie-produs/hidroizolatii/">Mapelastic/AQUAMAT-ELASTIC</a> → Mapeband îmbedată la toate colțurile și rosturile → al doilea strat de membrană peste toată suprafața. La trecerile de țevi și rosturi late se combină cu <a href="/categorie-produs/hidroizolatii/">Mapeproof Swell</a> și masticii poliuretanici.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: bandă de cauciuc alcalino-rezistent, laminată cu fetru</li>
<li>Lungime rolă: <strong>50 m</strong></li>
<li>Pentru: sisteme de hidroizolare cimentică și membrane lichide</li>
<li>Special pentru: colțuri, rosturi de dilatație, detalii critice</li>
<li>Compatibilă: Mapelastic, AQUAMAT și membrane lichide Mapei</li>
</ul>
<p>Detalii: în sistem cu <a href="/produse/?category=adezivi">adezivul de plăci</a> și <a href="/categorie-produs/chit-de-rosturi/">chiturile</a>. ${L('Pagina oficială Mapei Mapeband →','https://www.mapei.com/it/en/products-and-solutions/products/detail/mapeband')}</p>`);

h(1117,
'Hidroizolație flexibilă Mapei MAPELASTIC 32 kg (A+B) — membrană cimentică bicomponentă pentru piscine, balcoane și băi. Sub placare.',
`<p><strong>Mapei MAPELASTIC</strong> este membrana cimentică flexibilă bicomponentă de referință a Mapei — una dintre cele mai folosite hidroizolații sub placare din lume și soluția oficială Mapei pentru <strong>piscine, balcoane, terase și băi</strong>.</p>
<p>Două componente — mortar cimentic + latex lichid — formează la aplicare o membrană continuă care <strong>rămâne flexibilă până la -20°C</strong>, oprește complet infiltrarea apei și pregătește suportul perfect pentru <a href="/produse/?category=adezivi">adezivul</a> și <a href="/categorie-produs/mozaic/">mozaicul</a> piscinei.</p>
<h3>De ce să alegi MAPELASTIC</h3>
<ul>
<li><strong>Piscină = aplicație declarată oficial</strong> — fișa Mapei menționează explicit bazinul printre utilizări.</li>
<li><strong>Flexibilă la -20°C</strong> — bazinul exterior supraviețuiește ciclurilor îngheț-dezgheț fără fisuri în membrană.</li>
<li><strong>Doar 2 mm grosime</strong> — protecție completă fără să încarce structura sau să reducă volumul bazinului.</li>
<li><strong>Aderență perfectă + rezistență UV</strong> — aplicabilă pe suporturi noi și existente, inclusiv peste placări vechi.</li>
<li><strong>EC1 Plus</strong> — emisii VOC foarte scăzute; CO₂ compensat prin programul Mapei Zero.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Bazinul piscinei din beton/tencuială înainte de placare cu <a href="/categorie-produs/mozaic/">mozaic</a> sau gresie: două straturi încrucișate, cu <a href="/categorie-produs/hidroizolatii/">Mapeband</a> la colțuri, rosturi și treceri. Valabil și pentru rezervoare de apă, dușuri, balcoane și terase înainte de plăcuit.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: membrană cimentică flexibilă <strong>bicomponentă (A+B)</strong></li>
<li>Grosime sistem: ~2 mm (2 straturi)</li>
<li>Flexibilitate: până la <strong>-20°C</strong></li>
<li>Certificare: EC1 Plus (VOC foarte scăzut)</li>
<li>Ambalaj: <strong>32 kg set A+B</strong> (24 kg sac + 8 kg latex)</li>
</ul>
<p>Sistem complet: Mapelastic → <a href="/produse/?category=adezivi">adeziv flexibil</a> → <a href="/categorie-produs/mozaic/">mozaic</a> → <a href="/categorie-produs/chit-de-rosturi/">chit epoxidic</a>. ${L('Pagina oficială Mapei Mapelastic →','https://www.mapei.com/gb/en/products-and-solutions/products/detail/mapelastic')}</p>`);

await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
const r=await c.query(`select c.slug, count(*) filter (where p.description like '%<h3%') done, count(*) total from products p join categories c on p.category_id=c.id where c.slug in ('dale-si-borduri','hidroizolatii','vopsea-pentru-piscina') group by c.slug`);
console.log(JSON.stringify(r.rows));
await c.end();
