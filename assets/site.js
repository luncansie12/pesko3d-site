/* Pesko3D-site: producten, winkelmandje en rekenhulpen. Het mandje staat in localStorage.
   Staat de winkelserver erachter (container 105, /api/), dan komen prijzen en voorraad uit de administratie
   en gaan bestellingen en aanvragen echt naar de administratie. Zonder server (GitHub Pages) blijft het een demo. */
(() => {
"use strict";
// v: varianten [naam, prijs in centen, prijs vanaf 25 stuks (0 = geen), bron, niet leverbaar, voorraad] (de laatste drie vult het script); b: past als brievenbuspakje; f: uitgelicht op de voorpagina
const P = [
 {id:"zigbee",f:1,b:1,g:"Thuis",n:"Zigbee-stickhouder",img:"img/zigbee-houder.png",v:[["Houder",1295,0],["Met DIN-rail-clip",1595,0]],k:["Voor Sonoff ZBDongle-E, HA Connect ZBT-1 of jouw maat","Schroeven, magneten, tape of DIN-rail","Met klik-clip voor DIN-rail + € 3"],d:"Houd je Zigbee-stick uit de buurt van de storing van je USB 3-poorten. De stick schuift er van boven in, met de antenne omhoog en de kabel onderuit."},
 {id:"sensor",b:1,g:"Thuis",n:"Sensorkastje C3 (behuizing)",img:"img/sensorkastje.png",v:[["Behuizing",1495,0]],k:["Voor ESP32-C3 SuperMini","Aparte kamer voor de temperatuursensor","Gaten voor PIR, lichtsensor en LED"],d:"Het kastje voor je eigen ESPHome-sensor. De temperatuursensor zit in een eigen geventileerde kamer, zodat de ESP32 de meting niet opwarmt. Geleverd zonder elektronica."},
 {id:"sensorc",f:1,g:"Thuis",n:"Sensorkastje C3 compleet",img:"img/sensorkastje.png",v:[["Compleet",4495,0]],k:["Temperatuur, vocht, luchtdruk, beweging en licht","ESP32-C3 met ESPHome, klaar voor Home Assistant","Met USB-C-voeding en kabel"],d:"Uitpakken, stekker erin en toevoegen in Home Assistant. Gesoldeerd en getest, met een BME280 (temperatuur, vocht en luchtdruk), een AM312-bewegingssensor, een BH1750-lichtsensor en een status-LED. Magneten in de achterkant, dus ophangen zonder schroeven."},
 {id:"rackkit",f:1,g:"Lab",n:"Modulair 10\"-rack",img:"img/rack-modulair.png",v:[["Bouwpakket 2U",7900,0],["Bouwpakket 4U",9900,0],["Bouwpakket 6U",11900,0],["Bouwpakket 8U",14900,0]],k:["Stapel segmenten van 1 tot 5U: elke hoogte kan","M6-inserts op alle standaard rackgaten","Met draadstangen, moeren en voetjes"],d:"Een open 10\"-rack dat meegroeit. Stapel segmenten van 1U tot 5U tussen een onder- en bovenplaat. Vier M6-draadstangen klemmen alles stevig vast. Alle panelen uit deze reeks passen erop. Je hebt alleen een steeksleutel nodig."},
 {id:"rack",g:"Lab",n:"Mini-pc-paneel 2U",img:"img/rackpaneel.png",v:[["2U",3495,0]],k:["Voor Lenovo Tiny, HP Mini en Dell Micro","Plank van 185 mm met luchtsleuven","In één stuk geprint, PETG of ASA"],d:"Zet je 1L-mini-pc netjes in je 10\"-rack. De voorkant blijft vrij, zodat je bij de aan-knop en de USB-poorten kunt."},
 {id:"dell1u",g:"Lab",n:"Dell OptiPlex Micro 1U",img:"img/rack-dell.png",v:[["1U",2995,0]],k:["OptiPlex Micro in maar 1U","Plank van 185 mm met luchtsleuven","Achterstop, de pc schuift er zo in"],d:"Je Dell OptiPlex Micro in één rackhoogte. De pc schuift door het front op een plank met luchtsleuven en een stop aan de achterkant."},
 {id:"pi5",g:"Lab",n:"Raspberry Pi 5-paneel 1U",img:"img/rack-pi5.png",v:[["1U",2495,0]],k:["Twee Pi 5's naast elkaar","Vastschroeven met M2.5 op stiften","Poorten bereikbaar aan de voorkant"],d:"Twee Raspberry Pi 5's in 1U, elk in een eigen vak. Je schroeft ze vast op de stiften, de poorten zitten achter een opening in het front."},
 {id:"plank",g:"Lab",n:"Plank 1U",img:"img/rack-plank.png",v:[["1U",2495,0]],k:["Vlak 210 × 150 mm","9 luchtsleuven","Opstaande randen tegen afglijden"],d:"Voor je router, modem, switch of voeding. De sleuven laten warme lucht weg en de randen houden je apparaat op zijn plek. Tot ongeveer 2 kg."},
 {id:"keystone",b:1,g:"Lab",n:"Keystone-patchpaneel 1U",img:"img/rack-keystone.png",v:[["12 poorten",1995,0]],k:["12 poorten voor keystone-modules","RJ45, HDMI, USB: wat jij nodig hebt","Modules niet inbegrepen"],d:"Breng je netwerkkabels netjes naar voren. In elke opening klikt een standaard keystone-module, zoals RJ45, HDMI of USB."},
 {id:"kabel",g:"Lab",n:"Kabelmanagement 1U",img:"img/rack-kabel.png",v:[["1U",1795,0]],k:["5 open kabelhaken","Kabels erin leggen, geen bandjes nodig","Netjes tussen switch en patchpaneel"],d:"Vijf open haken aan de voorkant houden je patchkabels op hun plek. Je legt de kabels er gewoon in."},
 {id:"vent",b:1,g:"Lab",n:"Ventilatiepaneel 1U",img:"img/rack-ventilatie.png",v:[["1U",1695,0]],k:["20 luchtsleuven","Vult een lege plek en laat lucht door","Ook in andere kleuren"],d:"Dicht een lege plek in je rack af en laat toch warme lucht weg. Handig boven of onder een mini-pc."},
 {id:"blind",b:1,g:"Lab",n:"Blindpaneel",img:"img/rack-blind.png",v:[["1U",1495,0],["2U",1995,0]],k:["1U of 2U","Verstevigd met ribben aan de achterkant","Kleur naar keuze"],d:"Maak je rack af met een dicht paneel. Met ribben aan de achterkant, zodat het paneel strak blijft."},
 {id:"nfchanger",b:1,g:"Zakelijk",n:"NFC-sleutelhanger",img:"img/promo-hanger-nfc.png",v:[["Met jouw logo",1250,450]],k:["34 × 44 mm, NFC-chip dicht ingeprint","Logo of icoon in kleur ingelegd","Vanaf 25 stuks € 4,50 per stuk"],d:"Een sleutelhanger met een NFC-chip binnenin. Houdt een klant hem tegen de telefoon, dan opent je website, menukaart of review-pagina. Ik zet je link er vooraf op."},
 {id:"hanger",b:1,g:"Zakelijk",n:"Sleutelhanger met naam",img:"img/promo-hanger-logo.png",v:[["Met jouw logo",995,350]],k:["78 × 22 mm, met ring-gat","Woordmerk tot 3 kleuren","Vanaf 25 stuks € 3,50 per stuk"],d:"De klassieke relatiegeschenk-sleutelhanger, maar dan met je logo als ingelegde kleur in plaats van een sticker."},
 {id:"nfckaart",f:1,b:1,g:"Zakelijk",n:"NFC-kaart",img:"img/promo-kaart.png",v:[["Met jouw logo",1250,495]],k:["Bankpasformaat, 2 mm dik","NFC-chip ingebouwd, tik-zone gemarkeerd","Vanaf 25 stuks € 4,95 per stuk"],d:"Een digitaal visitekaartje of klantenkaart. Eén tik opent je contactgegevens, website of Google-review."},
 {id:"standaard",g:"Zakelijk",n:"Toonbankstandaard QR + NFC",img:"img/promo-standaard.png",v:[["Met jouw logo",2495,1495]],k:["Voor op de toonbank of tafel","Vak voor een QR-code van 55 mm","Vanaf 25 stuks € 14,95 per stuk"],d:"Laat klanten een review achterlaten, de menukaart openen of je wifi gebruiken. Met een QR-sticker en een NFC-chip achter de tik-ring."},
 {id:"licht20",g:"Zakelijk",n:"Verlicht logobord 20 cm",img:"img/promo-lichtbord20.png",v:[["Warm wit, USB-C",4900,3500],["RGB met app (WLED)",6900,4900]],k:["200 × 80 mm, voor balie of etalage","Warm wit of RGB met app","Ophangen of neerzetten"],d:"Je logo licht op in het donker. Kies warm wit (USB-C, 5 V) of RGB met een ESP32 en WLED, te bedienen met een app of Home Assistant."},
 {id:"licht40",g:"Zakelijk",n:"Verlicht logobord 40 cm",img:"img/promo-lichtbord40.png",v:[["Warm wit, USB-C",10900,8500],["RGB met app (WLED)",12900,9900]],k:["400 × 160 mm, voor wand of raam","Warm wit of RGB met app","In delen geprint, strak gekoppeld"],d:"De grote versie voor aan de muur of in de etalage. Bak en paneel zijn in twee helften geprint en stevig gekoppeld."},
];
// sleutel ('bron') van elke variant in de administratie
const BRON = {zigbee: ["zigbee", "zigbee-din"], sensor: ["sensor"], sensorc: ["sensor-compleet"],
  rackkit: ["rackkit-2u", "rackkit-4u", "rackkit-6u", "rackkit-8u"], rack: ["rack-2u-tiny"], dell1u: ["dell1u"], pi5: ["pi5"],
  plank: ["plank"], keystone: ["keystone"], kabel: ["kabel"], vent: ["vent"], blind: ["blind1u", "blind2u"],
  nfchanger: ["nfchanger"], hanger: ["hanger"], nfckaart: ["nfckaart"], standaard: ["standaard"],
  licht20: ["licht20-ww", "licht20-rgb"], licht40: ["licht40-ww", "licht40-rgb"]};
P.forEach(p => p.v.forEach((v, i) => { v[3] = BRON[p.id][i]; v[4] = false; v[5] = 0; }));
let LIVE = false, ACC = null, ONLINE = false, MOLLIE_TEST = false, betaalKeuze = "online";   // ACC: het ingelogde account (of {ingelogd: false})                                 // true = winkelserver gevonden
const leverbaar = v => !v[4], eersteLeverbaar = p => p.v.findIndex(leverbaar), teKoop = p => eersteLeverbaar(p) >= 0;
let LOGO_OPMAAK = 2500; const LOGO_GRATIS_VANAF = 50;
// PostNL-consumententarieven, online frankering (tarievenboekje 12 juli 2026; vanaf 1 januari 2027 het nieuwe boekje).
// thuis = bezorgd op huisadres, punt = bezorgd bij een PostNL-punt. Brievenbuspakje+ t/m 2 kg, 38 × 26,5 × 3,2 cm.
let POSTNL = new Date() >= new Date(2027, 0, 1)
  ? {brievenbus: {thuis: 460, punt: 460}, klein: {thuis: 645, punt: 595}, pakket: {thuis: 765, punt: 715}}
  : {brievenbus: {thuis: 455, punt: 455}, klein: {thuis: 635, punt: 585}, pakket: {thuis: 745, punt: 695}};
const SOORT_NAAM = {brievenbus: "brievenbuspakje", klein: "klein pakket", pakket: "pakket"};
const GROOT = ["rackkit", "licht40"];            // te groot voor een klein pakket (t/m 3 kg)
let GRATIS_VANAF = 7500;
// rekenhulp: zelfde formule als de administratie (machine € 0,20/u, 5 % mislukt, € 25/u werk, 50 % marge, minimaal € 5)
const R = {machine: 20, mislukt: 5, uurloon: 2500, marge: 50, min: 500, ontwerp: 5000, scan: 6000};

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const euro = c => "€ " + (c / 100).toLocaleString("nl-NL", {minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2}).replace(/^(\d+)$/, "$1");
const euro2 = c => "€ " + (c / 100).toLocaleString("nl-NL", {minimumFractionDigits: 2, maximumFractionDigits: 2});
const vind = id => P.find(x => x.id === id);

// ------------------------------------------------------------ mandje
const SLEUTEL = "pesko3d-mandje";
const lees = () => { try { const m = JSON.parse(localStorage.getItem(SLEUTEL) || "[]"); return Array.isArray(m) ? m.filter(r => vind(r.id) && vind(r.id).v[r.v] && leverbaar(vind(r.id).v[r.v])) : []; } catch (e) { return []; } };
const bewaar = m => { try { localStorage.setItem(SLEUTEL, JSON.stringify(m)); } catch (e) {} toonTeller(); };
const toonTeller = () => { const n = lees().reduce((s, r) => s + r.q, 0), c = $("#cart"); if (c) c.textContent = "Mandje " + n; };
const stukprijs = (p, v, q) => { const [, prijs, p25] = p.v[v]; return p25 && q >= 25 ? p25 : prijs; };
const voegToe = (id, v, q) => {
  const m = lees(), r = m.find(x => x.id === id && x.v === v);
  if (r) r.q = Math.min(999, r.q + q); else m.push({id, v, q});
  bewaar(m);
  const p = vind(id), t = $("#toast");
  t.innerHTML = `${q}× ${esc(p.n)} in je mandje. <a href="mandje.html">Bekijk mandje</a>`;
  t.classList.add("aan"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("aan"), 3500);
};

// ------------------------------------------------------------ productkaarten en venster
const vanaf = p => { const vs = p.v.filter(leverbaar); return vs.length > 1 ? `<small>vanaf</small> ${euro(Math.min(...vs.map(v => v[1])))}` : euro(vs[0][1]); };
const kaart = p => `<article class="card"><img src="${p.img}" alt="CAD-render van ${esc(p.n)}" loading="lazy"><div class="in"><span class="tag">${p.g}</span><h3>${esc(p.n)}</h3><ul>${p.k.map(k => `<li>${esc(k)}</li>`).join("")}</ul><div class="row"><span class="price">${vanaf(p)}</span><span class="acties"><button class="btn" type="button" data-bekijk="${p.id}">Bekijken</button>${p.v.filter(leverbaar).length === 1 ? `<button class="btn fill" type="button" data-snel="${p.id}" aria-label="${esc(p.n)} in mandje">+ Mandje</button>` : ""}</span></div></div></article>`;
const tekenKaarten = () => $$("[data-groep]").forEach(g => { const w = g.dataset.groep; g.innerHTML = P.filter(p => teKoop(p) && (w === "uitgelicht" ? p.f : p.g === w)).map(kaart).join("") || `<p class="note">Op dit moment niets te koop in deze groep.</p>`; });
tekenKaarten();

const dlg = $("#dlg"); let cur = null;
const staffelTekst = () => {
  if (!cur) return;
  const v = +($("input[name=var]:checked", dlg) || {value: 0}).value, q = Math.max(1, +$("#dq").value || 1), p25 = cur.v[v][2];
  const lever = !LIVE ? "" : cur.v[v][5] >= q ? " Op voorraad: binnen 1 werkdag verzonden." : " Wordt voor je geprint: binnen 3 werkdagen verzonden.";
  $("#dstaf").textContent = (p25 ? (q >= 25 ? `Staffelprijs: ${euro2(p25)} per stuk, samen ${euro2(p25 * q)}.` : `Vanaf 25 stuks ${euro2(p25)} per stuk.`) : `Samen ${euro2(cur.v[v][1] * q)}.`) + lever;
};
const open = id => {
  cur = vind(id); if (!cur) return;
  $("#di").src = cur.img; $("#di").alt = "CAD-render van " + cur.n; $("#dt").textContent = cur.n; $("#dd").textContent = cur.d;
  $("#ds").innerHTML = cur.k.map(k => `<li>${esc(k)}</li>`).join("");
  const eerste = eersteLeverbaar(cur);
  $("#dv").innerHTML = cur.v.map((v, i) => `<label><input type="radio" name="var" value="${i}"${i === eerste ? " checked" : ""}${leverbaar(v) ? "" : " disabled"}> ${esc(v[0])} · <b>${leverbaar(v) ? euro(v[1]) : "nu niet leverbaar"}</b></label>`).join("");
  $("#dv").hidden = cur.v.length < 2; $("#dq").value = 1; staffelTekst();
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
};
if (dlg) {
  $("#dx").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("input", staffelTekst);
  $("#dadd").addEventListener("click", () => {
    voegToe(cur.id, +($("input[name=var]:checked", dlg) || {value: 0}).value, Math.min(999, Math.max(1, Math.round(+$("#dq").value) || 1)));
    dlg.close();
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-bekijk]"); if (b) open(b.dataset.bekijk);
  const s = e.target.closest("[data-snel]"); if (s) voegToe(s.dataset.snel, eersteLeverbaar(vind(s.dataset.snel)), 1);
});

// ------------------------------------------------------------ mandjepagina
const mandEl = $("#mandje");
let verzending = "ophalen";
const berekenMandje = m => {
  const regels = m.map(r => { const p = vind(r.id), s = stukprijs(p, r.v, r.q); return {...r, p, s, bedrag: s * r.q}; });
  const sub = regels.reduce((a, r) => a + r.bedrag, 0);
  const zak = regels.filter(r => r.p.g === "Zakelijk").reduce((a, r) => a + r.q, 0);
  const opmaak = zak && zak < LOGO_GRATIS_VANAF ? LOGO_OPMAAK : 0;
  const brief = regels.every(r => r.p.b) && regels.reduce((a, r) => a + r.q, 0) <= 3;
  const verzendSoort = brief ? "brievenbus" : regels.some(r => GROOT.includes(r.p.id)) ? "pakket" : "klein";
  const tarief = POSTNL[verzendSoort];
  const verzendKost = verzending === "ophalen" || sub >= GRATIS_VANAF ? 0 : tarief[verzending];
  return {regels, sub, zak, opmaak, verzendSoort, verzendKost, totaal: sub + opmaak + verzendKost};
};
const tekenMandje = () => {
  const oud = {}; $$("#bestel [name]:not([type=radio])", mandEl).forEach(el => { oud[el.name] = el.value; });
  tekenMandje2();
  $$("#bestel [name]:not([type=radio])", mandEl).forEach(el => { if (oud[el.name]) el.value = oud[el.name]; });
  vulUitAccount($("#bestel", mandEl));
};
const tekenMandje2 = () => {
  const m = lees();
  if (!m.length) { mandEl.innerHTML = `<div class="leeg" style="grid-column:1/-1"><p><b>Je mandje is leeg.</b></p><p><a class="btn fill" href="thuis.html">Naar de producten</a></p></div>`; return; }
  const b = berekenMandje(m);
  mandEl.innerHTML = `<div class="regels">${b.regels.map((r, i) => `<div class="regel">
    <img src="${r.p.img}" alt="">
    <div><h3>${esc(r.p.n)}</h3><p class="sub">${esc(r.p.v[r.v][0])} · ${euro2(r.s)} per stuk${r.p.v[r.v][2] ? (r.q >= 25 ? " (staffelprijs)" : ` · vanaf 25 stuks ${euro2(r.p.v[r.v][2])}`) : ""}</p></div>
    <div class="r2"><span class="aantal"><button type="button" data-min="${i}" aria-label="Eén minder">−</button><input value="${r.q}" inputmode="numeric" data-q="${i}" aria-label="Aantal ${esc(r.p.n)}"><button type="button" data-plus="${i}" aria-label="Eén meer">+</button></span>
    <b style="min-width:84px;text-align:right">${euro2(r.bedrag)}</b><button class="weg" type="button" data-weg="${i}">Verwijderen</button></div></div>`).join("")}
    <p><a href="thuis.html">Verder winkelen</a></p></div>
  <div class="som">
    <div class="lijn"><span>Producten</span><b>${euro2(b.sub)}</b></div>
    ${b.zak ? `<div class="lijn"><span>Opmaak logo (eenmalig)${b.opmaak ? "" : " · gratis vanaf 50 stuks"}</span><b>${b.opmaak ? euro2(b.opmaak) : "gratis"}</b></div>` : ""}
    <fieldset><legend>Bezorgen of ophalen</legend>
     <label class="r"><input type="radio" name="bez" value="ophalen"${verzending === "ophalen" ? " checked" : ""}> Ophalen in Overijssel · gratis</label>
     ${b.verzendSoort === "brievenbus"
       ? `<label class="r"><input type="radio" name="bez" value="thuis"${verzending !== "ophalen" ? " checked" : ""}> PostNL brievenbuspakje · ${b.sub >= GRATIS_VANAF ? "gratis" : euro2(POSTNL.brievenbus.thuis)}</label>`
       : `<label class="r"><input type="radio" name="bez" value="thuis"${verzending === "thuis" ? " checked" : ""}> PostNL ${SOORT_NAAM[b.verzendSoort]}, thuisbezorgd · ${b.sub >= GRATIS_VANAF ? "gratis" : euro2(POSTNL[b.verzendSoort].thuis)}</label>
     <label class="r"><input type="radio" name="bez" value="punt"${verzending === "punt" ? " checked" : ""}> PostNL ${SOORT_NAAM[b.verzendSoort]}, ophalen bij PostNL-punt · ${b.sub >= GRATIS_VANAF ? "gratis" : euro2(POSTNL[b.verzendSoort].punt)}</label>`}
     ${b.sub < GRATIS_VANAF ? `<span class="note" style="margin:0">Gratis verzending vanaf ${euro(GRATIS_VANAF)}: nog ${euro2(GRATIS_VANAF - b.sub)}. Tarieven van PostNL.</span>` : ""}
    </fieldset>
    <div class="lijn totaal"><span>Totaal</span><span>${euro2(b.totaal)}</span></div>
    <p class="note" style="margin:0">Incl. btw (vrijgesteld via KOR). Zakelijke producten met jouw logo: eerst een proefstuk ter goedkeuring.</p>
    <form id="bestel" novalidate>
     <div class="two"><label>Naam<input name="naam" autocomplete="name" required></label><label>E-mail<input name="email" type="email" autocomplete="email" required></label></div>
     ${verzending !== "ophalen" ? `<label>${verzending === "punt" ? "Je adres (voor het dichtstbijzijnde PostNL-punt)" : "Bezorgadres"}<textarea name="adres" autocomplete="street-address" style="min-height:80px" placeholder="Straat en huisnummer, postcode en plaats"></textarea></label>` : ""}
     <label>Telefoon <span style="font-weight:400;color:var(--soft)">(niet verplicht)</span><input name="telefoon" type="tel" autocomplete="tel"></label>
     ${ACC && ACC.ingelogd && !ACC.adres && verzending !== "ophalen" ? `<label class="r"><input type="checkbox" name="onthoud" value="1" checked> Adres onthouden in mijn account</label>` : ""}
     ${LIVE && !(ACC && ACC.ingelogd) ? `<p class="note" style="margin:0">Heb je een account? <a href="account.html">Log in</a> en je gegevens staan er al. Volg daarna je bestelling online.</p>` : ""}
     <label>Opmerking <span style="font-weight:400;color:var(--soft)">(bijv. kleur of logo)</span><textarea name="opm" style="min-height:70px"></textarea></label>
     <label class="honing" aria-hidden="true">Laat leeg<input name="website" tabindex="-1" autocomplete="off"></label>
     ${ONLINE ? `<fieldset class="betaal"><legend>Betalen</legend>
       <label class="r"><input type="radio" name="betaal" value="online"${betaalKeuze === "online" ? " checked" : ""}> Nu online betalen (iDEAL e.d.)</label>
       <label class="r"><input type="radio" name="betaal" value="overmaken"${betaalKeuze === "overmaken" ? " checked" : ""}> Later overmaken (gegevens in je bevestiging)</label>
       ${MOLLIE_TEST ? `<span class="note" style="margin:0">Testmodus: er wordt niet echt betaald.</span>` : ""}</fieldset>` : ""}
     <button class="btn fill" type="submit">${ONLINE && betaalKeuze === "online" ? "Bestellen en betalen" : "Bestelling plaatsen"}</button>
     <div class="ok" role="status"></div>
    </form>
  </div>`;
};
if (mandEl) {
  tekenMandje();
  mandEl.addEventListener("click", e => {
    const m = lees(), d = e.target.dataset;
    if (d.plus !== undefined) m[+d.plus].q = Math.min(999, m[+d.plus].q + 1);
    else if (d.min !== undefined) { m[+d.min].q -= 1; if (m[+d.min].q < 1) m.splice(+d.min, 1); }
    else if (d.weg !== undefined) m.splice(+d.weg, 1);
    else return;
    bewaar(m); tekenMandje();
  });
  mandEl.addEventListener("change", e => {
    if (e.target.name === "bez") { verzending = e.target.value; tekenMandje(); return; }
    if (e.target.dataset.q !== undefined) { const m = lees(), q = Math.round(+e.target.value); if (q >= 1) m[+e.target.dataset.q].q = Math.min(999, q); else m.splice(+e.target.dataset.q, 1); bewaar(m); tekenMandje(); }
  });
  mandEl.addEventListener("submit", e => {
    e.preventDefault(); const f = e.target, ok = $(".ok", f), naam = f.naam.value.trim(), mail = f.email.value.trim();
    ok.style.display = "block";
    if (!naam || !/^\S+@\S+\.\S+$/.test(mail)) { ok.textContent = "Vul je naam en een geldig e-mailadres in."; return; }
    if (f.adres && !f.adres.value.trim()) { ok.textContent = "Vul je bezorgadres in, of kies ophalen."; return; }
    const b = berekenMandje(lees());
    if (!LIVE) { ok.textContent = `Dank je, ${naam}. Dit is een voorbeeldsite: je bestelling van ${euro2(b.totaal)} is niet echt geplaatst en er is niets betaald.`; return; }
    const knop = $("button[type=submit]", f); knop.disabled = true; ok.textContent = "Bezig met versturen…";
    stuur("api/bestelling", {naam, email: mail, telefoon: f.telefoon.value, adres: f.adres ? f.adres.value : "", levering: verzending,
      opmerking: f.opm.value, website: f.website.value, onthoud: !!(f.onthoud && f.onthoud.checked),
      betaalwijze: ONLINE ? betaalKeuze : "overmaken", regels: b.regels.map(r => ({bron: r.p.v[r.v][3], aantal: r.q}))})
      .then(d => {
        bewaar([]);
        if (d.betalen) { ok.textContent = "Je gaat naar de betaalpagina…"; location.href = d.betalen; return; }
        mandEl.innerHTML = `<div class="leeg" style="grid-column:1/-1" role="status"><p><b>Dank je, ${esc(naam)}! Je bestelling ${esc(d.nummer)} is binnen.</b></p>
          ${d.betaal_fout ? `<p class="melding">${esc(d.betaal_fout)} <a href="betaald.html#${esc(d.nummer)}.${esc(d.token)}">Later online betalen</a></p>` : ""}
          <p>Totaal ${euro2(d.totaal)}. Je krijgt binnen 1 werkdag een bevestiging met de betaalgegevens op ${esc(ACC && ACC.ingelogd ? ACC.email : mail)}. ${ACC && ACC.ingelogd ? `Je volgt je bestelling in <a href="account.html">je account</a>.` : "Bewaar je bestelnummer."}</p>
          <p><a class="btn" href="index.html">Terug naar de voorpagina</a></p></div>`;
        mandEl.scrollIntoView();
      })
      .catch(err => { ok.textContent = err.message; knop.disabled = false; });
  });
}
toonTeller();
window.addEventListener("storage", () => { toonTeller(); if (mandEl) tekenMandje(); });

// ------------------------------------------------------------ rekenhulpen
const printStuk = (gram, ppg, aantal) => {                // centen per stuk
  const min = 8 + gram * 2.4, filament = gram * ppg, machine = min / 60 * R.machine;
  const opslag = (filament + machine) * R.mislukt / 100, arbeid = (aantal >= 10 ? 3 : 10) / 60 * R.uurloon;
  let prijs = Math.ceil((filament + machine + opslag + arbeid) / (1 - R.marge / 100) / 5) * 5;
  if (prijs * aantal < R.min) prijs = Math.ceil(R.min / aantal);
  return {prijs, min};
};
const duurTekst = m => m >= 60 ? `${Math.floor(m / 60)} u ${Math.round(m % 60) ? Math.round(m % 60) + " min" : ""}` : `${Math.round(m)} min`;
const uitkomst = (el, totaal, rijen, tekst, soort) => {
  const net = c => c < 10000 ? Math.round(c / 100) * 100 : Math.round(c / 500) * 500;   // hele euro's, boven € 100 per € 5
  const laag = net(totaal * 0.85), hoog = Math.max(net(totaal * 1.2), laag + 100);
  el.innerHTML = `<p class="klein">Richtprijs</p><div class="groot">${euro2(totaal)}</div>
    <p class="klein">Meestal tussen ${euro(laag)} en ${euro(hoog)}. De vaste prijs hoor je na je aanvraag.</p>
    <table><tbody>${rijen.map(([a, b]) => `<tr><td>${a}</td><td class="n">${b}</td></tr>`).join("")}</tbody></table>
    <button class="btn" type="button" data-gebruik="${soort}">Aanvragen met deze berekening</button>`;
  el.dataset.tekst = tekst + ` Richtprijs ${euro2(totaal)}.`;
};
const rekenPrint = f => {
  const uren = +f.ontwerp.value, gram = +f.grootte.value * +f.sterkte.value, ppg = +f.materiaal.value;
  const aantal = Math.min(500, Math.max(1, Math.round(+f.aantal.value) || 1));
  const {prijs, min} = printStuk(gram, ppg, aantal), ontwerp = uren * R.ontwerp, totaal = ontwerp + prijs * aantal;
  const mat = f.materiaal.selectedOptions[0].text.split(" ")[0];
  const rijen = [];
  if (uren) rijen.push([`Ontwerpen (± ${String(uren).replace(".", ",")} u, eenmalig)`, euro2(ontwerp)]);
  rijen.push([`Printen: ${aantal} × ${euro2(prijs)} (${mat}, ± ${Math.round(gram)} g, ± ${duurTekst(min)})`, euro2(prijs * aantal)]);
  if (aantal >= 10) rijen.push(["Seriekorting op het werk vanaf 10 stuks", "verwerkt"]);
  uitkomst($("[data-uit=print]"), totaal, rijen,
    `Print op maat: ${f.grootte.selectedOptions[0].text}, ${f.sterkte.selectedOptions[0].text.toLowerCase()}, ${mat}, ${aantal} stuks, ${uren ? `ontwerp ± ${String(uren).replace(".", ",")} u` : "eigen 3D-bestand"}.`, "print");
};
const SCAN_MIN = {klein: 45, middel: 75, groot: 150}, CAD_U = {klein: [1.5, 2, 3], middel: [2, 3, 4.5], groot: [3, 4.5, 7]};
const PRINT_G = {klein: 40, middel: 150, groot: 350};
const rekenScan = f => {
  const g = f.grootte.value, vorm = +f.vorm.value, wat = f.wat.value, idx = vorm < 1.2 ? 0 : vorm < 1.5 ? 1 : 2;
  $("[data-bij-print]", f).hidden = wat !== "print";
  const scanMin = Math.ceil(SCAN_MIN[g] * vorm / 15) * 15, scan = scanMin / 60 * R.scan;
  const rijen = [[`Scannen (± ${duurTekst(scanMin)})`, euro2(scan)]];
  let totaal = scan, cad = 0;
  if (wat !== "scan") {
    cad = CAD_U[g][idx] * R.ontwerp;
    const opMinimum = scan + cad < 13500;
    if (opMinimum) cad = 13500 - scan;                     // scan + CAD vanaf € 135
    rijen.push([`Natekenen in CAD (± ${String(CAD_U[g][idx]).replace(".", ",")} u${opMinimum ? "; scan + CAD samen minimaal € 135" : ""})`, euro2(cad)]); totaal += cad;
  }
  let tekstPrint = "";
  if (wat === "print") {
    const aantal = Math.min(100, Math.max(1, Math.round(+f.aantal.value) || 1)), {prijs} = printStuk(PRINT_G[g], +f.materiaal.value, aantal);
    const mat = f.materiaal.selectedOptions[0].text.split(" ")[0];
    rijen.push([`Printen: ${aantal} × ${euro2(prijs)} (${mat})`, euro2(prijs * aantal)]); totaal += prijs * aantal;
    tekstPrint = `, ${aantal} print(s) in ${mat}`;
  }
  const loc = +f.locatie.value;
  if (loc) { rijen.push(["Voorrijden", euro2(loc)]); totaal += loc; }
  uitkomst($("[data-uit=scan]"), totaal, rijen,
    `Scan: ${f.grootte.selectedOptions[0].text}, ${f.vorm.selectedOptions[0].text.toLowerCase()}, ${f.wat.value === "scan" ? "alleen scanbestand" : f.wat.value === "cad" ? "scan + CAD" : "scan + CAD + print"}${tekstPrint}, ${f.locatie.selectedOptions[0].text.toLowerCase()}.`, "scan");
};
$$("form[data-calc]").forEach(f => {
  const reken = () => (f.dataset.calc === "print" ? rekenPrint : rekenScan)(f);
  f.addEventListener("input", reken); f.addEventListener("change", reken); f.addEventListener("submit", e => e.preventDefault()); reken();
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-gebruik]"); if (!b) return;
  const tekst = $(`[data-uit=${b.dataset.gebruik}]`).dataset.tekst, f = $("form.aanvraag");
  if (!f) return;
  f.berekening.value = tekst; const p = $("[data-berekening]", f); p.hidden = false; p.textContent = "Meegestuurd: " + tekst;
  $("#contact").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); f.naam.focus({preventScroll: true});
});
$$("form.aanvraag").forEach(f => f.addEventListener("submit", e => {
  e.preventDefault(); const ok = $(".ok", f), naam = f.naam.value.trim(), mail = f.email.value.trim();
  ok.style.display = "block";
  if (!naam || !/^\S+@\S+\.\S+$/.test(mail)) { ok.textContent = "Vul je naam en een geldig e-mailadres in."; return; }
  const wat = f.dataset.soort === "contact" ? "bericht" : "aanvraag";
  if (!LIVE) { ok.textContent = `Dank je, ${naam}. Dit is een voorbeeldsite: je ${wat} is niet echt verzonden.`; return; }
  if (!f.bericht.value.trim() && !f.berekening.value) { ok.textContent = "Schrijf kort wat je zoekt."; return; }
  const knop = $("button[type=submit]", f); knop.disabled = true; ok.textContent = "Bezig met versturen…";
  stuur("api/aanvraag", {soort: f.dataset.soort, naam, email: mail, bericht: f.bericht.value, berekening: f.berekening.value, website: f.website.value})
    .then(d => { f.reset(); vulUitAccount(f); const p = $("[data-berekening]", f); if (p) p.hidden = true;
      ok.textContent = `Dank je, ${naam}! Je ${wat} (${d.nummer}) is binnen. Je hoort binnen 2 werkdagen van me op ${mail}.`; })
    .catch(err => { ok.textContent = err.message; })
    .finally(() => { knop.disabled = false; });
}));

// ------------------------------------------------------------ winkelserver: prijzen en voorraad uit de administratie
function stuur(pad, data) {
  return fetch(pad, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(data)})
    .catch(() => { throw new Error("Versturen lukte niet. Controleer je verbinding en probeer het opnieuw."); })
    .then(r => r.json().catch(() => ({})).then(d => { if (!r.ok) throw new Error(d.fout || "Er ging iets mis. Probeer het later opnieuw."); return d; }));
}
fetch("api/catalogus", {cache: "no-store"}).then(r => r.ok ? r.json() : null).then(d => {
  if (!d || !d.producten) return;
  P.forEach(p => p.v.forEach(v => {
    const c = d.producten[v[3]];
    if (!c) { v[4] = true; return; }
    v[1] = c.prijs; v[2] = c.prijs_25; v[4] = !c.actief; v[5] = c.voorraad;
  }));
  if (d.postnl) POSTNL = d.postnl;
  if (d.gratis_vanaf) GRATIS_VANAF = d.gratis_vanaf;
  ONLINE = !!d.online_betalen; MOLLIE_TEST = !!d.mollie_test;
  if (d.producten["logo-opmaak"]) LOGO_OPMAAK = d.producten["logo-opmaak"].prijs;
  LIVE = true;
  const demo = $("#demo"); if (demo) demo.textContent = "Testwinkel: bestellingen en aanvragen komen echt in de administratie, maar er wordt nog niets geleverd of betaald.";
  tekenKaarten(); toonTeller(); if (mandEl) tekenMandje();
  laadAccount();
}).catch(() => {});

// ------------------------------------------------------------ klantaccount (alleen met de winkelserver erachter)
function haal(pad) {
  return fetch(pad, {cache: "no-store"}).then(r => r.json().then(d => { if (!r.ok) throw new Error(d.fout || "Er ging iets mis."); return d; }));
}
function vulUitAccount(f) {
  if (!f || !ACC || !ACC.ingelogd) return;
  const zet = (naam, waarde) => { if (f[naam] && !f[naam].value && waarde) f[naam].value = waarde; };
  zet("naam", ACC.naam); zet("telefoon", ACC.telefoon); zet("adres", ACC.adres);
  if (f.email) { f.email.value = ACC.email; f.email.readOnly = true; f.email.title = "Het e-mailadres van je account"; }
}
function laadAccount() {
  return haal("api/account").then(d => {
    ACC = d;
    const a = $("#acc");
    if (a) { a.hidden = false; a.textContent = d.ingelogd ? "Mijn account" : "Inloggen"; if (location.pathname.endsWith("account.html")) a.setAttribute("aria-current", "page"); }
    if (mandEl) tekenMandje();
    $$("form.aanvraag").forEach(vulUitAccount);
    if (accEl) tekenAccount();
  }).catch(() => {});
}

const accEl = $("#account");
let accTab = "bestellingen";
const formData = f => Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, typeof v === "string" ? v : ""]));
const regelsTabel = (regels, totaal, extra = "") => `<table><tbody>${regels.map(r => `<tr><td>${String(r.aantal).replace(".", ",")} × ${esc(r.naam || r.omschrijving)}</td><td class="n">${euro2(Math.round(r.prijs * r.aantal))}</td></tr>`).join("")}
  <tr><td><b>Totaal</b>${extra ? ` <small>${esc(extra)}</small>` : ""}</td><td class="n"><b>${euro2(totaal)}</b></td></tr></tbody></table>`;
const datumNl = t => t ? new Date(t.replace(" ", "T")).toLocaleDateString("nl-NL", {day: "numeric", month: "long", year: "numeric"}) : "";
const stipKlasse = s => ({geleverd: "goed", klaar: "goed", geannuleerd: "weg", akkoord: "goed", afgewezen: "weg"}[s] || "");

function tekenAccount(bericht) {
  if (!LIVE) { accEl.innerHTML = `<p class="leeg">Accounts werken alleen in de echte winkel, niet op deze voorbeeldsite.</p>`; return; }
  const h = location.hash;
  if (h.startsWith("#bevestig=")) {
    const t = h.slice(10); history.replaceState(null, "", location.pathname);
    stuur("api/account/bevestig", {token: t}).then(() => laadAccount().then(() => tekenAccount("Je e-mailadres is bevestigd. Je eerdere bestellingen met dit adres staan nu ook in je account.")))
      .catch(e => tekenAccount(e.message));
    return;
  }
  if (h.startsWith("#betaald=")) {
    const nr = h.slice(9); history.replaceState(null, "", location.pathname);
    haal("api/betaling/" + encodeURIComponent(nr)).then(d => laadAccount().then(() => tekenAccount(
      d.status === "paid" ? `Dank je! Je betaling voor ${nr} is binnen.` :
      ["open", "pending", "authorized"].includes(d.status) ? `Je betaling voor ${nr} is nog niet bevestigd. Kijk over een paar minuten nog eens.` :
      `Je betaling voor ${nr} is niet gelukt of afgebroken. Je kunt het opnieuw proberen.`))).catch(e => tekenAccount(e.message));
    return;
  }
  if (h.startsWith("#herstel=")) {
    accEl.innerHTML = `<div class="accgrid"><div class="vak"><h2>Nieuw wachtwoord kiezen</h2>
      <form id="f-herstel" novalidate><label>Nieuw wachtwoord <small>(minstens 10 tekens)</small><input name="nieuw" type="password" autocomplete="new-password" minlength="10" required></label>
      <button class="btn fill" type="submit">Opslaan en inloggen</button><div class="ok" role="status"></div></form></div></div>`;
    return;
  }
  const melding = bericht ? `<p class="melding" role="status">${esc(bericht)}</p>` : "";
  if (!ACC || !ACC.ingelogd) {
    accEl.innerHTML = `${melding}<div class="accgrid">
     <div class="vak"><h2>Inloggen</h2>
      <form id="f-in" novalidate><label>E-mail<input name="email" type="email" autocomplete="email" required></label>
       <label>Wachtwoord<input name="wachtwoord" type="password" autocomplete="current-password" required></label>
       <button class="btn fill" type="submit">Inloggen</button><div class="ok" role="status"></div></form>
      <details><summary>Wachtwoord vergeten?</summary>
       <form id="f-vergeten" novalidate style="margin-top:10px"><label>Je e-mailadres<input name="email" type="email" autocomplete="email" required></label>
        <button class="btn" type="submit">Stuur een link</button><div class="ok" role="status"></div></form></details></div>
     <div class="vak"><h2>Account maken</h2>
      <p style="margin:0">Met een account zie je je bestellingen en track &amp; trace, volg je je aanvragen en offertes, en bestel je met één klik opnieuw. Je adres hoef je maar één keer in te vullen.</p>
      <form id="f-nieuw" novalidate><label>Naam<input name="naam" autocomplete="name" required></label>
       <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
       <label>Wachtwoord <small>(minstens 10 tekens)</small><input name="wachtwoord" type="password" autocomplete="new-password" minlength="10" required></label>
       <label class="honing" aria-hidden="true">Laat leeg<input name="website" tabindex="-1" autocomplete="off"></label>
       <button class="btn fill" type="submit">Account maken</button><div class="ok" role="status"></div></form></div></div>`;
    return;
  }
  const A = ACC, tab = (id, naam, n) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${accTab === id}">${naam}${n ? ` (${n})` : ""}</button>`;
  let inhoud = "";
  if (accTab === "bestellingen") {
    inhoud = A.bestellingen.length ? A.bestellingen.map(b => `<article class="bestelling">
      <div class="kop"><h3 style="margin:0">${esc(b.nummer)}</h3><span class="stip ${stipKlasse(b.status)}">${esc(b.status_tekst)}</span></div>
      <p class="note" style="margin:0">Besteld op ${datumNl(b.tijd)} · ${b.levering === "ophalen" ? "ophalen" : "verzenden met PostNL"}</p>
      ${regelsTabel(b.regels, b.totaal)}
      ${b.track ? `<p style="margin:0">Track &amp; trace: <a href="${esc(b.track_link)}" target="_blank" rel="noopener noreferrer">${esc(b.track)}</a></p>` : ""}
      <p style="margin:0">${b.betaald ? `<span class="stip goed">Betaald</span> ` : ""}${b.kan_betalen ? `<button class="btn fill" type="button" data-betaal="${esc(b.nummer)}">Nu online betalen</button> ` : ""}<button class="btn" type="button" data-opnieuw="${esc(b.nummer)}">Opnieuw bestellen</button></p></article>`).join("")
      : `<p class="leeg">Nog geen bestellingen. <a href="thuis.html">Naar de producten</a></p>`;
  } else if (accTab === "aanvragen") {
    inhoud = A.aanvragen.length ? A.aanvragen.map(r => {
      const o = r.offerte;
      return `<article class="bestelling"><div class="kop"><h3 style="margin:0">${esc(r.soort)} · ${esc(r.nummer)}</h3>
        <span class="stip ${o ? stipKlasse(o.akkoord ? "akkoord" : o.status) : ""}">${!o ? "Offerte volgt" : o.akkoord ? "Akkoord gegeven" : {verstuurd: "Offerte klaar", akkoord: "Akkoord", afgewezen: "Afgewezen"}[o.status]}</span></div>
        <p class="note" style="margin:0">Aangevraagd op ${datumNl(r.tijd)}</p>
        ${r.berekening ? `<p style="margin:0"><small>${esc(r.berekening)}</small></p>` : ""}${r.bericht ? `<p style="margin:0;white-space:pre-line">${esc(r.bericht)}</p>` : ""}
        ${o ? `<h4 style="margin:8px 0 0">Offerte ${esc(o.nummer)}</h4>${regelsTabel(o.regels, o.totaal, o.btw_tekst)}
          <p class="note" style="margin:0">Geldig tot ${datumNl(o.geldig_tot)}${o.levertijd ? ` · levertijd ${esc(o.levertijd)}` : ""}</p>
          ${o.kan_akkoord ? `<p style="margin:0"><button class="btn fill" type="button" data-akkoord="${esc(r.nummer)}">Akkoord, maak het maar</button></p>` : ""}
          ${o.akkoord ? `<p style="margin:0">Je gaf akkoord op ${datumNl(o.akkoord)}. Ik ga aan de slag en laat je weten wanneer het klaar is.</p>` : ""}
          ${o.betaald ? `<p style="margin:0"><span class="stip goed">Betaald</span> op ${datumNl(o.betaald)}</p>` : o.kan_betalen ? `<p style="margin:0"><button class="btn fill" type="button" data-betaal="${esc(r.nummer)}">Nu online betalen (${euro2(o.totaal)})</button> <small>of later overmaken na de factuur</small></p>` : ""}` : ""}
        </article>`;
    }).join("") : `<p class="leeg">Nog geen aanvragen. Bereken een prijs bij <a href="op-maat.html">Op maat</a> of <a href="scan.html">Scan</a>.</p>`;
  } else {
    inhoud = `<div class="accgrid">
     <div class="vak"><h2>Mijn gegevens</h2><form id="f-gegevens" novalidate>
      <label>Naam<input name="naam" autocomplete="name" value="${esc(A.naam)}" required></label>
      <label>E-mail<input value="${esc(A.email)}" readonly></label>
      <label>Telefoon<input name="telefoon" type="tel" autocomplete="tel" value="${esc(A.telefoon)}"></label>
      <label>Adres<textarea name="adres" autocomplete="street-address" style="min-height:80px" placeholder="Straat en huisnummer, postcode en plaats">${esc(A.adres)}</textarea></label>
      <label>Bedrijf <small>(niet verplicht)</small><input name="bedrijf" autocomplete="organization" value="${esc(A.bedrijf)}"></label>
      <div class="two"><label>KvK-nummer<input name="kvk" value="${esc(A.kvk)}"></label><label>Btw-nummer<input name="btw" value="${esc(A.btw)}"></label></div>
      <button class="btn fill" type="submit">Opslaan</button><div class="ok" role="status"></div></form></div>
     <div class="vak"><h2>Wachtwoord wijzigen</h2><form id="f-wachtwoord" novalidate>
      <label>Huidig wachtwoord<input name="oud" type="password" autocomplete="current-password" required></label>
      <label>Nieuw wachtwoord <small>(minstens 10 tekens)</small><input name="nieuw" type="password" autocomplete="new-password" minlength="10" required></label>
      <button class="btn" type="submit">Wijzigen</button><div class="ok" role="status"></div></form>
      <p class="note" style="margin:0">Na het wijzigen word je op je andere apparaten uitgelogd.</p>
      <h2 style="margin-top:12px">Account verwijderen</h2>
      <details><summary>Mijn account en gegevens verwijderen</summary><form id="f-verwijder" novalidate style="margin-top:10px">
       <p style="margin:0">Je account, je gegevens en je bestelgeschiedenis op de site worden gewist. Facturen bewaar ik wel, want dat moet wettelijk (7 jaar).</p>
       <label>Wachtwoord ter bevestiging<input name="wachtwoord" type="password" autocomplete="current-password" required></label>
       <button class="btn" type="submit" style="border-color:var(--red2);color:var(--red2)">Definitief verwijderen</button><div class="ok" role="status"></div></form></details></div></div>`;
  }
  accEl.innerHTML = `${melding}
    ${A.bevestigd ? "" : `<p class="melding">Bevestig je e-mailadres met de link in je mail; daarna zie je ook eerdere bestellingen met ${esc(A.email)}. <button class="btn" type="button" data-opnieuw-bevestig>Stuur de mail opnieuw</button></p>`}
    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><p style="margin:0">Ingelogd als <b>${esc(A.naam)}</b> (${esc(A.email)})</p><button class="btn" type="button" data-uitloggen>Uitloggen</button></div>
    <div class="tabs" role="tablist">${tab("bestellingen", "Bestellingen", A.bestellingen.length)}${tab("aanvragen", "Aanvragen en offertes", A.aanvragen.length)}${tab("gegevens", "Gegevens")}</div>
    <div style="display:grid;gap:16px">${inhoud}</div>`;
}

function opnieuwBestellen(nummer) {
  const b = ACC.bestellingen.find(x => x.nummer === nummer); if (!b) return;
  const m = lees(), mis = [];
  b.regels.forEach(r => {
    if (!r.bron || r.bron === "logo-opmaak") return;
    const p = P.find(x => x.v.some(v => v[3] === r.bron)), vi = p ? p.v.findIndex(v => v[3] === r.bron) : -1;
    if (!p || !leverbaar(p.v[vi])) { mis.push(r.naam); return; }
    const al = m.find(x => x.id === p.id && x.v === vi);
    if (al) al.q = Math.min(999, al.q + r.aantal); else m.push({id: p.id, v: vi, q: r.aantal});
  });
  bewaar(m);
  if (mis.length) alert("Niet meer te koop, dus niet in je mandje gezet: " + mis.join(", "));
  location.href = "mandje.html";
}

if (accEl) {
  accEl.addEventListener("click", e => {
    const t = e.target.closest("[data-tab]"); if (t) { accTab = t.dataset.tab; tekenAccount(); return; }
    const o = e.target.closest("[data-opnieuw]"); if (o) { opnieuwBestellen(o.dataset.opnieuw); return; }
    const bt = e.target.closest("[data-betaal]");
    if (bt) { bt.disabled = true; stuur("api/betalen", {nummer: bt.dataset.betaal}).then(d => { location.href = d.betalen; })
      .catch(err => { bt.disabled = false; tekenAccount(err.message); }); return; }
    if (e.target.closest("[data-uitloggen]")) { stuur("api/account/uitloggen", {}).then(laadAccount); return; }
    if (e.target.closest("[data-opnieuw-bevestig]")) { stuur("api/account/bevestig-opnieuw", {}).then(() => tekenAccount("Er is een nieuwe bevestigingsmail onderweg.")).catch(err => tekenAccount(err.message)); return; }
    const a = e.target.closest("[data-akkoord]");
    if (a && confirm("Ga je akkoord met deze offerte? Dan ga ik voor je aan de slag.")) {
      a.disabled = true;
      stuur("api/account/akkoord", {nummer: a.dataset.akkoord}).then(() => laadAccount().then(() => tekenAccount("Dank je! Je akkoord is binnen.")))
        .catch(err => { a.disabled = false; tekenAccount(err.message); });
    }
  });
  accEl.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, ok = $(".ok", f), d = formData(f), knop = $("button[type=submit]", f);
    const acties = {
      "f-in": () => stuur("api/account/inloggen", d).then(() => laadAccount()),
      "f-nieuw": () => stuur("api/account/registreer", d).then(() => laadAccount().then(() => tekenAccount("Welkom! Je account is gemaakt. Bevestig nog even je e-mailadres met de link in je mail."))),
      "f-vergeten": () => stuur("api/account/vergeten", d).then(() => { ok.textContent = "Als er een account met dit e-mailadres is, staat er een mail met een link onderweg."; }),
      "f-herstel": () => stuur("api/account/herstel", {token: location.hash.slice(9), nieuw: d.nieuw}).then(() => { history.replaceState(null, "", location.pathname); return laadAccount().then(() => tekenAccount("Je nieuwe wachtwoord is opgeslagen en je bent ingelogd.")); }),
      "f-gegevens": () => stuur("api/account/gegevens", d).then(() => laadAccount().then(() => tekenAccount("Je gegevens zijn opgeslagen."))),
      "f-wachtwoord": () => stuur("api/account/wachtwoord", d).then(() => { f.reset(); ok.textContent = "Je wachtwoord is gewijzigd."; }),
      "f-verwijder": () => stuur("api/account/verwijder", d).then(() => laadAccount().then(() => tekenAccount("Je account is verwijderd."))),
    };
    if (!acties[f.id]) return;
    if (f.id === "f-verwijder" && !confirm("Weet je het zeker? Dit kan niet ongedaan worden.")) return;
    knop.disabled = true; ok.textContent = "Even geduld…";
    acties[f.id]().catch(err => { ok.textContent = err.message; }).finally(() => { if (document.contains(knop)) knop.disabled = false; });
  });
  if (!LIVE) setTimeout(() => { if (!LIVE) tekenAccount(); }, 2500);
}

// ------------------------------------------------------------ terug van de betaalpagina (betaald.html#W-2026-0001.token)
const betEl = $("#betaling");
if (betEl) {
  const [nummer, token] = decodeURIComponent(location.hash.slice(1)).split(".");
  let pogingen = 0;
  const toon = (html) => { betEl.innerHTML = html; };
  const kijk = () => {
    if (!nummer || !token) { toon(`<p class="leeg">Deze link is niet compleet. Gebruik de link uit je bevestigingsmail, of kijk in <a href="account.html">je account</a>.</p>`); return; }
    haal(`api/betaling/${encodeURIComponent(nummer)}?t=${encodeURIComponent(token)}`).then(d => {
      if (d.status === "paid") {
        toon(`<div class="leeg" role="status"><p><b>Dank je! Je betaling voor bestelling ${esc(nummer)} is binnen.</b></p>
          <p>Totaal ${euro2(d.totaal)}. Je krijgt een bevestiging per mail. Ik ga ermee aan de slag.</p><p><a class="btn" href="index.html">Terug naar de voorpagina</a></p></div>`);
      } else if (["open", "pending", "authorized"].includes(d.status) && pogingen++ < 5) {
        toon(`<p class="leeg" role="status">Even kijken of je betaling voor ${esc(nummer)} binnen is…</p>`);
        setTimeout(kijk, 3000);
      } else if (["open", "pending", "authorized"].includes(d.status)) {
        toon(`<div class="leeg" role="status"><p><b>Je betaling voor ${esc(nummer)} is nog niet bevestigd.</b></p>
          <p>Soms duurt dat even. Je krijgt een mail zodra hij binnen is. Ververs deze pagina later nog eens.</p></div>`);
      } else {
        toon(`<div class="leeg" role="status"><p><b>${d.status === "geen" ? `Bestelling ${esc(nummer)} is nog niet betaald.` : `Je betaling voor ${esc(nummer)} is niet gelukt of afgebroken.`}</b></p>
          <p>Totaal ${euro2(d.totaal)}. ${d.kan_opnieuw ? "Probeer het opnieuw, of maak het bedrag over met de gegevens uit je bevestigingsmail." : "Maak het bedrag over met de gegevens uit je bevestigingsmail."}</p>
          ${d.kan_opnieuw && d.status_bestelling !== "geannuleerd" ? `<p><button class="btn fill" type="button" id="opnieuw-betalen">Online betalen</button></p><p class="ok" role="status"></p>` : ""}</div>`);
        const knop = $("#opnieuw-betalen");
        if (knop) knop.addEventListener("click", () => {
          knop.disabled = true;
          stuur("api/betalen", {nummer, token}).then(r => { location.href = r.betalen; })
            .catch(err => { knop.disabled = false; const m = $(".ok", betEl); m.style.display = "block"; m.textContent = err.message; });
        });
      }
    }).catch(err => toon(`<p class="leeg">${esc(err.message === "Niet gevonden." ? "Deze bestelling is niet gevonden. Gebruik de link uit je bevestigingsmail." : err.message)}</p>`));
  };
  kijk();
}

// betaalkeuze in het mandje onthouden bij het opnieuw tekenen
document.addEventListener("change", e => {
  if (e.target.name === "betaal") { betaalKeuze = e.target.value; const k = $("#bestel button[type=submit]"); if (k) k.textContent = betaalKeuze === "online" ? "Bestellen en betalen" : "Bestelling plaatsen"; }
});
})();
