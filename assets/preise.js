(() => {
"use strict";
const root=document.querySelector("#preise");
const get=id=>document.getElementById(id);
const euro=n=>n.toLocaleString("de-DE",{maximumFractionDigits:2})+" €";
const range=([a,b])=>a===b?euro(a):euro(a)+" – "+euro(b);
const plus=(a,b)=>a.map((v,i)=>v+b[i]);
const times=(a,q)=>a.map(v=>v*q);
const qty=["Fläche (m²)",2000], hours=["Stunden je Person",12], team=["Personen",["1","2","3","4"]];
const layers=["Beplankung",["Einlagig","Zweilagig"]];
const finish=["Oberfläche",["Q2 · Standard","Q3 · Fein","Q4 · Sehr glatt"]];
const height=["Raumhöhe",["Bis 3 m","Über 3 m"]];
const insulation=["Mineralwolle",["Mit Dämmung","Ohne Dämmung"]];
const load=["Zugang",["Ebenerdig / Aufzug","Treppe · 1.–2. OG","Treppe · ab 3. OG"]];
const dry="trockenbau";
const pcs=["Anzahl",100], length=["Gesamtlänge (m)",500];
const supply=["Material",["Von Ihnen gestellt","G&T · Preis auf Anfrage"]];
const removal=["Altteil",["Kein Ausbau","Ausbau und Entsorgung"]];
const fit=["Öffnung",["Passendes Standardmaß","Anpassung / Sondermaß"]];
const flooring=["Bodenbelag",["Vom Kunden gestellt","G&T · Standardqualität","G&T · Premiumqualität"]];
const prep=["Untergrund",["Verlegereif","Schleifen und grundieren","Grundieren und spachteln bis 3 mm","Unklar / größere Unebenheiten"]];
const mat=["Trittschalldämmung",["Integriert oder gestellt","Passende Unterlage von G&T","Noch zu prüfen"]];
const floorNote="Gerade Verlegung in freien Räumen. Angezeigt wird nur die Arbeit. Material und Verbrauchsmittel bei Bedarf auf Anfrage. Altbelag, Sockelleisten und Profile bei Bedarf separat hinzufügen.";
const options={
 door:["Innentür mit Zarge","montage","Tür",[145,200],145,{pcs,supply,removal,fit},"Einflügelige Standard-Innentür mit Umfassungszarge und Drücker. Türset und Beschläge sind nicht eingerechnet. Wandöffnung separat. Ab drei gleichen Türen in einer Position sinkt der Montagepreis je Tür."],
 leaf:["Türblatt wechseln","montage","Türblatt",[45,85],85,{pcs,supply,removal,fit},"Passendes Standard-Türblatt in vorhandene Zarge einhängen. Beschläge werden übernommen."],
 frame:["Nur Zarge montieren","montage","Zarge",[105,170],105,{pcs,supply,removal,fit},"Standard-Holzzarge für eine passende Wandöffnung. Ohne Türblatt."],
 glass:["Glastür einbauen","montage","Glastür",[150,260],150,{pcs,supply,removal,fit},"Innentür aus Glas mit Beschlägen in geeignete vorhandene Zarge."],
 slide:["Schiebetür einbauen","montage","Schiebetür",[270,360],270,{pcs,supply,removal,fit},"Vor der Wand laufende Innentür mit Laufschiene. Ohne Wandtasche."],
 entry:["Wohnungseingangstür","montage","Eingangstür",[0,0],0,{pcs,supply,removal},"Anfrage nach Aufmaß und Prüfung der Anforderungen an Schall-, Brand- und Einbruchschutz."],
 adjust:["Tür einstellen","montage","Beschläge",[35,65],70,{pcs},"Bänder einstellen und Funktion prüfen. Ersatzteile separat."],
 sill:["Fensterbank innen","montage","Fensterbank",[30,50],95,{pcs,width:["Breite je Bank (cm)",500],depth:["Tiefe",["Bis 25 cm","26 bis 40 cm","Über 40 cm"]],board:["Material",["Von Ihnen gestellt","G&T · beschichtete Platte","G&T · Massivholz","G&T · Naturstein"]],removal},"Gleiche Maße pro Position. Montage, Zuschnitt und Anschlussfuge. Tragfähiger Untergrund vorausgesetzt."],
 outside:["Fensterbank außen","montage","Außenbank",[0,0],0,{pcs,width:["Breite je Bank (cm)",500],removal},"Preis nach Prüfung von Abdichtung, Fassade und Zugang. Fotos bitte beifügen."],
 reveal:["Fensterlaibung verkleiden",dry,"Laibung",[30,50],110,{length,finish},"Beide Seiten und Oberkante zusammen messen. Innen bis 25 cm Tiefe mit Gipskarton."],
 hatch:["Revisionsklappe einbauen",dry,"Klappe",[75,125],100,{pcs,supply},"Bis 40 × 40 cm in bestehendem Gipskarton ohne Brandschutzanforderung."],
 pipe:["Rohrkasten bauen",dry,"Kasten",[45,80],150,{length,finish},"Zweiseitige GK-Verkleidung bis 30 × 30 cm ohne Material. Keine Leitungsarbeiten."],
 niche:["Wandnische herstellen",dry,"Nische",[125,210],150,{pcs},"Kleine Nische in einer neuen Trockenbauwand, bis 60 × 60 cm, Q2. Ohne Beleuchtung."],
 slope:["Dachschräge verkleiden",dry,"Dachschräge",[45,75],300,{qty,layers,finish,height},"Gipskarton auf vorhandener geeigneter Unterkonstruktion. Ohne Dämmung und Dampfbremse."],
 repair:["Löcher in Gipskarton schließen",dry,"Reparatur",[45,75],95,{pcs},"Bis 20 cm je Stelle, inklusive Q2, ohne Material. Ohne Anstrich."],
 strip:["Trockenbauwand rückbauen",dry,"Rückbau",[25,45],220,{qty,height},"Leere, nichttragende Standardwand ohne Leitungen, inklusive Entsorgung. Keine Schadstoffe."],
 skirting:["Sockelleisten montieren","montage","Leisten",[6,11],85,{length,supply},"Gerade Standardleisten inklusive Zuschnitt. Leisten auf Anfrage."],
 trim:["Übergangsprofile montieren","montage","Profile",[20,40],70,{pcs,supply},"Je Türdurchgang bis 1 m Breite, ohne Untergrundarbeiten."],
 cabinet:["Schrank aufbauen","montage","Schrank",[85,155],85,{pcs},"Freistehender zweitüriger Standardschrank als Bausatz vom Kunden."],
 shelf:["Wandregal befestigen","montage","Regal",[25,50],75,{pcs},"Kleine Regale vom Kunden, geeigneter Untergrund und freie Montagefläche."],

 wall:["Trennwand",dry,"Trockenbauwand",[60,80],350,{w:["Länge (m)",100],h:["Höhe (m)",6],layers,insulation,finish,doors:["Türöffnungen",["0","1","2","3","4"]]},"Wand nur einmal messen. Montage beider Seiten ohne Material. Öffnungen nicht abziehen. Ohne Türblatt, Zarge und Anstrich."],
 ceiling:["Decke abhängen",dry,"Deckenbekleidung",[50,80],350,{qty,height,layers,finish},"Glatte Gipskartondecke mit Montage der Unterkonstruktion ohne Material bis 30 cm Abhängung. Ohne Elektroarbeiten oder Dämmung."],
 lining:["Vorsatzschale",dry,"Vorsatzschale",[40,60],300,{qty,height,layers,insulation,finish},"Einseitige Verkleidung mit Montage der Unterkonstruktion ohne Material. Ohne Installationen."],
 skim:["Spachteln und Schleifen",dry,"Spachtelarbeiten",[10,16],180,{qty,height,finish},"Unverspachtelte Gipskartonflächen. Jede zu bearbeitende Seite zählen. Bei neuen Wänden und Decken oben bereits enthalten."],
 clickVinyl:["Klickvinyl · schwimmend verlegen","montage","Vinylboden",[18,28],180,{qty,flooring,prep,mat},floorNote+" Keine zusätzliche Dämmung bei integrierter Unterlage."],
 glueVinyl:["Klebevinyl · vollflächig verkleben","montage","Vinylboden",[25,38],220,{qty,flooring,prep},floorNote+" Klebstoff ist Material und nicht eingerechnet. Der Untergrund muss glatt und klebegeeignet sein."],
 laminate:["Laminat · schwimmend verlegen","montage","Laminatboden",[16,25],160,{qty,flooring,prep,mat},floorNote+" Nur eine geeignete Unterlage einplanen."],
 floor:["Trockenestrich",dry,"Trockenestrich",[45,65],350,{qty,fill:["Ausgleichsschüttung",["Keine","Bis 3 cm","Über 3 bis 6 cm","Höher / unbekannt"]]},"Nur Verlegung auf geeignetem Untergrund, ohne Estrichelemente und Schüttmaterial. Ohne Rückbau und Oberbelag."],
 clean:["Unterhaltsreinigung","reinigung","Unterhaltsreinigung",[1.5,3],65,{qty},"Normaler Verschmutzungsgrad, inklusive Reinigungsmitteln. Preis je Termin, ohne Fenster."],
 deep:["Grundreinigung","reinigung","Grundreinigung",[3,8],110,{qty},"Frei zugängliche Innenflächen inklusive Reinigungsmitteln. Ohne Fenster und Sonderverschmutzungen."],
 build:["Bauendreinigung","reinigung","Bauendreinigung",[4,9],150,{qty},"Leere Räume nach Bauarbeiten, inklusive Reinigungsmitteln. Ohne Bauschutt, Farbreste und Fenster."],
 clear:["Entrümpelung","entruempelung","Entrümpelung",[18,32],250,{qty,volume:["Füllgrad",["Normal möbliert","Wenig Inventar","Sehr voll"]],load},"Grundfläche der betroffenen Räume. Inklusive Abtransport und Entsorgung von Hausrat. Ohne Sondermüll, Bauschutt und Schadstoffe."],
 wash:["Pflasterreinigung","hochdruck","Pflaster",[6,9],150,{qty,dirt:["Verschmutzung",["Normal","Stark"]]},"Betonpflaster mit Wasseranschluss vor Ort. Ohne Neuverfugung oder Versiegelung."],
 garden:["Gartenpflege","garten","Allgemeine Gartenpflege",[40,58],80,{hours,team},"Pflegearbeiten mit Standardgerät. Ohne Grünschnittentsorgung und Pflanzen."],
 house:["Hausmeisterhilfe","hausmeister","Kleine Hilfsarbeiten",[35,48],70,{hours,team},"Einfache Hilfsarbeiten ohne Ersatzteile und Fachinstallationen."],
 spots:["Ausschnitte für Einbauspots",dry,"Spots",[10,18],75,{pcs},"Runde Ausschnitte an markierten Positionen in einer neuen GK-Decke. Ohne Leuchten, Leitungen und Elektroarbeiten."],
 panels:["Akustikpaneele montieren",dry,"Paneele",[25,45],120,{qty,height},"Montage der Paneele auf vorbereiteter, ebener Wand. Ohne Unterkonstruktion."],
 removeFloor:["Bodenbelag entfernen","montage","Rückbau",[5,9],120,{qty,cover:["Belag",["Klicklaminat","Teppich · lose","Teppich · verklebt"]]},"Nur Rückbau auf freier Fläche, ohne Entsorgung, Klebereste und Schadstoffe. Unbekannte Altbeläge vorher prüfen lassen."],
 paper:["Tapete entfernen","montage","Tapete",[5,10],100,{qty,paper:["Schichten",["Einlagig","Mehrlagig"]]},"Wandfläche ohne Fenster und Türen. Ohne Entsorgung, Spachteln und Anstrich."],
 kitchen:["Küche abbauen","montage","Küchenabbau",[60,95],150,{length,haul:["Abtransport",["Bleibt vor Ort","Mit Entsorgung"]]},"Länge der gesamten Küchenzeile mit Ober- und Unterschränken. Anschlüsse vorab fachgerecht trennen lassen. Ohne Steinplatten oder Insel."],
 glassClean:["Fenster reinigen","reinigung","Fensterreinigung",[12,18],65,{pcs:["Fensterflügel",100]},"Standardflügel, innen und außen mit Rahmen. Nur sicher erreichbare Fenster ohne Sonderverschmutzungen."],
 hedge:["Hecke schneiden","garten","Hecke",[4,9],75,{length,waste:["Grünschnitt",["Bleibt vor Ort","Abfuhr bis 1 m³","Abfuhr bis 2 m³"]]},"Leichter Pflegeschnitt bis 2 m Höhe bei freiem Zugang. Keine Rodung."],
 lawn:["Rasen mähen","garten","Rasen",[0.45,0.85],55,{qty,waste:["Grünschnitt",["Bleibt vor Ort","Abfuhr bis 1 m³","Abfuhr bis 2 m³"]]},"Normal gepflegte, ebene und zugängliche Rasenfläche. Preis pro Einsatz."],
 assembly:["Montagehilfe","montage","Allgemeine Montagehilfe",[42,55],85,{hours,team},"Auf- oder Abbau vorhandener Möbel. Ohne Teile, Elektro- oder Wasseranschlüsse."]
};
// Indicative labour-only rates. Procurement is quoted individually.
const labourRates={
 wall:[38,55],ceiling:[35,55],lining:[25,42],floor:[22,35],skim:[8,14],
 pipe:[32,55],reveal:[22,38],niche:[95,160],repair:[35,60],slope:[30,50]
};
for(const key of [...Object.keys(labourRates),"panels","outside"]){
 const item=options[key];
 if(labourRates[key]) item[3]=labourRates[key];
 item[5]={...item[5],supply};
}
function price(kind,v){
 const [, , ,base,min]=options[kind];
 const wall=kind==="wall";
 const count=v.pcs||v.length||(wall?v.w*v.h:v.hours?v.hours*(v.team+1):v.qty);
 let rate=base;
 if(v.flooring!==undefined){
   const preparation=[[0,0],[4,7],[6,12],[0,0]];
   const labour=times(base,count).map(n=>Math.max(n,min));

   const preparationCost=times(preparation[v.prep],count);

   const total=plus(labour,preparationCost);
   const breakdown=[count.toLocaleString("de-DE")+" m² × "+range(base)+" Verlegung · mindestens "+euro(min)];

   if(v.prep) breakdown.push("Vorarbeit ohne Material "+range(preparationCost));

   return {total,line:breakdown.join(" · "),custom:v.prep===3||v.mat===2};
 }
 const bulk=kind==="door" && count>=3;
 if(bulk) rate=[110,165];
 if(v.cover===1) rate=[4,7];
 if(v.cover===2) rate=[9,16];
 if(v.paper) rate=[10,18];
 if(kind==="sill") rate=times(rate,Math.max(1,v.width/100)*(v.depth===1?1.25:1));
 if(v.removal) rate=plus(rate,["door","frame","slide"].includes(kind)?[35,65]:[15,35]);
 if(v.layers) rate=plus(rate,wall?[12,22]:[6,11]);
 if(v.insulation===0) rate=plus(rate,[4,7]);
 if(v.finish) rate=plus(rate,times(v.finish===1?[7,12]:[15,24],wall?2:1));
 if(v.fill) rate=plus(rate,v.fill===1?[5,9]:[9,15]);
 if(v.volume===1) rate=[12,18];
 if(v.volume===2) rate=[32,40];
 if(v.load) rate=times(rate,1+v.load*.15);
 if(v.dirt) rate=plus(rate,[2,4]);
 const doors=times([75,130],v.doors||0);
 const extra=v.haul?[80,200]:times([35,65],v.waste||0);
 const total=plus(plus(times(rate,count),doors).map(n=>Math.max(n,min)),extra);
 const line=count.toLocaleString("de-DE",{maximumFractionDigits:4})+(v.pcs?" Stück":v.length?" m":v.hours?" Personenstd.":" m²")+" × "+range(rate)+(v.doors?" + Öffnungen "+range(doors):"")+" · mindestens "+euro(min)+(extra[0]?" zzgl. Abfuhr "+range(extra):"")+(bulk?" · Mengenpreis enthalten":"");
 return {total,line,custom:["entry","outside"].includes(kind)||v.fit===1||v.depth===2||v.width>300||v.height===1||v.h>3||v.fill===3||v.doors>0&&v.w<v.doors*1.2};
}
const items=get("items");
function choice(list){
 const el=document.createElement("select");
 list.forEach(name=>el.add(new Option(name)));
 return el;
}
function label(text,input){
 const l=document.createElement("label");
 l.append(text,input);
 return l;
}
const aliases={
 clickVinyl:"klick vinyl klickvinyl vinylboden schwimmen schwimmend verlegen clickvinyl designboden boden legen spc",
 glueVinyl:"klebe vinyl vinylboden kleben klebevinyl verkleben verlegen designboden boden legen dryback",
 laminate:"laminat klicklaminat schwimmen schwimmend verlegen laminatboden boden legen",
 door:"zimmertür tür einbauen montieren austauschen türen wechseln türrahmen",
 leaf:"türblatt tauschen tür wechseln",frame:"türrahmen türzarge einbauen",
 glass:"glastür einbauen",slide:"schiebetür einbauen",entry:"eingangstür einbauen wohnungstür",
 sill:"fensterbrett innen fensterbänke einbauen wechseln",outside:"fensterbrett außen fensterbänke einbauen",
 reveal:"fensterlaibung leibung fensterverkleidung",hatch:"wartungsklappe",pipe:"rohre verkleiden",
 wall:"rigips gipskarton trockenbau wand einziehen zwischenwand raumteiler zimmer teilen trennwände bauen",
 ceiling:"rigips gipskarton trockenbau decken abhängen abgehängte decke",
 lining:"rigips wand verkleiden",skim:"wände glätten spachteln q2 q3 q4",slope:"dachausbau rigips",
 strip:"abriss wand entfernen abreißen",repair:"löcher rigips reparieren",floor:"boden ausgleichen schüttung estrich",
 clean:"putzen gebäudereinigung",glassClean:"fenster putzen glasreinigung",wash:"einfahrt terrasse steine reinigen",
 clear:"wohnung haus keller garage räumen haushaltsauflösung entrümpeln",spots:"lampen decke bohrungen",
 panels:"akustik wandpaneele",paper:"tapete ablösen",removeFloor:"teppich laminat raus entfernen",
 garden:"gartenarbeit",hedge:"heckenschnitt",lawn:"rasenmähen",cabinet:"möbel aufbau",
 skirting:"fußleisten fussleisten",assembly:"möbel aufbauen montage",kitchen:"küche demontieren küchenabbau"
};
const normalizeSearch=text=>text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
 .replace(/venyl/g,"vinyl").replace(/ß/g,"ss").replace(/([aou])e/g,"$1").replace(/[^a-z0-9]+/g," ").trim();
const searchIndex=Object.entries(options).map(([key,o])=>({
 key,title:o[0],name:normalizeSearch(o[0]),tokens:normalizeSearch([o[0],o[2],aliases[key]].join(" "))
}));
function attachSearch(job,menu){
 const box=document.createElement("div");
 box.className="pc-search";
 box.innerHTML='<label>Arbeit suchen<input type="search" placeholder="z. B. Tür, Rigips, Fensterbank" autocomplete="off" maxlength="80" enterkeyhint="search"></label><div role="status"></div><div class="pc-results" hidden></div>';
 const input=box.querySelector("input"), status=box.children[1], list=box.lastElementChild;
 job.insertBefore(box,menu.parentElement);
 function clear(){
   input.value="";list.hidden=true;list.replaceChildren();status.textContent="";
 }
 function filter(e){
   e.stopPropagation();
   const query=normalizeSearch(input.value);
   list.replaceChildren();status.textContent="";list.hidden=!query;
   if(!query)return;
   const words=query.split(" ");
   const results=searchIndex.filter(item=>words.every(w=>item.tokens.includes(w)))
     .sort((a,b)=>Number(b.name.includes(query))-Number(a.name.includes(query)));
   status.textContent=results.length ? results.length+" Treffer · zum Auswählen antippen" : "Keine Treffer. Anderen Begriff eingeben oder unten aus der Liste wählen.";
   list.hidden=!results.length;
   for(const hit of results){
     const btn=document.createElement("button");
     btn.type="button";btn.textContent=hit.title;
     btn.onclick=()=>{
       clear();menu.value=hit.key;
       menu.dispatchEvent(new Event("change"));
       menu.focus({preventScroll:true});
       menu.scrollIntoView({block:"nearest"});
     };
     list.append(btn);
   }
 }
 input.addEventListener("input",filter);
 input.onchange=e=>e.stopPropagation();
 menu.addEventListener("change",clear);
 box.onkeydown=e=>{
   if(e.isComposing)return;
   if(e.key==="Escape"){clear();input.focus()}
   if(e.key==="Enter"&&e.target===input){e.preventDefault();list.firstElementChild?.click()}
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){
     e.preventDefault();
     if(e.target===input)list.firstElementChild?.focus();
     else if(e.key==="ArrowUp")(e.target.previousElementSibling||input).focus();
     else e.target.nextElementSibling?.focus();
   }
 };
 return input;
}
function add(kind="door"){
 const job=document.createElement("div");
 job.className="pc-job";
 job.innerHTML='<div class="pc-row"><b></b><button type="button">Entfernen</button></div><div class="pc-fields"></div><p class="pc-help"></p>';
 const fields=job.querySelector(".pc-fields");
 const menu=choice(Object.values(options).map(o=>o[0]));
 const groups=["Türen und Fenster","Innenausbau","Boden und Montage","Reinigung und Räumung","Garten und Objektpflege"];
 const groupEls=groups.map(name=>{const el=document.createElement("optgroup");el.label=name;return el});
 const keys=Object.keys(options);
 Array.from(menu.options).forEach((el,i)=>{
   const key=keys[i], area=options[key][1];
   el.value=key;
   const group=i<10?0:area===dry&&key!=="floor"?1:["montage","trockenbau"].includes(area)?2:["garten","hausmeister"].includes(area)?4:3;
   groupEls[group].append(el);
 });
 menu.append(...groupEls);
 menu.value=kind;
 job.insertBefore(label("Arbeit",menu),fields);
 function build(){
   if(job.dataset.kind===menu.value) return;
   fields.replaceChildren();
   job.dataset.kind=menu.value;
   const option=options[job.dataset.kind];
   for(const [key,[title,values]] of Object.entries(option[5])){
     const input=Array.isArray(values)?choice(values):document.createElement("input");
     if(!Array.isArray(values)){
       input.inputMode=key==="pcs"?"numeric":"decimal";
       if(key==="pcs") input.value="1";
       input.placeholder=({w:"z. B. 4",h:"z. B. 2,50",hours:"z. B. 3"})[key]||"z. B. 20";
       input.maxLength=8;
     }
     input.dataset.key=key;
     fields.append(label(title,input));
   }
   job.querySelector("p").textContent=option[6];
   job.querySelector(".pc-unsure")?.remove();
   if(fields.querySelector("input")){
     const unsure=document.createElement("input");
     unsure.type="checkbox";
     const note=label("Maße oder Menge noch unklar",unsure);
     note.className="pc-unsure";
     job.append(note);
     unsure.onchange=()=>{fields.querySelectorAll("input").forEach(input=>{input.disabled=unsure.checked;input.removeAttribute("aria-invalid")});update()};
   }
   if(!job.isConnected) items.append(job);
   update();
 }
 menu.addEventListener("change",build);
 job.querySelector("button").onclick=()=>{job.remove();update();get("addJob").focus()};
 const search=attachSearch(job,menu);
 build();
 return arguments.length ? menu : search;
}
function travelQuote(value){
 const raw=value.trim();
 if(!raw) return {fee:null,distance:"Entfernung noch offen",label:"Kilometer eingeben"};
 const match=raw.match(/^(\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})\s*(?:km|kilometer)?$/i);
 if(!match) return {fee:null,error:"Bitte eine Entfernung wie 25 km oder 12,5 eingeben."};
 const km=Number(match[1].replace(",","."));
 const distance=km.toLocaleString("de-DE")+" km ab Herne · einfache Strecke";
 return {fee:km>50?null:km,distance,label:km>50?"Auf Anfrage (über 50 km)":euro(km)};
}
function update(){
 const rows=[];
 let invalid="",grand=[0,0],custom=false,hasLabour=false,other=false,quote=false;
 for(const [i,job] of Array.from(items.children).entries()){
   const kind=job.dataset.kind, opt=options[kind], v={},details=[];
   job.querySelector("b").textContent="Position "+(i+1);
   job.querySelector("button").hidden=items.children.length===1;
   const unsure=job.querySelector(".pc-unsure input")?.checked;
   for(const el of job.querySelectorAll("[data-key]")){
     const key=el.dataset.key,[title,limit]=opt[5][key];
     if(unsure && !Array.isArray(limit)){details.push(title+": offen");continue}
     const raw=el.value.trim();
     if(Array.isArray(limit)) v[key]=el.selectedIndex;
     else {
       const n=Number(raw.replace(",","."));
       const ok=/^(?:\d+|\d*[.,]\d{1,2})$/.test(raw)&&n>0&&n<=limit&&(key!=="pcs"||Number.isInteger(n));
       el.setAttribute("aria-invalid",String(!ok&&!!raw));
       if(!ok && key==="pcs") invalid ||= "Position "+(i+1)+" · Ganze Stückzahl von 1 bis 100 eingeben.";
       if(!ok) invalid ||= "Position "+(i+1)+" · "+title+" angeben (über 0 bis "+limit+", max. 2 Nachkommastellen).";
       v[key]=n;
     }
     details.push(title+": "+raw);
   }
   if(invalid) continue;
   const labourOnly=["supply","board","flooring"].some(k=>k in v);
   const requestMaterial=!!(v.supply||v.board||v.flooring||v.mat===1);
   hasLabour ||= labourOnly;
   other ||= !labourOnly;
   quote ||= requestMaterial;
   if(labourOnly) details.push(requestMaterial?"Materialpreis auf Anfrage":"Material vom Kunden · ohne Materialkosten");
   if(v.removal) details.push("Ausbau eingerechnet, Entsorgung auf Anfrage");
   const result=unsure?{custom:true}:price(kind,v);
   custom ||= result.custom;
   if(!result.custom) grand=plus(grand,result.total);
   rows.push([opt[0],result.custom?"Auf Anfrage":(labourOnly?"Arbeit ":"")+range(result.total),details.join(" · "),result.custom?"Bitte Maße, Untergrund oder Ausführung mit uns klären.":result.line]);
 }
 const travel=get("travel");
 const {fee,distance,error,label:travelText}=travelQuote(travel.value);
 travel.setAttribute("aria-invalid",String(!!error));
 invalid ||= error;

 get("travelPrice").textContent=error||(fee===null?"Anfahrt · "+travelText:distance+" × 1 €/km = "+travelText);
 if(!invalid) rows.push(["Anfahrt · separat",travel.value.trim()?travelText:"Noch offen",distance]);
 if(invalid) rows.length=0;
 const estimate=range([Math.floor(grand[0]/5)*5,Math.ceil(grand[1]/5)*5]);
 const cost=custom&&!grand[0]?"Auf Anfrage":estimate;
 const partial=custom&&grand[0]>0;
 const title=hasLabour?(other?"Leistungen ohne Baumaterial":"Nur Arbeitskosten"):"Ihr Kostenrahmen";
 root.querySelector(".pc-out .pc-tag").textContent=(partial?"Teilbetrag · ":"")+title;
 get("liveCost").previousElementSibling.textContent=partial?"Teilbetrag":hasLabour?(other?"Leistungen":"Arbeit"):"Richtpreis";
 const note=[
   hasLabour?(quote?"Materialpreis auf Anfrage.":"Material wird von Ihnen gestellt."):"",
   !travel.value.trim()?"Anfahrt noch offen.":"Anfahrt separat: "+travelText+".",
   custom?"Offene Positionen sind nicht eingerechnet.":"",
   "Unverbindlich auf 5 € gerundet."
 ].filter(Boolean).join(" ");
 get("sum").textContent=invalid?"Angaben ergänzen":cost;
 get("liveCost").textContent=get("sum").textContent;
 get("statusPrice").textContent=invalid||note;
 get("bill").replaceChildren(...rows.map(row=>{
   const line=document.createElement("div");
   line.className="pc-line";
   row.forEach((value,i)=>{const el=document.createElement(["b","span","small","small"][i]);el.textContent=value;line.append(el)});
   return line;
 }));
 for(const id of ["take","printJob"]) get(id).hidden=!!invalid;
 get("take").textContent=quote?"Arbeit und Material anfragen":custom?"Offene Kosten klären":"Kalkulation zur Anfrage hinzufügen";
 quick.hidden=get("addJob").hidden=items.children.length>=12;
 const summary=invalid?"":rows.map(r=>r.slice(0,3).join(" | ")).join("\n")+"\n"+(partial?"Teilbetrag · ":"")+title+": "+cost+"\n"+note;
 document.dispatchEvent(new CustomEvent("pricechange",{detail:summary}));
 return summary;
}
get("take").onclick=e=>{
 const summary=update();
 if(!summary){e.preventDefault();return}
 const jobs=Array.from(items.children,j=>options[j.dataset.kind]);
 document.dispatchEvent(new CustomEvent("useprice",{detail:{summary,jobs}}));
};
get("printJob").onclick=()=>{document.body.classList.add("pc-print");window.print()};
window.addEventListener("afterprint",()=>document.body.classList.remove("pc-print"));
get("addJob").onclick=()=>add().focus();
get("resetJobs").onclick=()=>{
 if(!window.confirm("Alle Positionen und die Anfahrt zurücksetzen?")) return;
 items.replaceChildren();
 get("travel").value="";
 get("unpick").click();
 add().focus();
};
const live=document.createElement("a");
live.href="#kalkulation";
live.className="pc-live";
live.innerHTML='<span>Gesamtpreis</span><strong id="liveCost"></strong>';
items.before(live);
root.querySelector(".pc-out").id="kalkulation";
const quick=document.createElement("div");
quick.className="pc-quick";
for(const [kind,name] of [["door","Tür"],["clickVinyl","Klickvinyl"],["glueVinyl","Klebevinyl"],["sill","Fensterbank"],["wall","Wand"],["ceiling","Decke"]]){
 const btn=document.createElement("button");
 btn.type="button";btn.textContent="+ "+name;
 btn.onclick=()=>add(kind).focus();
 quick.append(btn);
}
get("addJob").after(quick);
root.oninput=update;
root.onchange=update;
window.addEventListener("pageshow",update);
add();
root.hidden=false;
})();
