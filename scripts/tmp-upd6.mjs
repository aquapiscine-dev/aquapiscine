import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(233,
'Vopsea epoxidică de piscină ISOMAT EPOXYCOAT-S 9,6 kg (A+B) — bicomponentă, rezistență chimică și flexibilitate, albastru piscină sau alb.',
`<p><strong>ISOMAT EPOXYCOAT-S</strong> este vopseaua epoxidică bicomponentă proiectată special pentru <strong>piscine</strong> — finisajul de suprafață pentru bazinele de beton care nu primesc placare ceramică. Rezistență foarte bună la frecare, substanțe chimice și condiții atmosferice, plus flexibilitate ridicată pentru a urma mișcările structurii.</p>
<p>Pe bază de solvenți, se aplică direct peste suportul de beton pregătit și amorsat, formând filmul final care rămâne în contact permanent cu apa tratată a bazinului — de aceea rezistența chimică e criteriul decisiv.</p>
<h3>De ce să alegi EPOXYCOAT-S</h3>
<ul>
<li><strong>Proiectată pentru piscine</strong> — nu o vopsea epoxidică generică adaptată: rezistență la frecare, chimicalele de tratare a apei și intemperii.</li>
<li><strong>Flexibilitate ridicată</strong> — urmărește micro-mişcările structurii de beton fără fisurarea filmului.</li>
<li><strong>Culoare de bazin</strong> — albastru piscină sau alb RAL 9003; alte nuanțe RAL la comandă.</li>
<li><strong>Bicomponentă A+B</strong> — priză epoxidică completă, duritate și durabilitate superioare vopselelor monocomponente.</li>
<li><strong>Rezistență la agenți de piscină</strong> — suportă regimul chimic al apei tratate.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Finisajul interior al bazinelor de beton (după <a href="/produse/?category=vopsea-pentru-piscina">EPOXYPRIMER-500</a> sau grundul echivalent pe suport neporos). Pentru bazinul placat cu <a href="/categorie-produs/mozaic/">mozaic</a> nu se aplică — sistemul e vopsea SAU placare, nu ambele.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: vopsea epoxidică bicomponentă, cu solvenți</li>
<li>Consum: <strong>200–300 g/m²/strat</strong></li>
<li>Culori: albastru piscină, RAL 9003 alb; alte RAL la comandă (min. 144 kg)</li>
<li>Aplicare: suport de beton pregătit și amorsat</li>
<li>Ambalaj: <strong>9,6 kg (A+B)</strong> — disponibil și 28,8 kg / 2 kg</li>
</ul>
<p>Pregătirea suportului: beton curățat, uscat, apoi <a href="/produse/?category=vopsea-pentru-piscina">EPOXYPRIMER-500</a> pentru aderență maximă. ${L('Fișa oficială ISOMAT EPOXYCOAT-S →','https://www.isomat.ro/product/epoxycoat-s-2-ro/')}</p>`);

h(108,
'Grund epoxidic ISOMAT EPOXYPRIMER-500 10 kg (A+B) — amorsă pe bază de apă pentru beton și suporturi neporoase înainte de vopsele epoxidice/PU.',
`<p><strong>ISOMAT EPOXYPRIMER-500</strong> este amorsa epoxidică bicomponentă pe bază de apă din gama ISOMAT — stratul de pregătire care asigură aderența acoperirilor epoxidice și poliuretanice pe suporturi neporoase, membrane bituminoase vechi și suporturi pe bază de ciment (beton, șape).</p>
<p>În sistemul de vopsire a bazinului de piscină, e stratul zero: betonul curățat primește mai întâi EPOXYPRIMER-500, apoi <a href="/produse/?category=vopsea-pentru-piscina">EPOXYCOAT-S</a> — fără amorsa, aderența vopselei epoxidice pe beton e incompletă și filmul se desprinde prematur.</p>
<h3>De ce să alegi EPOXYPRIMER-500</h3>
<ul>
<li><strong>Pe bază de apă</strong> — aplicare mai sigură în spații semi-închise decât primerii cu solvenți.</li>
<li><strong>Bicomponentă A+B</strong> — priză epoxidică completă, ancorare chimică în suport.</li>
<li><strong>Suporturi neporoase și cimentice</strong> — beton, șape, membrane bituminoase vechi, suprafețe metalice.</li>
<li><strong>Compatibil cu ambele familii de acoperire</strong> — pregătește pentru vopsele epoxidice (EPOXYCOAT-S) și poliuretanice.</li>
<li><strong>Consum redus</strong> — 150–200 g/m², un set de 10 kg acoperă ~50–65 m².</li>
</ul>
<h3>Unde se folosește</h3>
<p>Primul strat al sistemului de vopsire a bazinului: beton curățat și uscat → EPOXYPRIMER-500 → EPOXYCOAT-S. Totodată pentru suporturi neporoase sau membrane bituminoase vechi înaintea acoperirilor epoxidice/poliuretanice în anexele tehnice și zonele dificile.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: amorsă epoxidică bicomponentă, pe bază de apă</li>
<li>Consum: <strong>150–200 g/m²</strong></li>
<li>Culoare: galben deschis</li>
<li>Compatibilitate: acoperiri epoxidice și poliuretanice</li>
<li>Ambalaj: <strong>10 kg (A+B)</strong> — disponibil și 4 kg / 1 kg</li>
</ul>
<p>Următorul strat: <a href="/produse/?category=vopsea-pentru-piscina">vopseaua epoxidică EPOXYCOAT-S</a>. Pentru bazin placat, sistemul e <a href="/categorie-produs/hidroizolatii/">hidroizolație</a> + adeziv + <a href="/categorie-produs/mozaic/">mozaic</a>. ${L('Fișa oficială ISOMAT EPOXYPRIMER-500 →','https://www.isomat.ro/product/epoxyprimer-500-2-ro/')}</p>`);

await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
const r=await c.query(`select c.slug, count(*) filter (where p.description like '%<h3%') done, count(*) total from products p join categories c on p.category_id=c.id where c.parent_id=(select id from categories where slug='placare-piscina') group by c.slug order by c.slug`);
for (const row of r.rows) console.log(JSON.stringify(row));
await c.end();
