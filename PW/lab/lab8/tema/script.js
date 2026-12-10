// script.js – Lab 8: variables, strings and calculations
// The browser reads this file from top to bottom when calculator.html loads.
// Open DevTools (F12 -> Console) to see the console.log() messages.

// ---------- [2] Variables ----------
const numeMagazin = "Vulturhaleală";
const anInfiintare = 2026;
let stocPrada = 48;
const esteOnline = true;
const numarProduse = 4;

console.log(numeMagazin, typeof numeMagazin);
console.log(anInfiintare, typeof anInfiintare);
console.log(stocPrada, typeof stocPrada);
console.log(esteOnline, typeof esteOnline);
console.log(numarProduse, typeof numarProduse);

stocPrada += 5;
document.getElementById("variables-result").textContent =
  numeMagazin + " s-a deschis în " + anInfiintare + ". Prăzi vii: " + stocPrada + ". Produse: " + numarProduse + ". Online: " + esteOnline + ".";


// ---------- [3] Strings ----------
const numeProdus = "Iepure viu";

const liniiSir = [
  "Produs: " + numeProdus,
  "Lungime: " + numeProdus.length,
  "Majuscule: " + numeProdus.toUpperCase(),
  "Litere mici: " + numeProdus.toLowerCase(),
  "Primele 4 caractere (slice): " + numeProdus.slice(0, 4),
  "Primele 4 caractere (substr): " + numeProdus.substr(0, 4),
  "Poziția cuvântului viu: " + numeProdus.indexOf("viu"),
  "După înlocuire: " + numeProdus.replace("viu", "proaspăt"),
  `Oferta ${numeProdus} are ${numeProdus.length} caractere`
];
document.getElementById("strings-result").textContent = liniiSir.join("\n");


// ---------- [4] Function with strings: formatName() ----------
function formatName() {
  const denumire = document.getElementById("full-name").value.trim().replace(/\s+/g, " ");
  const rezultat = document.getElementById("name-result");
  const spatiu = denumire.indexOf(" ");

  if (spatiu < 1 || spatiu === denumire.length - 1) {
    rezultat.textContent = "Denumire: două cuvinte";
    return;
  }

  const primul = denumire.slice(0, spatiu);
  const rest = denumire.slice(spatiu + 1);
  rezultat.textContent =
    "Produs: " + primul + "\n" +
    "Sortiment: " + rest.toUpperCase() + "\n" +
    "Inițiale: " + primul.charAt(0).toUpperCase() + "." + rest.charAt(0).toUpperCase() + ".";
}


// ---------- [5] Functions with numbers: percentOf() and calculateTotal() ----------
const VAT_RATE = 21;

const produse = {
  iepure: { pret: 60, moneda: "lei", consum: 0.30, satisfactie: 0.95 },
  gaina: { pret: 30, moneda: "lei", consum: 0.40, satisfactie: 0.85 },
  cangur: { pret: 100, moneda: "lei", consum: 0.25, satisfactie: 0.90 },
  viezure: { pret: 200, moneda: "dinari", consum: 0.20, satisfactie: 0.75 }
};

function actualizeazaHrana() {
  const produs = produse[document.getElementById("produs").value];
  const tipVultur = document.getElementById("tip-vultur").selectedOptions[0];
  document.getElementById("cantitate").value = (produs.consum * Number(tipVultur.dataset.consum)).toFixed(2);
}

function percentOf(value, percent) {
  return value * percent / 100;
}

function calculateTotal() {
  const campNumar = document.getElementById("numar-vulturi").value;
  const numarVulturi = parseInt(campNumar, 10);
  const cantitate = parseFloat(document.getElementById("cantitate").value);
  const produs = produse[document.getElementById("produs").value];
  const tipVultur = document.getElementById("tip-vultur").selectedOptions[0];
  const procentReducere = document.getElementById("cupon").value.trim() === "VULTUR30" ? 30 : 0;
  const rezultat = document.getElementById("total-result");

  if (!Number.isInteger(Number(campNumar)) || isNaN(numarVulturi) || numarVulturi < 1 || isNaN(cantitate) || cantitate <= 0) {
    rezultat.textContent = "Număr vulturi/cantitate: valori invalide";
    return;
  }

  const totalKg = numarVulturi * cantitate;
  const subtotal = totalKg * produs.pret;
  const reducere = percentOf(subtotal, procentReducere);
  const dupaReducere = subtotal - reducere;
  const tva = percentOf(dupaReducere, VAT_RATE);
  const total = dupaReducere + tva;
  const satisfactie = Math.min(100, Math.round(produs.satisfactie * Number(tipVultur.dataset.satisfactie) * 100));
  rezultat.textContent = [
    "Vulturi: " + numarVulturi + " × " + tipVultur.textContent,
    "Cantitate de " + document.getElementById("produs").selectedOptions[0].textContent + ": " + totalKg.toFixed(2) + " kg/zi",
    "Reducere: " + procentReducere + "%",
    "Total cu TVA: " + total.toFixed(2) + " " + produs.moneda,
    "Nivel de satisfacție a păsării: " + satisfactie + "%"
  ].join("\n");
}

actualizeazaHrana();
document.getElementById("produs").addEventListener("change", actualizeazaHrana);
document.getElementById("tip-vultur").addEventListener("change", actualizeazaHrana);
