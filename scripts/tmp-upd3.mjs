import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(21,
'Chit de rosturi cimentos ISOMAT MULTIFILL-SMALTO 1–8 mm — hidrofug, bacteriostatic, rezistențe mecanice înalte, pentru piscine. Sac 20 kg.',
`<p><strong>ISOMAT MULTIFILL-SMALTO 1–8 mm</strong> este chitul de rosturi cimentos premium din gama ISOMAT — formulat cu proprietăți hidrofuge, rezistențe mecanice ridicate și stabilitate excelentă a culorii, în varianta pentru rosturi late, de la 1 la 8 mm.</p>
<p>Conține <strong>agenți bacteriostatici speciali</strong> care inhibă dezvoltarea bacteriilor și mucegaiurilor pe suprafața rostului — esențial în mediul permanent umed al piscinei, unde rostul e prima linie care se „murărește". Producătorul îl recomandă explicit pentru <strong>piscine</strong>, băi, bucătării, terase și balcoane.</p>
<h3>De ce să alegi MULTIFILL-SMALTO</h3>
<ul>
<li><strong>Bacteriostatic</strong> — rosturile rămân curate mult mai mult timp în zone umede; fără petele negre de mucegai tipice chiturilor obișnuite.</li>
<li><strong>Hidrofug</strong> — respinge apa în loc să o absoarbă: rostul nu devine burete, nu ține murdăria.</li>
<li><strong>Rezistențe mecanice ridicate</strong> — suprafață tare, netedă și lucioasă, ușor de întreținut.</li>
<li><strong>Stabilitate de culoare</strong> — pigmentul nu se decolorează la UV sau la agenții de curățare.</li>
<li><strong>Rosturi 1–8 mm</strong> — de la mozaic fin la <a href="/categorie-produs/mozaic/">mozaic</a>, gresie și piatră naturală.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Sacul de 20 kg acoperă proiecte mari: bazinul întreg al piscinei, suprafețe extinse de vestiare și căi de acces. Se aplică peste placarea realizată cu <a href="/produse/?category=adezivi">adezivii de piscină</a> (AK-20, AK-MEGARAPID, Keraflex) și sub/peste <a href="/categorie-produs/hidroizolatii/">sistemul de hidroizolație</a> corespunzător.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: chit cimentos hidrofug, bacteriostatic, rosturi <strong>1–8 mm</strong></li>
<li>Consum: <strong>0,2–2,0 kg/m²</strong> (după dimensiunea plăcilor și lățimea rosturilor)</li>
<li>Culori: gamă largă — vezi paletarul oficial</li>
<li>Pentru: toate tipurile de plăci, inclusiv piatră naturală</li>
<li>Ambalaj: sac 20 kg</li>
</ul>
<p>Pentru ambalaj mic (4 kg) vezi varianta MULTIFILL-SMALTO 4 kg din aceeași categorie. ${L('Fișa oficială ISOMAT MULTIFILL-SMALTO →','https://www.isomat.ro/product/multifill-smalto-1-8-2-ro/')}</p>`);

h(252,
'Chit epoxidic bicomponent ISOMAT MULTIFILL-EPOXY THIXO — rezistență chimică maximă pentru piscine și zone industriale, rosturi 1,5–10 mm. 3 kg A+B.',
`<p><strong>ISOMAT MULTIFILL-EPOXY THIXO</strong> este chitul de rosturi epoxidic bicomponent al ISOMAT — atât chit, cât și adeziv epoxidic, cu <strong>rezistență mecanică și chimică maximă</strong>, fără solvenți. E alegerea definitivă acolo unde un chit cimentos nu mai rezistă: apă tratată chimic, trafic intens, agenți de curățare agresivi.</p>
<p>Producătorul îl recomandă pentru <strong>piscine</strong>, zone industriale și alimentare (fabrici de bere, abatoare, lactate, laboratoare, bucătării profesionale) — exact mediile unde rosturile sunt atacate chimic non-stop. Formula tixotropică permite aplicarea pe rosturi <strong>verticale</strong> fără scurgere.</p>
<h3>De ce să alegi MULTIFILL-EPOXY THIXO</h3>
<ul>
<li><strong>Rezistență chimică totală</strong> — imun la clor, acizi de curățare, detergenți industriali și substanțe de tratare a apei piscinei.</li>
<li><strong>Absorbție practic zero</strong> — nu reține apa, nu se murărește, nu dezvoltă bacterii: standardul igienic pentru bazin.</li>
<li><strong>Rezistență mecanică maximă</strong> — rosturi care nu se sfărâmă la trafic sau la hidrocurățare.</li>
<li><strong>Tixotropic</strong> — stă pe verticală în rosturi de 1,5–10 mm, fără scurgere.</li>
<li><strong>Dublă utilizare</strong> — chit de rosturi și adeziv epoxidic pentru lipirea plăcilor pe pardoseală.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Standardul profesional pentru rosturile din bazinul piscinei (peste placarea cu <a href="/categorie-produs/mozaic/">mozaic</a> lipit cu <a href="/produse/?category=adezivi">adeziv epoxidic sau C2</a>), canale de preaplin, vestiare și spații industriale umede. Setul de 3 kg (A+B) e dimensionat pentru bazine medii, reparații sau rosturi critice.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: chit/adeziv epoxidic <strong>bicomponent (A+B)</strong>, fără solvenți</li>
<li>Rosturi: <strong>1,5–10 mm</strong>, orizontale și verticale</li>
<li>Consum: <strong>0,2–5,0 kg/m²</strong></li>
<li>Culori: paletar epoxidic ISOMAT</li>
<li>Ambalaj: 3 kg (A+B) — există și varianta 10 kg</li>
</ul>
<p>Se curăță imediat cu apă + burete sau MULTIFILL-EPOXY-CLEANER; sistemul complet îl găsești la <a href="/categorie-produs/placare-piscina/">placare piscină</a>. ${L('Fișa oficială ISOMAT MULTIFILL-EPOXY THIXO →','https://www.isomat.ro/product/multifill-epoxy-thixo-2-ro/')}</p>`);

h(718,
'Chit de rosturi cimentos ISOMAT MULTIFILL-SMALTO 1–8 mm, 4 kg — hidrofug, bacteriostatic, pentru piscine și zone umede. Ambalaj practic.',
`<p><strong>ISOMAT MULTIFILL-SMALTO 1–8 mm (4 kg)</strong> este ambalajul practic al chitului de rosturi cimentos premium ISOMAT — aceeași formulă hidrofugă, bacteriostatică și cu rezistențe mecanice ridicate, într-un format ideal pentru lucrări mici, reparații sau suprafețe de până în ~10–20 m².</p>
<p>Ca și fratele său de 20 kg, e recomandat oficial pentru <strong>piscine</strong>: agenții bacteriostatici împiedică formarea mucegaiului pe rosturi, iar caracterul hidrofug respinge apa în loc s-o absoarbă — diferența pe termen lung dintre rosturi curate și rosturi înnegrite.</p>
<h3>De ce să alegi formatul de 4 kg</h3>
<ul>
<li><strong>Potrivit pentru suprafețe mici și medii</strong> — un bazin rezidențial compact, vestiar, duș sau canal de preaplin, fără risipă de material.</li>
<li><strong>Reparații și retușuri</strong> — refacerea rosturilor degradeate local, fără să deschizi un sac de 20 kg.</li>
<li><strong>Hidrofug + bacteriostatic</strong> — protecție completă în zonele umede: apă respută, bacterii inhibate.</li>
<li><strong>Finisaj neted, lucios</strong> — aspect plăcut și curățare ușoară pe <a href="/categorie-produs/mozaic/">mozaic</a>, gresie și piatră naturală.</li>
<li><strong>Culoare stabilă</strong> — nu se decolorează la soare sau la agenții de curățare.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Chituirea mozaicului și gresiei din bazinul piscinei (după lipirea cu <a href="/produse/?category=adezivi">adeziv flexibil</a> și peste <a href="/categorie-produs/hidroizolatii/">hidroizolație</a> întărită), băi, bucătării, balcoane și terase. Pentru solicitări chimice extreme, trece la varianta epoxidică MULTIFILL-EPOXY THIXO.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: chit cimentos hidrofug, bacteriostatic, rosturi <strong>1–8 mm</strong></li>
<li>Consum: <strong>0,2–2,0 kg/m²</strong></li>
<li>Culori: paletarul de culori oficial</li>
<li>Pentru: toate tipurile de plăci, pereți și pardoseli, interior/exterior</li>
<li>Ambalaj: 4 kg (disponibil și 20 kg / 2 kg)</li>
</ul>
<p>Pentru suprafețe mari comandă <a href="/produse/?category=chit-de-rosturi">sacul de 20 kg</a>; pentru bazine cu tratare chimică intensă vezi chitul epoxidic. ${L('Fișa oficială ISOMAT MULTIFILL-SMALTO →','https://www.isomat.ro/product/multifill-smalto-1-8-2-ro/')}</p>`);

await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
const r=await c.query("select count(*) filter (where description like '%<h3%') done, count(*) total from products where category_id=(select id from categories where slug='chit-de-rosturi')");
console.log('chit:',JSON.stringify(r.rows));
await c.end();
