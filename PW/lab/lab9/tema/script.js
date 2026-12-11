// script.js – Lab 8: variables, strings and calculations
// The browser reads this file from top to bottom when calculator.html loads.
// Open DevTools (F12 -> Console) to see the console.log() messages.

// ---------- [2] Variables ----------
const numeMagazin = "Vulturhaleală";
const anInfiintare = 2026;
let stocPrada = 48;
const esteOnline = true;
const numarProduse = 4;

stocPrada += 5;

console.log(numeMagazin, typeof numeMagazin);
console.log(anInfiintare, typeof anInfiintare);
console.log(stocPrada, typeof stocPrada);
console.log(esteOnline, typeof esteOnline);
console.log(numarProduse, typeof numarProduse);

document.getElementById("variables-result").textContent =
  `${numeMagazin} s-a deschis în ${anInfiintare}. Prăzi vii: ${stocPrada}. Produse: ${numarProduse}. Online: ${esteOnline}.`;


// ---------- [3] Strings ----------
const numeProdus = "Hrană vultur";

const liniiSir = [
  //numeProdus,
  //numeProdus.length,
  //numeProdus.toUpperCase(),
  //numeProdus.toLowerCase(),
  //numeProdus.slice(0, 4),
  //numeProdus.substr(0, 4),
  //numeProdus.indexOf("vultur"),
  //numeProdus.replace("vultur", "pradă"),
 `Denumirea "${numeProdus}" are ${numeProdus.length} caractere`
];
document.getElementById("strings-result").textContent = liniiSir.join("\n");
console.log(liniiSir.join("\n"));


// ---------- [4] Function with strings: formatName() ----------
function formatName() {
  const numeVultur = document.getElementById("full-name").value.trim().replace(/\s+/g, " ");
  const rezultat = document.getElementById("name-result");
  const spatiu = numeVultur.indexOf(" ");

  if (spatiu < 1 || spatiu === numeVultur.length - 1) {
    rezultat.textContent = "Introdu prenumele și numele vulturului, separate printr-un spațiu.";
    return;
  }

  const primul = numeVultur.slice(0, spatiu);
  const rest = numeVultur.slice(spatiu + 1);
  const cantitateSaptamanala = parseFloat(document.getElementById("cantitate").value) * 7;
  const initiale = primul.charAt(0).toUpperCase() + "." + rest.charAt(0).toUpperCase() + ".";
  const numeFormatat = primul + " " + rest.toUpperCase() + " (" + initiale + ")";

  if (isNaN(cantitateSaptamanala) || cantitateSaptamanala <= 0) {
    rezultat.textContent = numeFormatat;
    return;
  }

  rezultat.textContent = numeFormatat + " are nevoie de " + cantitateSaptamanala.toFixed(2) + " kg de hrană pentru o săptămână";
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
  const numarVulturi = parseInt(document.getElementById("numar-vulturi").value, 10);
  const cantitate = parseFloat(document.getElementById("cantitate").value);
  const produs = produse[document.getElementById("produs").value];
  const procentReducere = document.getElementById("cupon").value.trim() === "VULTUR30" ? 30 : 0;
  const rezultat = document.getElementById("total-result");
  rezultat.textContent = procentReducere + "%";

  if (isNaN(numarVulturi) || numarVulturi < 1 || isNaN(cantitate) || cantitate <= 0) {
    return;
  }

  const totalKg = numarVulturi * cantitate;
  const subtotal = totalKg * produs.pret;
  const reducere = percentOf(subtotal, procentReducere);
  const dupaReducere = subtotal - reducere;
  const tva = percentOf(dupaReducere, VAT_RATE);
  const total = dupaReducere + tva;
  console.log(total.toFixed(2));
}

actualizeazaHrana();
document.getElementById("produs").addEventListener("change", actualizeazaHrana);
document.getElementById("tip-vultur").addEventListener("change", actualizeazaHrana);
