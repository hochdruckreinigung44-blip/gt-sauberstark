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
const options={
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
 const count=wall?v.w*v.h:v.hours?v.hours*(v.team+1):v.qty;
 let rate=base;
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
 const line=count.toLocaleString("de-DE",{maximumFractionDigits:4})+(v.hours?" Personenstd.":" m²")+" × "+range(rate)+(v.doors?" + Öffnungen "+range(doors):"")+" · mindestens "+euro(min);
 return {total,line,custom:v.height===1||v.h>3||v.fill===3||v.doors>0&&v.w<v.doors*1.2};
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
function add(kind="wall"){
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
       input.inputMode="decimal";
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
       const ok=/^(?:\d+|\d*[.,]\d{1,2})$/.test(raw)&&n>0&&n<=limit;
       el.setAttribute("aria-invalid",String(!ok&&!!raw));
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
 get("statusPrice").textContent=invalid||(custom?"Für diese Auswahl prüfen wir Aufwand und Anfahrt persönlich.":"Inklusive Anfahrt · unverbindlich auf 5 € gerundet");
 get("bill").replaceChildren(...rows.map(row=>{
   const line=document.createElement("div");
   line.className="pc-line";
   row.forEach((value,i)=>{const el=document.createElement(["b","span","small","small"][i]);el.textContent=value;line.append(el)});
   return line;
 }));
 for(const id of ["take","printJob"]) get(id).hidden=!!invalid;
 get("take").textContent=custom?"Einschätzung anfragen →":"Preisrahmen passt · anfragen →";
 get("addJob").hidden=items.children.length>=12;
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
root.oninput=update;
root.onchange=update;
add();
root.hidden=false;
})();
