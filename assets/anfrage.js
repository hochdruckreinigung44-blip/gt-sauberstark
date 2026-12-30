(() => {
"use strict";

const services = {
  trockenbau:{
    name:"Trockenbau & Spachteln",
    quality:true,
    works:[
      "Trockenbauwand",
      "Beplankung",
      "Spachtelarbeiten",
      "Schleifarbeiten",
      "Deckenbekleidung", "Trockenestrich", "Akustikpaneele", "Reparatur", "Rückbau"
    ],
    extras:[
      {
        label:"Wandart",
        options:[
          "Noch unklar",
          "Nichttragende Trennwand",
          "Vorsatzschale",
          "Decke",
          "Bestehende Wand"
        ]
      }
    ]
  },

  reinigung:{
    name:"Gebäudereinigung",
    works:[
      "Unterhaltsreinigung",
      "Grundreinigung",
      "Fensterreinigung",
      "Bauendreinigung",
      "Treppenhausreinigung"
    ],
    extras:[
      {
        label:"Reinigungshäufigkeit",
        options:[
          "Einmalig",
          "Wöchentlich",
          "Alle zwei Wochen",
          "Monatlich",
          "Nach Absprache"
        ]
      }
    ]
  },

  entruempelung:{
    name:"Entrümpelung",
    works:[
      "Wohnung",
      "Keller",
      "Garage",
      "Dachboden",
      "Abtransport",
      "Entsorgung"
    ],
    extras:[
      {
        label:"Etage",
        options:[
          "Erdgeschoss",
          "1. Etage",
          "2. Etage",
          "3. Etage",
          "4. Etage oder höher"
        ]
      },
      {
        label:"Aufzug vorhanden?",
        options:[
          "Noch unklar",
          "Ja",
          "Nein"
        ]
      }
    ]
  },

  hochdruck:{
    name:"Hochdruckreinigung",
    works:[
      "Terrasse",
      "Einfahrt",
      "Pflaster",
      "Hof",
      "Andere Außenfläche"
    ],
    extras:[
      {
        label:"Untergrund",
        options:[
          "Pflastersteine",
          "Beton",
          "Naturstein",
          "Fliesen",
          "Noch unklar"
        ]
      },
      {
        label:"Verschmutzung",
        options:[
          "Leicht",
          "Mittel",
          "Stark",
          "Noch unklar"
        ]
      }
    ]
  },

  garten:{
    name:"Gartenpflege",
    works:[
      "Rasenmähen",
      "Heckenschnitt",
      "Unkrautentfernung",
      "Laub entfernen",
      "Allgemeine Gartenpflege"
    ],
    extras:[
      {
        label:"Pflegeintervall",
        options:[
          "Einmalig",
          "Wöchentlich",
          "Monatlich",
          "Nach Absprache"
        ]
      }
    ]
  },

  hausmeister:{
    name:"Hausmeisterhilfe",
    works:[
      "Objektkontrolle",
      "Außenanlagenpflege",
      "Treppenhausbetreuung",
      "Kleine Hilfsarbeiten",
      "Regelmäßige Betreuung"
    ],
    extras:[
      {
        label:"Objektart",
        options:[
          "Wohnhaus",
          "Mehrfamilienhaus",
          "Gewerbeobjekt",
          "Sonstiges"
        ]
      },
      {
        label:"Betreuung",
        options:[
          "Einmalig",
          "Wöchentlich",
          "Monatlich",
          "Nach Absprache"
        ]
      }
    ]
  },

  boden:{
    name:"Bodenverlegung",
    works:["Klickvinyl · schwimmend","Klebevinyl · vollflächig verklebt","Laminat · schwimmend","Untergrund vorbereiten","Trittschalldämmung","Sockelleisten","Übergangsprofile","Altbelag entfernen"],
    extras:[{label:"Bodenbelag",options:["Noch offen","Material vorhanden","Lieferung durch G&T"]}]
  },
  montage:{
    name:"Montagehilfe",
    works:[
      "Möbelmontage",
      "Küchenmontagehilfe",
      "Demontage",
      "Tür oder Zarge", "Fensterbank", "Sockelleisten", "Bodenbelag entfernen", "Allgemeine Montagehilfe"
    ],
    extras:[
      {
        label:"Etage",
        options:[
          "Erdgeschoss",
          "1.–2. Etage",
          "3. Etage oder höher",
          "Noch unklar"
        ]
      }
    ]
  }
};

const form = document.getElementById("requestForm");
const field = id => form.querySelector("#" + id);
const value = id => field(id).value.trim();
const recipient = "hochdruckreinigung44@gmail.com";
// The direct option is enabled only after a verified Apps Script deployment.
const endpoint = form.dataset.endpoint || "";
const direct = /^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(endpoint)
  && typeof window.crypto?.randomUUID === "function";
const started = performance.now();
let sending = false;
let currentRequest;
if (direct) {
  field("submit-label").textContent = "Anfrage senden";
  field("rq-explain").textContent = "Mit „Anfrage senden“ übermitteln Sie Ihre Angaben über Google Apps Script an G&T Sauberstark. Alternativ können Sie den Text kopieren und selbst per E-Mail oder WhatsApp schicken.";
}
const select = field("serviceSelect");
const number = new Intl.NumberFormat("de-DE", {maximumFractionDigits: 2});
const drafts = new Map();
let active, picked="";
let revision = 0;

function works() {
  return Array.from(field("workChecks").querySelectorAll(":checked"), input => input.value);
}

function remember() {
  const values = Array.from(field("extraFields").querySelectorAll("select"), el => el.value);
  drafts.set(active, {works:works(), values, area:value("area"), hours:value("hours")});
}

function extraInput(label, choices, index, current) {
  const wrap = document.createElement("div");
  const caption = document.createElement("label");
  const control = document.createElement("select");
  control.id = label === "Oberflächenqualität" ? "quality" : "extra_" + index;
  caption.htmlFor = control.id;
  caption.textContent = label;
  control.dataset.label = label;
  control.add(new Option("Keine Angabe", ""));
  for (const item of choices) control.add(new Option(item, item));
  control.value = current ?? "";
  wrap.append(caption, control);
  return wrap;
}

function selectService(key) {
  if (!Object.hasOwn(services, key)) return;
  if (active) remember();
  select.value = key;
  active = key;
  const service = services[key];
  const saved = drafts.get(key);
  field("area").value = saved?.area || "";
  field("hours").value = saved?.hours || "";
  const checkboxes = service.works.map(work => {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.value = work;
    box.checked = saved?.works.includes(work) || false;
    label.append(box, document.createTextNode(work));
    return label;
  });
  field("workChecks").replaceChildren(...checkboxes);
  const items = [...service.extras];
  if (service.quality) items.push({
    label:"Oberflächenqualität",
    options:["Noch unklar","Q1 – Grundverspachtelung","Q2 – Standardverspachtelung",
             "Q3 – Sonderverspachtelung","Q4 – höchste Oberflächengüte"]
  });
  field("extraFields").replaceChildren(...items.map((item, i) =>
    extraInput(item.label, item.options, i, saved?.values[i])
  ));
  ["works", "area", "hours"].forEach(id => showError(id, ""));
  refresh();
}

function decimal(text) {
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(text)) return null;
  const amount = Number(text.replace(",", "."));
  return amount > 0 ? number.format(amount) : null;
}

function projectInfo() {
  const date = value("date");
  const details = [
    ["Leistung", services[active].name],
    ["Arbeiten", works().join(", ") || "Noch offen"],
    ["Anliegen", value("intent")],
    ["Projektort", value("city") || "Noch offen"],
    ["Wunschtermin", date ? date.split("-").reverse().join(".") : "Nach Absprache"]
  ];
  if(picked) return [["Kalkulation",picked], ...details.slice(2)];
  const area = decimal(value("area"));
  const hours = decimal(value("hours"));
  if (area) details.push(["Fläche", area + " m²"]);
  if (hours) details.push(["Zeitaufwand", hours + " Std."]);
  for (const el of field("extraFields").querySelectorAll("select")) {
    if (el.value) details.push([el.dataset.label,el.value]);
  }
  return details;
}

// Preserve the original destinations when the customer removes the estimate.
const contactLinks = Array.from(document.querySelectorAll(
  'a[href^="mailto:" i], a[href^="https://wa.me/"]'
), link => ({link, original:link.getAttribute("href")}));

function updateContactLinks() {
  const draft = picked ? mailDraft() : null;
  for (const {link, original} of contactLinks) {
    link.href = !draft ? original : original.startsWith("mailto:")
      ? draft.href : original + "?text=" + encodeURIComponent(draft.body);
  }
  field("waNext").hidden = !picked;
  field("waNext").textContent = picked ? "Mit Kalkulation in WhatsApp öffnen" : "WhatsApp öffnen und Text einfügen";
}

// Keep a copy available if an app truncates an unusually long link.
for (const {link} of contactLinks) {
  link.addEventListener("click", () => {
    if (!picked || link.href.length <= 1800) return;
    field("rq-manual").hidden = false;
    field("rq-text").value = mailDraft().body;
    field("rq-status").textContent = "Falls Ihre App die Anfrage kürzt, können Sie den vollständigen Text hier kopieren.";
  });
}

function refresh() {
  ++revision;
  updateContactLinks();
  if (!sending) {
    form.querySelector(".rq-submit").disabled = false;
    field("submit-label").textContent = direct ? "Anfrage senden" : "E-Mail vorbereiten";
  }
  field("rq-status").removeAttribute("data-result");
  field("rq-status").textContent = "";
  field("rq-manual").hidden = true;
  field("rq-text").value = "";
  const rows = projectInfo().map(([caption, text]) => {
    const row = document.createElement("div");
    const key = document.createElement("dt");
    const item = document.createElement("dd");
    key.textContent = caption;
    item.textContent = text; item.style.whiteSpace="pre-line";
    row.append(key, item);
    return row;
  });
  field("rq-overview").replaceChildren(...rows);
}

function dateToday() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth()+1).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

function contactValid(str) {
  const digits = str.replace(/\D/g, "");
  const phone = /^\+?[\d\s().\/-]+$/.test(str) && digits.length >= 5 && digits.length <= 16;
  const email = /^[^\s@<>,;]+@[^\s@<>.,;]+(?:\.[^\s@<>.,;]+)+$/.test(str);
  return phone || email;
}

function showError(id, text) {
  const message = field(id+"Error");
  const control = id === "works" ? field("workChecks").querySelector("input") : field(id);
  message.textContent = text;
  message.hidden = !text;
  if (text) {
    control.setAttribute("aria-invalid","true");
    control.setAttribute("aria-describedby",message.id);
  } else {
    control.removeAttribute("aria-invalid");
    control.removeAttribute("aria-describedby");
  }
  return control;
}

function validate() {
  const errors = {
    city:!(/^[0-9]{5}$/.test(value("city")) || /[a-zäöüß]{2}/i.test(value("city"))) && "Bitte Ort oder fünfstellige PLZ eingeben.",
    works:!picked && !works().length && "Bitte wählen Sie mindestens eine Arbeit aus.",
    date:(field("date").validity.badInput || (value("date") &&
          (value("date") < dateToday() || value("date").length !== 10))) &&
          "Bitte wählen Sie heute oder einen späteren Tag.",
    area:!picked && value("area") && !decimal(value("area")) && "Bitte geben Sie eine Fläche größer als null ein, z. B. 35,5.",
    hours:!picked && value("hours") && !decimal(value("hours")) && "Bitte geben Sie eine Stundenzahl größer als null ein, z. B. 8.",
    customerName:!value("customerName") && "Bitte geben Sie Ihren Namen ein.",
    customerContact:field("intent").selectedIndex===3 && (!contactValid(value("customerContact")) || value("customerContact").includes("@")) ? "Für einen Rückruf bitte Ihre Telefonnummer angeben." : !contactValid(value("customerContact")) && "Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse ein."
  };
  let first;
  for (const [id, error] of Object.entries(errors)) {
    const control = showError(id, error || "");
    if (error && control.closest("details")) field("rq-details").open = true;
    if (error && !first) first = control;
  }
  if (first) first.focus();
  return !first;
}

function mailDraft() {
  const subject = picked ? "Projektanfrage mit Preisschätzung" : "Projektanfrage – " + services[active].name;
  const lines = [
    "Guten Tag,",
    "",
    ["bitte erstellen Sie mir ein unverbindliches Angebot.", "bitte prüfen Sie eine günstigere Lösung für mein Projekt.", "ich hätte gern eine Beratung zu diesem Projekt.", "bitte rufen Sie mich wegen meines Projekts zurück."][field("intent").selectedIndex],
    "",
    ...projectInfo().map(([caption, text]) => caption + ": " + text),
    "",
    ...(value("message") ? [value("message"), ""] : []),
    ...(value("customerContact") ? ["Für Rückfragen erreichen Sie mich unter " + value("customerContact") + ".", ""] : []),
    "Mit freundlichen Grüßen",
    ...(value("customerName") ? [value("customerName")] : [])
  ];
  const body = lines.join("\n").replace(/\r?\n/g, "\r\n");
  const href = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
  return {body, href};
}

function manual(text, info) {
  field("rq-status").textContent = info;
  field("rq-manual").hidden = false;
  const box = field("rq-text");
  box.value = text;
  box.focus();
  box.select();
}

async function submitDirect() {
  const payload = {
    name:value("customerName"), contact:value("customerContact"),
    service:services[active].name,
    summary:projectInfo().map(([label, text]) => label + ": " + text).join("\n"),
    message:value("message")
  };
  const draft = JSON.stringify(payload);
  if (currentRequest?.draft !== draft) {
    currentRequest = {draft, id:crypto.randomUUID(), sent:false};
  }
  const status = field("rq-status");
  const button = form.querySelector(".rq-submit");
  const label = field("submit-label");
  if (currentRequest.sent) {
    status.textContent = "Diese Anfrage wurde bereits verschickt.";
    return;
  }
  const request = currentRequest;
  const stamp = revision;
  sending = true;
  button.disabled = true;
  field("rq-copy").disabled = true;
  label.textContent = "Wird gesendet …";
  status.textContent = "";
  field("rq-manual").hidden = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  let result;
  try {
    const response = await fetch(endpoint, {
      method:"POST", credentials:"omit", redirect:"follow",
      referrerPolicy:"no-referrer", signal:controller.signal,
      headers:{"Content-Type":"text/plain;charset=UTF-8"},
      body:JSON.stringify({...payload, id:request.id, website:value("website"),
        elapsed:Math.floor(performance.now()-started)})
    });
    if (response.ok) result = await response.json();
  } catch {
    // Network failures can occur even after the mail service accepts a message.
  } finally {
    clearTimeout(timeout);
    sending = false;
    field("rq-copy").disabled = false;
  }
  request.sent = result?.ok === true && result.id === request.id;
  const same = stamp === revision;
  label.textContent = request.sent && same ? "Anfrage gesendet" : "Anfrage senden";
  button.disabled = request.sent && same;
  if (request.sent) {
    status.dataset.result = "sent";
    status.textContent = same ? "Vielen Dank! Ihre Anfrage wurde versendet. Wir melden uns bei Ihnen." :
      "Ihre ursprüngliche Anfrage wurde versendet. Die neueren Änderungen sind noch offen.";
  } else {
    const failed = result?.ok === false && ["invalid","limited","busy","conflict"].includes(result.error);
    status.textContent = (failed ? "Versand zurzeit nicht möglich." : "Der Versand konnte nicht bestätigt werden.") +
      " Bitte rufen Sie uns an oder kopieren Sie den Text und senden Sie ihn per E-Mail an " + recipient + ".";
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (value("website") || sending || !validate()) return;
  if (direct) return submitDirect();
  const {body, href} = mailDraft();
  if (href.length > 1800) {
    manual(body, picked ? "Bei langen Anfragen kann Ihr E-Mail-Programm den Text kürzen. Falls nötig, kopieren Sie hier die vollständige Anfrage." : "Bitte kopieren Sie den vollständigen Text in eine neue E-Mail.");
    if (picked) window.location.href = href;
    return;
  }
  field("rq-manual").hidden = true;
  field("rq-status").textContent = "Kein E-Mail-Programm geöffnet? Kopieren Sie den Anfragetext und senden Sie ihn an " + recipient + ".";
  window.location.href = href;
});

field("rq-copy").addEventListener("click", async () => {
  if (!validate()) return;
  const {body} = mailDraft();
  const stamp = revision;
  try {
    await navigator.clipboard.writeText(body);
    if (stamp !== revision) return;
    field("rq-manual").hidden = true;
    field("waNext").hidden=false;
    field("rq-status").textContent = picked ? "Text kopiert. Der WhatsApp-Link enthält bereits Ihre Kalkulation." : "Text kopiert. In WhatsApp oder eine E-Mail an " + recipient + " einfügen und absenden.";
  } catch {
    if (stamp === revision) manual(body, "Bitte kopieren Sie den markierten Text in Ihre E-Mail.");
  }
});

for (const [key, service] of Object.entries(services)) select.add(new Option(service.name,key));
document.querySelectorAll('a[href="#anfrage"][data-service]').forEach(link => {
  link.addEventListener("click", () => {
    useEstimate("");
    selectService(link.dataset.service);
    if (!link.dataset.work) return;
    const box = Array.from(field("workChecks").querySelectorAll("input"))
      .find(input => input.value === link.dataset.work);
    if (box) {
      box.checked = true;
      refresh();
    }
  });
});
select.addEventListener("change", () => selectService(select.value));
form.addEventListener("input", event => {
  if (event.target === select) return;
  if (event.target === field("intent")){
    const callback=event.target.selectedIndex===3;
    field("customerContact").inputMode=callback?"tel":"text";
    form.querySelector('label[for="customerContact"]').textContent=callback?"Telefon für Rückruf *":"Telefon oder E-Mail *";
    showError("customerContact","");
  }
  const id = event.target.type === "checkbox" ? "works" : event.target.id;
  if (id && field(id+"Error")) showError(id, "");
  refresh();
});
function useEstimate(text){
  picked=text;
  field("picked").hidden=!text;
  field("regular").hidden=field("rq-details").hidden=!!text;
  form.querySelector(".rq-note").textContent=text?"Ergänzen Sie Ort und Kontaktdaten. * Pflichtfeld":"Wählen Sie die Arbeiten aus. * Pflichtfeld";
  refresh();
}
field("unpick").onclick=()=>useEstimate("");
document.addEventListener("useprice",e=>useEstimate(e.detail.summary));
let linked=false;
document.addEventListener("pricechange",e=>{
  if(picked || linked) {
    linked=true;
    useEstimate(e.detail);
    if(!picked) form.querySelector(".rq-note").textContent="Die Berechnung ist unvollständig. Bitte oben ergänzen oder die Arbeiten hier selbst wählen.";
  }
});
field("unpick").addEventListener("click",()=>{linked=false});
form.addEventListener("input",()=>{if(!picked) linked=false});
document.querySelectorAll("a[data-service]").forEach(el=>el.addEventListener("click",()=>{linked=false}));
if(navigator.share && navigator.canShare){
  field("shareJob").hidden=field("shareFiles").hidden=false;
  field("shareJob").onclick=async()=>{
    if(!validate()) return;
    const files=[...field("photos").files];
    const payload={text:mailDraft().body};
    if(files.length) payload.files=files;
    try{
      if(!navigator.canShare(payload)) throw Error();
      await navigator.share(payload);
      field("rq-status").textContent="Bitte prüfen Sie den Versand in Ihrer App.";
    }catch(error){
      if(error.name!=="AbortError") field("rq-status").textContent="Teilen nicht möglich. Bitte kopieren Sie den Text und fügen Sie die Dateien in Ihrer App hinzu.";
    }
  };
}
field("date").min = dateToday();
selectService("trockenbau");
form.hidden = false;
})();
