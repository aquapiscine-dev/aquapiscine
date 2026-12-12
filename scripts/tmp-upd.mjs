import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(231,
'Adeziv cimentos ISOMAT AK-14 (C1T) — alunecare zero, timp deschis prelungit, pentru gresie și faianță interior/exterior. Consum 1,5–4 kg/m², sac 25 kg.',
`<p><strong>ISOMAT AK-14</strong> este un adeziv pe bază de ciment, aditivat cu rășini polimerice, produs de ISOMAT — producătorul elen de materiale chimice pentru construcții cu uzină în România (Pantelimon). Este adezivul de bază din gama AK, conceput pentru lipirea plăcilor ceramice pe pereți și pardoseli, la interior și exterior.</p>
<p>Formula C1T cu <strong>alunecare zero</strong> permite montajul plăcilor pe verticală de sus în jos, fără alunecare, iar <strong>timpul deschis prelungit</strong> îți lasă suficientă marjă de ajustare — util la placarea pereților piscinei sau a suprafețelor mari unde lucrezi metodic.</p>
<h3>De ce să alegi AK-14</h3>
<ul>
<li><strong>Aderență certificată C1T (EN 12004)</strong> — rezistență la tracțiune ≥ 0,5 N/mm² inclusiv după imersare în apă, îmbătrânire termică și cicluri îngheț-dezgheț.</li>
<li><strong>Alunecare zero pe verticală</strong> — placile grele stau fix acolo unde le așezi.</li>
<li><strong>Timp deschis prelungit</strong> — ajustezi plăcile fără grabă, cu risc redus de goluri sub placă.</li>
<li><strong>Interior și exterior</strong> — beton, zidărie, tencuială și alte suporturi minerale.</li>
<li><strong>Disponibil gri sau alb</strong> — varianta albă pentru mozaic și plăci translucide.</li>
</ul>
<h3>Unde se folosește</h3>
<p>AK-14 este alegerea economică pentru placările ceramice clasice: bazinul și coronamentul piscinei (pe suport stabil, după <a href="/categorie-produs/hidroizolatii/">hidroizolația</a> corespunzătoare), vestiare, terase, balcoane. Pentru placare în bazinul propriu-zis recomandăm adezivii flexibili din gamă (AK-20, AK-MEGARAPID) sau <a href="/produse/?category=adezivi">Mapei Keraflex Maxi S1</a>.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C1T</strong> — adeziv cimentos, alunecare redusă</li>
<li>Consum: <strong>1,5–4,0 kg/m²</strong> (în funcție de dimensiunea plăcii și dinții gletierei)</li>
<li>Culori: gri / alb</li>
<li>Temperatură aplicare: +5°C – +35°C</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Se combină cu <a href="/categorie-produs/chit-de-rosturi/">chiturile de rost</a> și grundul de aderență AK-PRIMER pe suporturi dificile. ${L('Fișa oficială ISOMAT AK-14 →','https://www.isomat.ro/product/isomat-ak-14-ro/')}</p>`);

h(238,
'Adeziv cimentos îmbunătățit ISOMAT AK-16 (C2T) — aderență ridicată și rezistență la umiditate, pentru ceramică și porțelanat interior/exterior. Sac 25 kg.',
`<p><strong>ISOMAT AK-16</strong> este adezivul cimentos îmbunătățit cu rășini din gama ISOMAT — clasa superioară față de AK-14, conceput pentru lucrările unde se cere aderență mare și rezistență sporită la umiditate: plăci ceramice și porțelanate, pe pereți și pardoseli, în interior și exterior.</p>
<p>Diferența esențială față de un adeziv standard C1: AK-16 atinge clasificarea <strong>C2T (EN 12004)</strong>, deci rezistență la tracțiune ≥ 1 N/mm² — dublu față de clasa de bază — menținută și după imersare în apă. Pentru zonele umede permanente, precum bazinul piscinei sau dușurile, aceasta e diferența dintre o placare care ține decenii și una care se desprinde.</p>
<h3>De ce să alegi AK-16</h3>
<ul>
<li><strong>Aderență C2T certificată EN 12004</strong> — ≥ 1 N/mm² inițial și după imersare în apă, căldură sau cicluri îngheț-dezgheț.</li>
<li><strong>Rezistență ridicată la umiditate</strong> — indicat explicit pentru spații cu expunere la apă.</li>
<li><strong>Compatibil cu porțelanatul</strong> — plăcile grele, cu absorbție aproape zero, au nevoie de un adeziv îmbunătățit.</li>
<li><strong>Alunecare zero + timp deschis lung</strong> — montaj curat pe verticală, fără grabă.</li>
<li><strong>Raport performanță/preț echilibrat</strong> — treapta C2 fără saltul de cost al ultra-flexibililor.</li>
</ul>
<h3>Unde se folosește</h3>
<p>În proiectele de piscină, AK-16 acoperă placarea <a href="/categorie-produs/mozaic/">mozaicului</a> și a gresiei în zone umede, coronamente, dușuri și vestiare — pe suporturi stabile, peste <a href="/categorie-produs/hidroizolatii/">hidroizolație</a>. Pentru suporturi cu dilatare sau cerințe extreme trece la AK-MEGARAPID sau Keraflex Maxi S1.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2T</strong> — adeziv cimentos îmbunătățit, alunecare redusă</li>
<li>Consum: <strong>1,5–4,0 kg/m²</strong></li>
<li>Culori: gri / alb</li>
<li>Aplicare: interior și exterior, pereți și pardoseli</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Pentru rosturi durabile în apă folosește <a href="/categorie-produs/chit-de-rosturi/">chiturile epoxidice sau cimentice</a> din ofertă. ${L('Fișa oficială ISOMAT AK-16 →','https://www.isomat.ro/product/isomat-ak-16-ro/')}</p>`);

h(244,
'Adeziv cimentos ușor ISOMAT AK-LIGHT (C2TE S1) — extra-flexibil, consum redus 1–3 kg/m², pentru toate plăcile inclusiv piatră naturală. Sac 18 kg.',
`<p><strong>ISOMAT AK-LIGHT</strong> este adezivul de înaltă performanță cu greutate redusă din gama ISOMAT — un adeziv cimentos ușor, extra-flexibil, care schimbă radical două cifre de șantier: greutatea manipulată și consumul pe metru pătrat.</p>
<p>Datorită agregatelor ușoare din compoziție, același volum de mortar cântărește mult mai puțin decât un adeziv clasic — iar consumul scade la <strong>1,0–3,0 kg/m²</strong>, cu până la o treime sub adezivii standard. Un sac de 18 kg acoperă practic aceeași suprafață cu un sac de 25 kg de adeziv convențional.</p>
<h3>De ce să alegi AK-LIGHT</h3>
<ul>
<li><strong>Clasificare C2TE S1</strong> — adeziv îmbunătățit, timp deschis extins, deformabil clasa S1: preia mișcările suportului fără pierderea aderenței.</li>
<li><strong>Consum redus până la 30%</strong> — 1,0–3,0 kg/m² în loc de 1,5–4,0 kg/m².</li>
<li><strong>Mai ușor de cărat și de întins</strong> — oboseală mai mică la placări mari, avansezi mai repede.</li>
<li><strong>Pe suporturi dificile</strong> — plăci vechi, gips-carton și alte suprafețe unde ceri aderență puternică + flexibilitate.</li>
<li><strong>Toate tipurile de plăci</strong> — ceramică, porțelanat și piatră naturală, interior și exterior.</li>
</ul>
<h3>Unde se folosește</h3>
<p>AK-LIGHT e potrivit pentru placarea <a href="/categorie-produs/mozaic/">mozaicului</a> și gresiei în piscine și spații umede, renovări peste placare veche și suprafețe unde greutatea stratului de adeziv contează. Pentru bazin: aplicat peste <a href="/categorie-produs/hidroizolatii/">hidroizolația flexibilă</a> bine întărită.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare: <strong>C2TE S1</strong> — performanță înaltă, extra-flexibil</li>
<li>Consum: <strong>1,0–3,0 kg/m²</strong></li>
<li>Culoare: alb</li>
<li>Alunecare zero, timp deschis prelungit</li>
<li>Ambalaj: sac 18 kg</li>
</ul>
<p>Finalizează cu <a href="/categorie-produs/chit-de-rosturi/">chit de rosturi</a> rezistent la apă; pe suporturi absorbante sau critice amorsează mai întâi cu AK-PRIMER. ${L('Fișa oficială ISOMAT AK-LIGHT →','https://www.isomat.ro/product/isomat-ak-light-2-ro/')}</p>`);

h(245,
'Adeziv cimentos flexibil ISOMAT AK-20 (C2TE) — performanță înaltă pentru toate plăcile, suporturi cu cerințe de aderență și flexibilitate. Sac 25 kg.',
`<p><strong>ISOMAT AK-20</strong> este adezivul flexibil de înaltă performanță din seria cimentică ISOMAT — formulat pentru lucrările unde suportul se mișcă, plăcile sunt grele sau apa e prezentă permanent. Este treapta de mijloc între adezivii standard și ultra-flexibilul bicomponent AK-MEGARAPID.</p>
<p>Clasificarea <strong>C2TE (EN 12004)</strong> înseamnă trei garanții certificate: aderență îmbunătățită (≥ 1 N/mm²), alunecare zero pe verticală și timp deschis extins — adică poți placa mari suprafețe în ritm propriu, fără ca mortarul să usuce înainte să așezi placa.</p>
<h3>De ce să alegi AK-20</h3>
<ul>
<li><strong>Flexibilitate ridicată</strong> — absoarbe tensiunile generate de dilatarea termică și umezeală, critice în bazinul piscinei.</li>
<li><strong>Aderență C2 pe suporturi exigente</strong> — pentru toate tipurile de plăci: ceramică, gresie porțelanată, mozaic.</li>
<li><strong>Rezistență la umiditate</strong> — conceput pentru spații cu expunere la apă.</li>
<li><strong>Alunecare zero + timp deschis extins</strong> — montaj precis pe pereți, ritm relaxat pe suprafețe mari.</li>
<li><strong>Interior și exterior</strong> — piscine, terase, balcoane, băi, fațade socluate.</li>
</ul>
<h3>Unde se folosește</h3>
<p>AK-20 este adezivul recomandat pentru placarea bazinelor de piscină cu <a href="/categorie-produs/mozaic/">mozaic</a> sau gresie — peste <a href="/categorie-produs/hidroizolatii/">hidroizolație flexibilă</a> întărită — precum și pentru coronamente, căi de acces și zone piscină cu trafic. Pe suporturi cu vibrații sau instabilitate ridicată, alege AK-MEGARAPID bicomponent.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2TE</strong></li>
<li>Consum: <strong>1,5–4,0 kg/m²</strong></li>
<li>Culori: gri / alb</li>
<li>Suporturi: beton, tencuială, șapă, hidroizolații cimentice</li>
<li>Ambalaj: sac 25 kg (și varianta 5 kg pentru reparații)</li>
</ul>
<p>Completează sistemul cu <a href="/categorie-produs/chit-de-rosturi/">chitul de rosturi</a> potrivit și cu <a href="/produse/?category=vopsea-pentru-piscina">vopsea</a> sau liner pentru finisaje alternative. ${L('Fișa oficială ISOMAT AK-20 →','https://www.isomat.ro/product/isomat-ak-20-2-ro/')}</p>`);

h(248,
'Adeziv cimentos rapid ISOMAT AK-RAPID (C2FT) — întărire accelerată, alunecare zero, pentru proiecte cu termen strâns. Sac 25 kg, gri/alb.',
`<p><strong>ISOMAT AK-RAPID</strong> este adezivul cu întărire rapidă din gama ISOMAT — creat pentru proiectele unde timpul e factorul critic: renovări de magazine, hoteluri, spații comerciale sau orice șantier care trebuie predat ieri.</p>
<p>Spre deosebire de un adeziv clasic care cere 24–48 ore înainte de chitire și trafic, formula rapidă a lui AK-RAPID permite <strong>chitirea și punerea în funcțiune în câteva ore</strong> — cu aceeași aderență C2 certificată ca un adeziv îmbunătățit normal.</p>
<h3>De ce să alegi AK-RAPID</h3>
<ul>
<li><strong>Întărire accelerată</strong> — reduce drastic timpii de așteptare: chitire și trafic pietonal în aceeași zi.</li>
<li><strong>Clasificare C2FT</strong> — adeziv cimentos îmbunătățit, rapid, cu alunecare zero.</li>
<li><strong>Plăci absorbante și neabsorbante</strong> — ceramică, gresie, porțelanat.</li>
<li><strong>Pe orice suport mineral</strong> — beton, zidărie, tencuială, șapă.</li>
<li><strong>Interior și exterior</strong> — de la vestiarele piscinei la spații comerciale cu trafic.</li>
</ul>
<h3>Unde se folosește</h3>
<p>În proiectele de piscină AK-RAPID e soluția pentru <strong>reparații rapide</strong>: înlocuirea unor plăci desprinse în sezon, refacerea <a href="/categorie-produs/dale-si-borduri/">bordurilor</a> sau a treptelor, zone care trebuie predate înainte de umplerea bazinului. La renovări mari de vestiare sau holuri, reduci la minimum închiderea zonei.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2FT</strong> — rapid, alunecare zero</li>
<li>Consum: <strong>1,5–4,0 kg/m²</strong></li>
<li>Culori: gri / alb</li>
<li>Aplicare: interior + exterior, pereți + pardoseli</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Pentru flexibilitate suplimentară la viteză mare există AK-RAPID FLEX; finalizează cu <a href="/categorie-produs/chit-de-rosturi/">chituri de rost</a> rapide. ${L('Fișa oficială ISOMAT AK-RAPID →','https://www.isomat.ro/product/isomat-ak-rapid-2-ro/')}</p>`);

console.log(JSON.stringify(Object.keys(U)));
await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
await c.end();
