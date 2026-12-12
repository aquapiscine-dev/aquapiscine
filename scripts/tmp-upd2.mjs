import pg from 'pg';
import fs from 'fs';
const env = fs.readFileSync('/Users/teraki/Desktop/AQUAPICINE NOU/.env.local','utf8');
const url = env.match(/DATABASE_URL="([^"]+)"/)[1];
const c = new pg.Client({connectionString:url});
const U = {};
const h = (id, short, desc) => U[id] = {short, desc};
const L = (t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

h(249,
'Adeziv cu granulație mare ISOMAT AK-STONE — straturi până la 20 mm, pentru piatră naturală și plăci, interior/exterior. Sac 25 kg.',
`<p><strong>ISOMAT AK-STONE</strong> este adezivul cu granulație mare din gama ISOMAT, proiectat special pentru piatră naturală și plăcile care cer straturi groase de adeziv — până la <strong>20 mm într-o singură trecere</strong>, fără tasare.</p>
<p>Un adeziv fin (C1/C2) se aplică în 3–8 mm; dincolo, se fisurează la uscare. AK-STONE are agregate grosiere care permit corectarea denivelărilor suportului și lipirea elementelor masive — borduri de piscină din piatră, travertin, dale groase — exact acolo unde adezivii obișnuiți cedează.</p>
<h3>De ce să alegi AK-STONE</h3>
<ul>
<li><strong>Straturi până la 20 mm</strong> — nivelezi și lipești în același pas, fără sape de nivelare intermediare.</li>
<li><strong>Granulație mare</strong> — stabilitate dimensională la grosimi mari, fără fisuri de contracție.</li>
<li><strong>Pentru piatră naturală și plăci</strong> — travertin, ardezie, calcar, granit, dale și borduri masive.</li>
<li><strong>Timp deschis îndelungat</strong> — așezi și reglezi elemente grele fără grabă.</li>
<li><strong>Interior și exterior</strong> — beton, zidărie, tencuială și alte suporturi minerale.</li>
</ul>
<h3>Unde se folosește</h3>
<p>În jurul piscinei AK-STONE e soluția pentru <a href="/categorie-produs/dale-si-borduri/">borduri, dale și coronament din piatră naturală</a>, pentru trepte, praguri și placări cu elemente groase. În bazin, pentru plăci standard rămân recomandați adezivii flexibili (AK-20, AK-MEGARAPID); pentru piatră sensibilă la pete (marmură) — AK-MARBLE sau AK-RAPID FLEX.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Grosime strat: <strong>până la 20 mm</strong></li>
<li>Consum: <strong>2,0–8,0 kg/m²</strong> (după grosimea stratului)</li>
<li>Culori: gri / alb</li>
<li>Timp deschis prelungit</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Pe suporturi absorbante amorsează mai întâi cu AK-PRIMER; rosturile se finisează cu <a href="/categorie-produs/chit-de-rosturi/">chitul</a> adecvat materialului. ${L('Fișa oficială ISOMAT AK-STONE →','https://www.isomat.ro/product/isomat-ak-stone-2-ro/')}</p>`);

h(250,
'Adeziv cimentos rapid flexibil ISOMAT AK-RAPID FLEX (C2FT S1) — cristalizează în apă, pentru piatră sensibilă la pete și plăci mari. Sac 25 kg.',
`<p><strong>ISOMAT AK-RAPID FLEX</strong> combină cele trei proprietăți rare într-un singur produs: întărire rapidă, flexibilitate ridicată (S1) și capacitatea de a <strong>cristaliza în prezența apei</strong> — ultima fiind decisivă pentru piatra naturală sensibilă la pătare.</p>
<p>Adezivii cimentici obișnuiți migrează umezeala prin placa de marmură sau granit și lasă pete inestetice. Formula specială AK-RAPID FLEX blochează acest fenomen — motiv pentru care e adezivul recomandat la placarea marmurei în zone umede precum bazinul piscinei.</p>
<h3>De ce să alegi AK-RAPID FLEX</h3>
<ul>
<li><strong>Anti-pătare pentru piatră sensibilă</strong> — cristalizează în contact cu apa: fără pete de umiditate pe marmură și granit.</li>
<li><strong>Rapid + flexibil (C2FT S1)</strong> — întărire accelerată și capacitate de a prelua dilatările suportului.</li>
<li><strong>Plăci de format mare</strong> — alunecare zero pe verticală, chiar cu piese grele.</li>
<li><strong>Ideal pentru renovări</strong> — magazine, centre comerciale, spații care se redeschid rapid.</li>
<li><strong>Interior și exterior</strong> — inclusiv zone cu umezeală permanentă.</li>
</ul>
<h3>Unde se folosește</h3>
<p>În piscină: placarea rapidă a coronamentului, treptelor și zonelor din marmură/travertin; <a href="/categorie-produs/mozaic/">mozaic</a> și plăci mari în bazin când termenul e strâns; reparații în timpul sezonului. Pentru substraturi cu instabilitate mare, AK-MEGARAPID bicomponent rămâne opțiunea superioară.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2FT S1</strong> — rapid, flexibil, alunecare zero</li>
<li>Consum: <strong>1,5–4,0 kg/m²</strong></li>
<li>Culori: gri / alb</li>
<li>Piatră sensibilă la pătare: marmură, granit — cristalizare în apă</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Rosturile se sigilează cu <a href="/categorie-produs/chit-de-rosturi/">chituri flexibile</a>; bordurile din piatră le găsești la <a href="/categorie-produs/dale-si-borduri/">dale și borduri</a>. ${L('Fișa oficială ISOMAT AK-RAPID FLEX →','https://www.isomat.ro/product/isomat-ak-rapid-flex-2-ro/')}</p>`);

h(251,
'Grund de aderență ISOMAT AK-PRIMER — întăritor acrilic monocomponent pentru suporturi absorbante și neabsorbante, înainte de adezivi cimentici. 1–5 kg.',
`<p><strong>ISOMAT AK-PRIMER</strong> este grundul de aderență din gama ISOMAT — un întăritor monocomponent pe bază de rășini acrilice care pregătește suportul înainte de aplicarea adezivilor cimentici. E pasul invizibil care decide dacă placarea ține 5 ani sau 30.</p>
<p>Se aplică pe suporturi <strong>absorbante</strong> (tencuială, șapă, gips-carton — le stabilizează și le uniformizează absorția) și <strong>neabsorbante</strong> (placare veche, beton neted — creează suprafața de ancorare pentru stratul de adeziv).</p>
<h3>De ce să folosești AK-PRIMER</h3>
<ul>
<li><strong>Elimină desprinderile</strong> — suporturile absorbante „bea" apa din adeziv și slăbesc priza; grundul sigilează porii și păstrează apa unde trebuie: în mortar.</li>
<li><strong>Ancorare pe suporturi netede</strong> — creează punte de aderență pe beton cofrat, plăci vechi, suprafețe lucioase.</li>
<li><strong>Stabilizează suporturile friabile</strong> — întărește praful de suprafață și tencuielile slabe.</li>
<li><strong>Consum mic</strong> — 100–200 g/m², se întinde cu pensula sau trafaletul.</li>
<li><strong>Control vizual</strong> — culoarea mov deschis arată exact unde ai aplicat.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Înaintea oricărei placări de piscină pe suport problematic: tencuieli vechi, șape absorbante, renovări peste placare existentă, beton cofrat. Este prima operațiune din sistemul de placare — apoi <a href="/categorie-produs/hidroizolatii/">hidroizolația</a> (în bazin) și <a href="/produse/?category=adezivi">adezivul</a> adecvat.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: grund monocomponent pe bază de rășini acrilice</li>
<li>Consum: <strong>100–200 g/m²</strong> (după absorbția suportului)</li>
<li>Culoare: mov deschis</li>
<li>Suporturi: absorbante și neabsorbante</li>
<li>Ambalaj: 5 kg și 1 kg</li>
</ul>
<p>Nu înlocuiește hidroizolația — pe bazin se aplică sub/în sistem cu <a href="/categorie-produs/hidroizolatii/">membranele hidroizolante</a>. ${L('Fișa oficială ISOMAT AK-PRIMER →','https://www.isomat.ro/product/isomat-ak-primer-2-ro/')}</p>`);

h(253,
'Adeziv bicomponent ISOMAT AK-MEGARAPID (C2F S2) — ultra-flexibil, rezistențe înalte, pentru piscine, pardoseli încălzite și suporturi cu vibrații. 33 kg A+B.',
`<p><strong>ISOMAT AK-MEGARAPID</strong> este vârful de gamă al adezivilor cimentici ISOMAT — adeziv <strong>bicomponent</strong> (praf + latex lichid), ultra-flexibil, cu rezistențe înalte și priză rapidă, proiectat pentru cele mai dificile situații de placare.</p>
<p>Clasificarea <strong>S2 (deformabilitate superioară)</strong> și componenta lichidă polimerică îi dau proprietăți pe care niciun adeziv monocomponent nu le atinge: rezistență la vibrații, dilatări termice mari și umiditate permanentă. Producătorul îl indică explicit pentru <strong>piscine</strong>, pardoseli cu încălzire, balcoane și suporturi instabile.</p>
<h3>De ce să alegi AK-MEGARAPID</h3>
<ul>
<li><strong>Ultra-flexibil S2</strong> — clasa maximă de deformabilitate: preia mișcările structurii, ciclurile îngheț-dezgheț și presiunea apei din bazin.</li>
<li><strong>Bicomponent A+B</strong> — latexul polimeric mărește aderența și impermeabilitatea stratului de lipire.</li>
<li><strong>Prizează rapid</strong> — ideal când se cere finalizare rapidă fără compromis de performanță.</li>
<li><strong>Pe suporturi cu vibrații sau instabile</strong> — gips-carton, plăci aglomerate, pardoseli încălzite, placare peste placare.</li>
<li><strong>Timp deschis prelungit</strong> — rar la un adeziv rapid: lucrezi metodic chiar și pe suprafețe mari.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Recomandarea de top pentru <strong>bazinul piscinei</strong>: placarea cu <a href="/categorie-produs/mozaic/">mozaic</a> sau gresie porțelanată peste <a href="/categorie-produs/hidroizolatii/">hidroizolație</a>, zone cu solicitări mari (trepte, canale de preaplin), spații cu trafic intens. În combinație cu chiturile epoxidice formează sistemul complet de placare submersibilă.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare: <strong>C2F S2</strong> — îmbunătățit, rapid, ultra-deformabil</li>
<li>Tip: bicomponent (sac praf + latex), set <strong>33 kg (A+B)</strong></li>
<li>Consum: 1,5–4,0 kg/m²</li>
<li>Culoare: alb</li>
<li>Ambalaj: 33 kg (componente A+B)</li>
</ul>
<p>Sistem complet: <a href="/categorie-produs/hidroizolatii/">hidroizolație</a> → AK-MEGARAPID → <a href="/categorie-produs/chit-de-rosturi/">chit epoxidic</a>. ${L('Fișa oficială ISOMAT AK-MEGARAPID →','https://www.isomat.ro/product/isomat-ak-megarapid-2-ro/')}</p>`);

h(254,
'Adeziv pentru marmură și granit ISOMAT AK-MARBLE (C2F) — priză rapidă, cristalizează în apă, fără pete pe piatră sensibilă. Alb, sac 25 kg.',
`<p><strong>ISOMAT AK-MARBLE</strong> este adezivul dedicat marmurei și granitului din gama ISOMAT — cu priză rapidă și formulă specială care <strong>cristalizează în prezența apei</strong>, eliminând riscul de pete de umiditate pe piatra sensibilă.</p>
<p>Marmura e poroasă: un adeziv cimentos standard îi transmite umezeala și lasă urme permanente pe suprafața finisajului. AK-MARBLE blochează migrația apei — piatra rămâne curată, iar albastrul/crema marmurei nu se „umbrește" din spate.</p>
<h3>De ce să alegi AK-MARBLE</h3>
<ul>
<li><strong>Fără pete pe piatră sensibilă</strong> — cristalizarea în apă blochează fenomenul de pătare al marmurei și granitului.</li>
<li><strong>Priză rapidă</strong> — elementele grele de piatră se stabilizează repede.</li>
<li><strong>Aderență puternică + rezistență la umiditate</strong> — pentru zone cu apă permanentă.</li>
<li><strong>Timp deschis îndelungat</strong> — reglezi piesele de piatră cu precizie.</li>
<li><strong>Interior și exterior</strong> — pe orice suport mineral stabil.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Placarea cu marmură și granit în jurul piscinei: coronament, trepte, margini de bazin, căi de acces — combinat cu <a href="/categorie-produs/dale-si-borduri/">bordurile din piatră</a>. În bazin, pentru piatră nesensibilă se poate folosi AK-20; pentru straturi groase — AK-STONE.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare: <strong>C2F</strong> — îmbunătățit, priză rapidă</li>
<li>Consum: <strong>1,5–6,0 kg/m²</strong></li>
<li>Culoare: alb (nu pătează piatra deschisă)</li>
<li>Material: marmură, granit, piatră sensibilă la pete</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Rosturile la piatră naturală se execută cu <a href="/categorie-produs/chit-de-rosturi/">chituri</a> compatibile; sigilează piatra cu impregnant după montaj. ${L('Fișa oficială ISOMAT AK-MARBLE →','https://www.isomat.ro/product/isomat-ak-marble-2-ro/')}</p>`);

h(1116,
'Adeziv Mapei Keraflex Maxi S1 (C2TE S1) — performanță înaltă, straturi până la 15 mm, Low Dust, pentru plăci mari și mozaic de piscină. Sac 23 kg.',
`<p><strong>Mapei Keraflex Maxi S1</strong> este adezivul cimentos de referință al Mapei pentru placări exigente — performanță înaltă, deformabil S1, cu alunecare zero, timp deschis extins și tehnologie <strong>Low Dust</strong> (emisiile de praf la amestecare reduse semnificativ).</p>
<p>Diferențiatorul său major: se aplică în <strong>straturi de până la 15 mm</strong> fără ca plăcile grele să se „scufunde" — de aceea e standardul pentru gresie de format mare, piatră naturală grea și, explicit recomandat de Mapei, <strong>mozaic în piscine</strong>.</p>
<h3>De ce să alegi Keraflex Maxi S1</h3>
<ul>
<li><strong>C2TE S1 certificat EN 12004</strong> — îmbunătățit, alunecare zero, timp deschis extins, deformabil: preia mișcările și dilatările suportului.</li>
<li><strong>Strat până la 15 mm</strong> — corectezi denivelările și lipești într-un singur pas; plăcile mari nu se afundă.</li>
<li><strong>Zero alunecare pe pereți</strong> — plăci grele de format mare, montate de sus în jos.</li>
<li><strong>Low Dust + VOC foarte scăzut</strong> — mixare mai curată, certificat EC1 Plus.</li>
<li><strong>Emisii CO₂ compensate</strong> — linia Mapei cu amprenta de carbon echilibrată prin credite certificate.</li>
</ul>
<h3>Unde se folosește</h3>
<p>În piscină: placarea <a href="/categorie-produs/mozaic/">mozaicului</a> și gresiei în bazin (peste <a href="/categorie-produs/hidroizolatii/">hidroizolație</a> flexibilă), coronament, trepte, vestiare. Pe terase, fațade și pardoseli cu încălzire e de asemenea alegerea standard a aplicatorilor profesioniști.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2TE S1</strong></li>
<li>Grosime aplicare: până la <strong>15 mm</strong></li>
<li>Consum: ~1,2 kg/m² per mm grosime</li>
<li>Culori: gri / alb ultra</li>
<li>Ambalaj: sac 23 kg</li>
</ul>
<p>Sistem complet cu <a href="/categorie-produs/chit-de-rosturi/">chiturile Mapei (Kerapoxy/Keracolor)</a> și hidroizolații <a href="/categorie-produs/hidroizolatii/">Mapelastic</a>. ${L('Pagina oficială Mapei Keraflex Maxi S1 →','https://www.mapei.com/gb/en/products-and-solutions/products/detail/keraflex-maxi-s1')}</p>`);

h(1118,
'Adeziv Mapei Keraflex Maxi S1 Zero (C2TE S1) — emisii CO₂ 100% compensate, pentru mozaic în piscine și plăci mari. Sac 25 kg.',
`<p><strong>Mapei Keraflex Maxi S1 Zero</strong> este varianta sustenabilă a legendarului Keraflex Maxi S1 — același adeziv C2TE S1 de înaltă performanță, cu <strong>emisiile de CO₂ din întregul ciclu de viață complet compensate</strong> prin credite de carbon certificate (linia Mapei Zero).</p>
<p>Adeziv cimentos deformabil, alunecare zero, timp deschis extins, Low Dust — aplicabil până la 15 mm grosime și, conform fișei tehnice, expres recomandat pentru <strong>toate tipurile de mozaic, inclusiv în piscine</strong>.</p>
<h3>De ce să alegi Keraflex Maxi S1 Zero</h3>
<ul>
<li><strong>CO₂ 100% compensat</strong> — ciclul de viață măsurat prin LCA, verificat EPD, offset prin proiecte certificate de protecție forestieră.</li>
<li><strong>C2TE S1 (EN 12004)</strong> — performanță identică cu Keraflex Maxi S1: aderență mare, deformabilitate S1, alunecare zero.</li>
<li><strong>Până la 15 mm strat</strong> — plăci mari și grele fără „scufundare" în adeziv.</li>
<li><strong>Explicit pentru piscine</strong> — fișa tehnică oficială menționează mozaicul în bazin printre aplicații.</li>
<li><strong>EC1 Plus + Low Dust</strong> — emisii VOC foarte scăzute, aer mai curat la aplicare.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Alegerea premium pentru placarea bazinului cu <a href="/categorie-produs/mozaic/">mozaic</a> — aplicat peste <a href="/categorie-produs/hidroizolatii/">hidroizolație cimentică flexibilă</a> — și pentru gresie de format mare, piatră naturală stabilă, fațade, pardoseli cu încălzire. Când proiectul cere documentație de sustenabilitate (LEED), Zero e varianta care punctează.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2TE S1</strong></li>
<li>Consum: ~1,2 kg/m² per mm grosime (până la 15 mm)</li>
<li>Culori: gri / alb ultra</li>
<li>Certificări: EC1 Plus, EPD, CO₂ offset 100%</li>
<li>Ambalaj: sac 25 kg (gri) / 23 kg (alb)</li>
</ul>
<p>Completează cu <a href="/categorie-produs/chit-de-rosturi/">chit de rosturi</a> și verifică <a href="/produse/?category=adezivi">toată gama de adezivi</a> pentru piscină. ${L('Fișa tehnică oficială Mapei Keraflex Maxi S1 Zero (PDF) →','https://cdnmedia.mapei.com/docs/librariesprovider2/products-documents/1_00056_keraflex-maxi-s1-zero_en_683a7cb9e3e4409c88730778f265ee30.pdf?sfvrsn=b812bf5a_0')}</p>`);

h(1164,
'Mastic hidroexpansiv Mapei Mapeproof Swell 320 ml — sigilare rosturi, treceri de țevi, guri de scurgere și corpuri de iluminat în piscine. Cartuș.',
`<p><strong>Mapei Mapeproof Swell</strong> este un mastic hidroexpansiv monocomponent în cartuș — pastă tixotropică pe bază de cauciuc hidrofil care <strong>se expandă minim 100% în volum la contactul cu apa</strong>, sigilând ermetic rosturile, fisurile și punctele slabe ale structurii de beton.</p>
<p>În piscine, cele mai vulnerabile puncte nu sunt suprafețele, ci <strong>trecerile</strong>: țevi care străbat betonul, corpuri de iluminat, guri de scurgere, rosturi de turnare. Mapeproof Swell e produs exact pentru aceste detalii — Mapei îl listează oficial printre soluțiile de etanșare a piscinelor.</p>
<h3>De ce să alegi Mapeproof Swell</h3>
<ul>
<li><strong>Expansiune minim 100% în apă</strong> — crește în volum și blochează activ orice infiltrație, chiar și după ani.</li>
<li><strong>Pastoasă tixotropică</strong> — se aplică cu pistolul de cartuș, nu curge pe verticală.</li>
<li><strong>Etanșeitate 1 atm</strong> — rezistă presiunii unei coloane de apă de ~10 m.</li>
<li><strong>Elongație > 700%</strong> — urmărește fisurile care lucrează fără să se rupă.</li>
<li><strong>Punctele critice ale bazinului</strong> — treceri de țevi, distantieri de cofraj, rosturi reci de betonare, skimmere, spoturi, guri de scurgere.</li>
</ul>
<h3>Unde se folosește</h3>
<p>La construcția piscinei: sigilarea rosturilor de betonare (zi de oprire), a penetrațiilor de țevi și armături, a corpurilor de iluminat și drenajelor — înainte de aplicarea <a href="/categorie-produs/hidroizolatii/">hidroizolației</a> de suprafață. La reparații: etanșarea fisurilor cu infiltrații active din structuri de beton armat.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Tip: pastă hidroexpansivă monocomponent, tixotropică</li>
<li>Expansiune volumetrică în apă: <strong>min. 100%</strong></li>
<li>Etanșeitate: 1 atm · Elongație: >700% · Shore A: 32</li>
<li>Consum: ~320 ml / 3 m liniari de rost</li>
<li>Ambalaj: cartuș 320 ml (cutie 6 buc.)</li>
</ul>
<p>Se combină cu benzile hidroexpansive și <a href="/categorie-produs/hidroizolatii/">membranele hidroizolante</a> din sistem. ${L('Pagina oficială Mapei Mapeproof Swell →','https://www.mapei.com/gb/en/products-and-solutions/products/detail/mapeproof-swell')}</p>`);

h(1260,
'Adeziv flexibil Kalekim Technoflex 1054 (C2TE S1) — pentru piscine, bazine și zone umede, aderență ≥1 N/mm² după imersare. Sac 25 kg.',
`<p><strong>Kalekim Technoflex (1054)</strong> este adezivul cimentos flexibil de înaltă performanță al Kalekim — clasa <strong>C2TE S1</strong> conform EN 12004: îmbunătățit, cu timp deschis extins, alunecare redusă și deformabilitate S1.</p>
<p>Printre domeniile de utilizare declarate oficial se numără explicit <strong>piscinele, bazinele și alte spații umede permanente</strong> — plus terase, balcoane, placare peste placare veche, pardoseli încălzite și zone cu variații bruște de temperatură.</p>
<h3>De ce să alegi Technoflex</h3>
<ul>
<li><strong>Pentru piscine și bazine</strong> — aderență ≥ 1 N/mm² menținută inclusiv după imersare continuă în apă.</li>
<li><strong>Flexibil S1</strong> — absoarbe tensiunile din dilatări termice și structurale, critice în bazin.</li>
<li><strong>Pe suporturi dificile</strong> — placare peste ceramică veche, granit, gips, suprafețe vopsite.</li>
<li><strong>Alunecare ≤ 0,5 mm + timp deschis ≥ 30 min</strong> — plăci grele pe verticală, ritm de lucru relaxat.</li>
<li><strong>Rezistență termică -40°C…+80°C</strong> — de la piscine exterioare la pardoseli încălzite și depozite frigorifice.</li>
</ul>
<h3>Unde se folosește</h3>
<p>Placarea bazinului cu <a href="/categorie-produs/mozaic/">mozaic</a> sau gresie (peste <a href="/categorie-produs/hidroizolatii/">hidroizolație</a>), coronamente, terase, spații cu trafic mare (mall-uri, spitale, școli). Varianta cu tehnologie Wintertech permite aplicarea și la -10°C.</p>
<h3>Caracteristici tehnice</h3>
<ul>
<li>Clasificare EN 12004: <strong>C2TE S1</strong></li>
<li>Aderență (EN 1348): ≥ 1 N/mm² — inițial, după apă, căldură și îngheț-dezgheț</li>
<li>Amestec: 6,5–7,0 l apă / 25 kg · Timp în vas: ~6 h</li>
<li>Consum: 3–5 kg/m² · Chitire: 8 h pereți / 24 h pardoseli</li>
<li>Ambalaj: sac 25 kg</li>
</ul>
<p>Sistem complet: <a href="/categorie-produs/hidroizolatii/">hidroizolație</a> → Technoflex → <a href="/categorie-produs/chit-de-rosturi/">chit flexibil</a>. ${L('Fișa oficială Kalekim Technoflex 1054 →','https://www.kalekim.com/tr-en/1054-technoflex')}</p>`);

await c.connect();
for (const [id,{short,desc}] of Object.entries(U)) {
  await c.query('update products set description=$1, short_description=$2 where id=$3',[desc,short,id]);
  console.log('OK',id);
}
const r=await c.query("select count(*) filter (where description like '%<h3%') done, count(*) total from products where category_id=(select id from categories where slug='adezivi')");
console.log('adezivi:',JSON.stringify(r.rows));
await c.end();
