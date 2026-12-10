// script.js – Lab 8: variables, strings and calculations
// The browser reads this file from top to bottom when calculator.html loads.
// Open DevTools (F12 -> Console) to see the console.log() messages.

// ---------- [2] Variables ----------
// const = a value that does not change; let = a value that can change.
// (The examples from the lecture use "var". It works too, but let/const are the modern way.)
const clubName = "Vulturhaleală";      // string (text)
const foundedYear = 2026;               // number
let stocPrada = 48;
const esteOnline = true;

console.log(clubName, typeof clubName);                    // Clubul Pedala string
console.log(foundedYear, typeof foundedYear);              // 2019 number
console.log(stocPrada, typeof stocPrada);
console.log(esteOnline, typeof esteOnline);

stocPrada += 5;

// document.getElementById("...") finds the element with this id on the page.
// .textContent = "..." replaces the text inside that element.
document.getElementById("variables-result").textContent =
  clubName + " s-a deschis în " + foundedYear + ". Prăzi vii în stoc: " + stocPrada + ". Magazin online: " + esteOnline + ".";


// ---------- [3] Strings ----------
const tourName = "Iepure viu";

console.log(tourName.length);           // 16
console.log(tourName.toUpperCase());    // TURA LACUL VERDE

const stringLines = [
  "Textul: " + tourName,
  "Lungimea (length): " + tourName.length,
  "Majuscule (toUpperCase): " + tourName.toUpperCase(),
  "Litere mici (toLowerCase): " + tourName.toLowerCase(),
  "Primele 4 caractere (slice): " + tourName.slice(0, 4),
  // substr(start, length) is the older method; it still works but slice() is recommended.
  "Primele 4 caractere (substr): " + tourName.substr(0, 4),
  "Poziția cuvântului viu (indexOf): " + tourName.indexOf("viu"),
  "După înlocuire (replace): " + tourName.replace("viu", "proaspăt"),
  // Template literal: backticks and ${...} put values inside text.
  `Cu backtick: ${tourName} are ${tourName.length} caractere`
];
// "\n" = new line (the .output class in style.css shows it as a line break)
document.getElementById("strings-result").textContent = stringLines.join("\n");


// ---------- [4] Function with strings: formatName() ----------
// Called from the button (onclick="formatName()" in calculator.html).
function formatName() {
  const fullName = document.getElementById("full-name").value.trim(); // trim() removes spaces at both ends
  const output = document.getElementById("name-result");

  const spaceIndex = fullName.indexOf(" ");   // position of the first space, or -1 if there is none
  if (spaceIndex === -1) {
    output.textContent = "Scrie denumirea produsului din două cuvinte.";
    return;                                    // stop here: nothing more to do
  }

  const firstName = fullName.slice(0, spaceIndex);        // everything before the space
  const lastName = fullName.slice(spaceIndex + 1);        // everything after the space

  output.textContent =
    "Produs: " + firstName + "\n" +
    "Sortiment: " + lastName.toUpperCase() + "\n" +
    "Inițiale: " + firstName.charAt(0).toUpperCase() + "." + lastName.charAt(0).toUpperCase() + ".";
}


// ---------- [5] Functions with numbers: percentOf() and calculateTotal() ----------
// Standard VAT rate in Romania since 1 August 2025 (check it again before using it in a real project).
const VAT_RATE = 21;

const produse = { iepure: [60, "lei", 0.30, 0.95], gaina: [30, "lei", 0.40, 0.85],
  cangur: [100, "lei", 0.25, 0.90], viezure: [200, "dinari", 0.20, 0.75] };

function actualizeazaHrana(actualizeazaPret) {
  const produs = produse[document.getElementById("produs").value];
  const vultur = document.getElementById("tip-vultur").selectedOptions[0];
  document.getElementById("consum").value = (produs[2] * Number(vultur.dataset.factor)).toFixed(2);
  if (actualizeazaPret) {
    document.getElementById("price").value = produs[0];
    document.getElementById("unitate-pret").textContent = produs[1] + "/kg";
  }
}

// A function with two parameters that returns a value.
function percentOf(value, percent) {
  return value * percent / 100;
}

// Called from the button (onclick="calculateTotal()" in calculator.html).
function calculateTotal() {
  const numarVulturi = parseInt(document.getElementById("numar-vulturi").value, 10);
  const consum = parseFloat(document.getElementById("consum").value);
  const pret = parseFloat(document.getElementById("price").value);
  const discountPercent = parseFloat(document.getElementById("discount").value);
  const produs = produse[document.getElementById("produs").value];
  const numeProdus = document.getElementById("produs").selectedOptions[0].textContent;
  const output = document.getElementById("total-result");

  if (isNaN(numarVulturi) || numarVulturi < 1 || isNaN(consum) || consum <= 0 || isNaN(pret) || pret < 0) {
    output.textContent = "Introdu un număr de vulturi, un consum și un preț valide.";
    return;
  }
  if (isNaN(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    output.textContent = "Reducerea trebuie să fie un număr între 0 și 100.";
    return;
  }
  const cantitate = numarVulturi * consum;
  const subtotal = cantitate * pret;
  const discountValue = percentOf(subtotal, discountPercent);
  const vat = percentOf(subtotal - discountValue, VAT_RATE);
  const total = subtotal - discountValue + vat;
  output.textContent = [
    "Cantitate de " + numeProdus + ": " + cantitate.toFixed(2) + " kg/zi",
    "Subtotal: " + subtotal.toFixed(2) + " " + produs[1],
    "Reducere: " + (-discountValue).toFixed(2) + " " + produs[1],
    "TVA: " + vat.toFixed(2) + " " + produs[1],
    "Preț total: " + total.toFixed(2) + " " + produs[1],
    "Nivel de satisfacție a păsării: " + Math.round(produs[3] * 100) + "%"
  ].join("\n");
}

actualizeazaHrana(true);
document.getElementById("produs").addEventListener("change", function () { actualizeazaHrana(true); });
document.getElementById("tip-vultur").addEventListener("change", function () { actualizeazaHrana(false); });
