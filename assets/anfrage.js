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
      "Deckenbekleidung"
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

  montage:{
    name:"Montagehilfe",
    works:[
      "Möbelmontage",
      "Küchenmontagehilfe",
      "Demontage",
      "Allgemeine Montagehilfe"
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
const recipient = "Hochdruckreinigung44@gmail.com";
const select = field("serviceSelect");
const number = new Intl.NumberFormat("de-DE", {maximumFractionDigits: 2});
const drafts = new Map();
let active;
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
    ["Projektort", value("city") || "Noch offen"],
    ["Wunschtermin", date ? date.split("-").reverse().join(".") : "Nach Absprache"]
  ];
  const area = decimal(value("area"));
  const hours = decimal(value("hours"));
  if (area) details.push(["Fläche", area + " m²"]);
  if (hours) details.push(["Zeitaufwand", hours + " Std."]);
  for (const el of field("extraFields").querySelectorAll("select")) {
    if (el.value) details.push([el.dataset.label,el.value]);
  }
  return details;
}

function refresh() {
  ++revision;
  field("rq-status").textContent = "";
  field("rq-manual").hidden = true;
  field("rq-text").value = "";
  const rows = projectInfo().map(([caption, text]) => {
    const row = document.createElement("div");
    const key = document.createElement("dt");
    const item = document.createElement("dd");
    key.textContent = caption;
    item.textContent = text;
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
  const email = /^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(str);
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
    works:!works().length && "Bitte wählen Sie mindestens eine Arbeit aus.",
    date:(field("date").validity.badInput || (value("date") &&
          (value("date") < dateToday() || value("date").length !== 10))) &&
          "Bitte wählen Sie heute oder einen späteren Tag.",
    area:value("area") && !decimal(value("area")) && "Bitte geben Sie eine Fläche größer als null ein, z. B. 35,5.",
    hours:value("hours") && !decimal(value("hours")) && "Bitte geben Sie eine Stundenzahl größer als null ein, z. B. 8.",
    customerName:!value("customerName") && "Bitte geben Sie Ihren Namen ein.",
    customerContact:!contactValid(value("customerContact")) && "Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse ein."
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
  const subject = "Projektanfrage – " + services[active].name;
  const lines = [
    "Guten Tag,",
    "",
    "bitte erstellen Sie mir ein unverbindliches Angebot für folgendes Projekt.",
    "",
    ...projectInfo().map(([caption, text]) => caption + ": " + text),
    "",
    ...(value("message") ? [value("message"), ""] : []),
    "Für Rückfragen erreichen Sie mich unter " + value("customerContact") + ".",
    "",
    "Mit freundlichen Grüßen",
    value("customerName")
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

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validate()) return;
  const {body, href} = mailDraft();
  if (href.length > 1800) {
    manual(body, "Der Text ist zu lang für einen E-Mail-Link. Bitte kopieren Sie ihn vollständig in eine neue E-Mail.");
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
    field("rq-status").textContent = "Anfragetext kopiert. Bitte in eine E-Mail an " + recipient + " einfügen und absenden.";
  } catch {
    if (stamp === revision) manual(body, "Bitte kopieren Sie den markierten Text in Ihre E-Mail.");
  }
});

for (const [key, service] of Object.entries(services)) select.add(new Option(service.name,key));
document.querySelectorAll('a[href="#anfrage"][data-service]').forEach(link => {
  link.addEventListener("click", () => selectService(link.dataset.service));
});
select.addEventListener("change", () => selectService(select.value));
form.addEventListener("input", event => {
  if (event.target === select) return;
  const id = event.target.type === "checkbox" ? "works" : event.target.id;
  if (id && field(id+"Error")) showError(id, "");
  refresh();
});
field("date").min = dateToday();
selectService("trockenbau");
form.hidden = false;
})();
