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
const supply=["Material",["Von Ihnen gestellt","Von G&T geliefert"]];
const removal=["Altteil",["Kein Ausbau","Ausbau und Entsorgung"]];
const fit=["Öffnung",["Passendes Standardmaß","Anpassung / Sondermaß"]];
const options={
 door:["Innentür mit Zarge","montage","Tür",[140,220],140,{pcs,supply,removal,fit},"Einflügelige Standard-Innentür mit Umfassungszarge und Drücker. Bei Lieferung inklusive weißem Standard-Türset. Wandöffnung separat."],
 leaf:["Türblatt wechseln","montage","Türblatt",[45,85],85,{pcs,supply,removal,fit},"Passendes Standard-Türblatt in vorhandene Zarge einhängen. Beschläge werden übernommen."],
 frame:["Nur Zarge montieren","montage","Zarge",[105,170],105,{pcs,supply,removal,fit},"Standard-Holzzarge für eine passende Wandöffnung. Ohne Türblatt."],
 glass:["Glastür einbauen","montage","Glastür",[150,260],150,{pcs,supply,removal,fit},"Innentür aus Glas mit Beschlägen in geeignete vorhandene Zarge."],
 slide:["Schiebetür einbauen","montage","Schiebetür",[160,280],160,{pcs,supply,removal,fit},"Vor der Wand laufende Innentür mit Laufschiene. Ohne Wandtasche."],
 entry:["Wohnungseingangstür","montage","Eingangstür",[0,0],0,{pcs,supply,removal},"Anfrage nach Aufmaß und Prüfung der Anforderungen an Schall-, Brand- und Einbruchschutz."],
 adjust:["Tür einstellen","montage","Beschläge",[35,65],70,{pcs},"Bänder einstellen und Funktion prüfen. Ersatzteile separat."],
 sill:["Fensterbank innen","montage","Fensterbank",[50,85],95,{pcs,width:["Breite je Bank (cm)",500],depth:["Tiefe",["Bis 25 cm","26 bis 40 cm","Über 40 cm"]],board:["Material",["Von Ihnen gestellt","G&T · beschichtete Platte","G&T · Massivholz","G&T · Naturstein"]],removal},"Gleiche Maße pro Position. Montage, Zuschnitt und Anschlussfuge. Tragfähiger Untergrund vorausgesetzt."],
 outside:["Fensterbank außen","montage","Außenbank",[0,0],0,{pcs,width:["Breite je Bank (cm)",500],removal},"Preis nach Prüfung von Abdichtung, Fassade und Zugang. Fotos bitte beifügen."],
 reveal:["Fensterlaibung verkleiden",dry,"Laibung",[30,50],110,{length,finish},"Beide Seiten und Oberkante zusammen messen. Innen bis 25 cm Tiefe mit Gipskarton."],
 hatch:["Revisionsklappe einbauen",dry,"Klappe",[75,125],100,{pcs,supply},"Bis 40 × 40 cm in bestehendem Gipskarton ohne Brandschutzanforderung."],
 pipe:["Rohrkasten bauen",dry,"Kasten",[45,80],150,{length,finish},"Zweiseitige GK-Verkleidung bis 30 × 30 cm inklusive Material. Keine Leitungsarbeiten."],
 niche:["Wandnische herstellen",dry,"Nische",[125,210],150,{pcs},"Kleine Nische in einer neuen Trockenbauwand, bis 60 × 60 cm, Q2. Ohne Beleuchtung."],
 slope:["Dachschräge verkleiden",dry,"Dachschräge",[45,75],300,{qty,layers,finish,height},"Gipskarton auf vorhandener geeigneter Unterkonstruktion. Ohne Dämmung und Dampfbremse."],
 repair:["Löcher in Gipskarton schließen",dry,"Reparatur",[45,75],95,{pcs},"Bis 20 cm je Stelle, inklusive Material und Q2. Ohne Anstrich."],
 strip:["Trockenbauwand rückbauen",dry,"Rückbau",[25,45],220,{qty,height},"Leere, nichttragende Standardwand ohne Leitungen, inklusive Entsorgung. Keine Schadstoffe."],
 skirting:["Sockelleisten montieren","montage","Leisten",[6,11],85,{length,supply},"Gerade Standardleisten inklusive Zuschnitt. Bei Lieferung weiße MDF-Leisten."],
 trim:["Übergangsprofile montieren","montage","Profile",[20,40],70,{pcs,supply},"Je Türdurchgang bis 1 m Breite, ohne Untergrundarbeiten."],
 cabinet:["Schrank aufbauen","montage","Schrank",[85,155],85,{pcs},"Freistehender zweitüriger Standardschrank als Bausatz vom Kunden."],
 shelf:["Wandregal befestigen","montage","Regal",[25,50],75,{pcs},"Kleine Regale vom Kunden, geeigneter Untergrund und freie Montagefläche."],

 wall:["Trennwand",dry,"Trockenbauwand",[60,80],350,{w:["Länge (m)",100],h:["Höhe (m)",6],layers,insulation,finish,doors:["Türöffnungen",["0","1","2","3","4"]]},"Wand nur einmal messen. Beide Seiten, Material und Montage inklusive. Öffnungen nicht abziehen. Ohne Türblatt, Zarge und Anstrich."],
 ceiling:["Decke abhängen",dry,"Deckenbekleidung",[55,85],350,{qty,height,layers,finish},"Glatte Gipskartondecke mit Unterkonstruktion, Material und Montage bis 30 cm Abhängung. Ohne Elektroarbeiten oder Dämmung."],
 lining:["Vorsatzschale",dry,"Vorsatzschale",[40,60],300,{qty,height,layers,insulation,finish},"Einseitige Verkleidung mit Unterkonstruktion, Material und Montage. Ohne Installationen."],
 skim:["Spachteln und Schleifen",dry,"Spachtelarbeiten",[10,16],180,{qty,height,finish},"Unverspachtelte Gipskartonflächen. Jede zu bearbeitende Seite zählen. Bei neuen Wänden und Decken oben bereits enthalten."],
 floor:["Trockenestrich",dry,"Trockenestrich",[45,65],350,{qty,fill:["Ausgleichsschüttung",["Keine","Bis 3 cm","Über 3 bis 6 cm","Höher / unbekannt"]]},"Inklusive Estrichelementen und Verlegung auf geeignetem Untergrund. Ohne Rückbau und Oberbelag."],
 clean:["Unterhaltsreinigung","reinigung","Unterhaltsreinigung",[1.5,3],65,{qty},"Normaler Verschmutzungsgrad, inklusive Reinigungsmitteln. Preis je Termin, ohne Fenster."],
 deep:["Grundreinigung","reinigung","Grundreinigung",[3,8],110,{qty},"Frei zugängliche Innenflächen inklusive Reinigungsmitteln. Ohne Fenster und Sonderverschmutzungen."],
 build:["Bauendreinigung","reinigung","Bauendreinigung",[4,9],150,{qty},"Leere Räume nach Bauarbeiten, inklusive Reinigungsmitteln. Ohne Bauschutt, Farbreste und Fenster."],
 clear:["Entrümpelung","entruempelung","Entrümpelung",[25,32],250,{qty,volume:["Füllgrad",["Normal möbliert","Wenig Inventar","Sehr voll"]],load},"Grundfläche der betroffenen Räume. Inklusive Abtransport und Entsorgung von Hausrat. Ohne Sondermüll, Bauschutt und Schadstoffe."],
 wash:["Pflasterreinigung","hochdruck","Pflaster",[6,9],150,{qty,dirt:["Verschmutzung",["Normal","Stark"]]},"Betonpflaster mit Wasseranschluss vor Ort. Ohne Neuverfugung oder Versiegelung."],
 garden:["Gartenpflege","garten","Allgemeine Gartenpflege",[40,58],80,{hours,team},"Pflegearbeiten mit Standardgerät. Ohne Grünschnittentsorgung und Pflanzen."],
 house:["Hausmeisterhilfe","hausmeister","Kleine Hilfsarbeiten",[35,48],70,{hours,team},"Einfache Hilfsarbeiten ohne Ersatzteile und Fachinstallationen."],
 assembly:["Montagehilfe","montage","Allgemeine Montagehilfe",[42,55],85,{hours,team},"Auf- oder Abbau vorhandener Möbel. Ohne Teile, Elektro- oder Wasseranschlüsse."]
};
function price(kind,v){
 const [, , ,base,min]=options[kind];
 const wall=kind==="wall";
 const count=v.pcs||v.length||(wall?v.w*v.h:v.hours?v.hours*(v.team+1):v.qty);
 let rate=base;
 const materials={door:[180,350],leaf:[95,200],frame:[90,180],glass:[260,520],slide:[200,440],hatch:[30,65],skirting:[4,10],trim:[10,25]};
 if(v.supply && kind!=="entry") rate=plus(rate,materials[kind]);
 if(kind==="sill"){
   const perMetre=[[0,0],[30,55],[60,105],[95,170]][v.board];
   rate=times(plus(rate,perMetre),Math.max(1,v.width/100)*(v.depth===1?1.25:1));
 }
 if(v.removal) rate=plus(rate,["door","frame","slide"].includes(kind)?[50,95]:[25,55]);
 if(v.layers) rate=plus(rate,wall?[24,38]:[12,19]);
 if(v.insulation===0) rate=plus(rate,[8,12]);
 if(v.finish) rate=plus(rate,times(v.finish===1?[10,15]:[20,30],wall?2:1));
 if(v.fill) rate=plus(rate,v.fill===1?[9,15]:[16,25]);
 if(v.volume===1) rate=[14,22];
 if(v.volume===2) rate=[33,45];
 if(v.load) rate=times(rate,1+v.load*.15);
 if(v.dirt) rate=plus(rate,[2,4]);
 const doors=times([100,180],v.doors||0);
 const total=plus(times(rate,count),doors).map(n=>Math.max(n,min));
 const line=count.toLocaleString("de-DE",{maximumFractionDigits:4})+(v.pcs?" Stück":v.length?" m":v.hours?" Personenstd.":" m²")+" × "+range(rate)+(v.doors?" + Öffnungen "+range(doors):"")+" · mindestens "+euro(min);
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
function add(kind="door"){
 const job=document.createElement("div");
 job.className="pc-job";
 job.innerHTML='<div class="pc-row"><b></b><button type="button">Entfernen</button></div><div class="pc-fields"></div><p class="pc-help"></p>';
 const fields=job.querySelector(".pc-fields");
 const menu=choice(Object.values(options).map(o=>o[0]));
 menu.selectedIndex=Object.keys(options).indexOf(kind);
 job.insertBefore(label("Arbeit",menu),fields);
 function build(){
   if(job.dataset.kind===Object.keys(options)[menu.selectedIndex]) return;
   fields.replaceChildren();
   job.dataset.kind=Object.keys(options)[menu.selectedIndex];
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
   if(!job.isConnected) items.append(job);
   update();
 }
 menu.addEventListener("change",build);
 job.querySelector("button").onclick=()=>{job.remove();update();get("addJob").focus()};
 build();
 return menu;
}
function update(){
 const rows=[];
 let invalid="",grand=[0,0],custom=false;
 for(const [i,job] of Array.from(items.children).entries()){
   const kind=job.dataset.kind, opt=options[kind], v={},details=[];
   job.querySelector("b").textContent="Position "+(i+1);
   job.querySelector("button").hidden=items.children.length===1;
   for(const el of job.querySelectorAll("[data-key]")){
     const key=el.dataset.key,[title,limit]=opt[5][key];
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
   const result=price(kind,v);
   custom ||= result.custom;
   grand=plus(grand,result.total);
   rows.push([opt[0],result.custom?"Auf Anfrage":range(result.total),details.join(" · "),result.custom?"Sondermaße bitte mit Fotos klären.":result.line]);
 }
 const travel=get("travel");
 const fee=[0,35,75,null][travel.selectedIndex];
 custom ||= fee===null;
 if(!invalid) rows.push(["Anfahrt",fee===null?"Auf Anfrage":fee?euro(fee):"Inklusive",travel.value]);
 if(invalid) rows.length=0;
 const cost=custom?"Individuell":range([Math.floor((grand[0]+fee)/5)*5,Math.ceil((grand[1]+fee)/5)*5]);
 get("sum").textContent=invalid?"Angaben ergänzen":cost;
 get("liveCost").textContent=get("sum").textContent;
 get("statusPrice").textContent=invalid||(custom?"Für diese Auswahl prüfen wir Aufwand und Anfahrt persönlich.":"Inklusive Anfahrt · unverbindlich auf 5 € gerundet");
 get("bill").replaceChildren(...rows.map(row=>{
   const line=document.createElement("div");
   line.className="pc-line";
   row.forEach((value,i)=>{const el=document.createElement(["b","span","small","small"][i]);el.textContent=value;line.append(el)});
   return line;
 }));
 for(const id of ["take","printJob"]) get(id).hidden=!!invalid;
 get("take").textContent=custom?"Einschätzung anfragen":"Preisrahmen passt · anfragen";
 quick.hidden=get("addJob").hidden=items.children.length>=12;
 const summary=invalid?"":rows.map(r=>r.slice(0,3).join(" | ")).join("\n")+"\nRichtpreis: "+cost;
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
const live=document.createElement("a");
live.href="#kalkulation";
live.className="pc-live";
live.innerHTML='<span>Gesamtpreis</span><strong id="liveCost"></strong>';
items.before(live);
root.querySelector(".pc-out").id="kalkulation";
const quick=document.createElement("div");
quick.className="pc-quick";
for(const [kind,name] of [["door","Tür"],["sill","Fensterbank"],["wall","Wand"],["ceiling","Decke"]]){
 const btn=document.createElement("button");
 btn.type="button";btn.textContent="+ "+name;
 btn.onclick=()=>add(kind).focus();
 quick.append(btn);
}
get("addJob").after(quick);
root.oninput=update;
root.onchange=update;
add();
root.hidden=false;
})();
