// booking.js – Lab 9 (starter)
// Fișierul aparține doar paginii booking.html (calculator.html își păstrează script.js).
// Deschide DevTools (F12 -> Console) ca să vezi erorile și mesajele din console.log().
// Modelul complet este în model/booking.js: caută comentariile [2], [3], [4], [5].

const PRICE_PER_PERSON = 80;   // lei

// Elementele paginii, găsite o singură dată (getElementById, ca la Laboratorul 8).
const form = document.getElementById("booking-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const peopleInput = document.getElementById("people");
const termsInput = document.getElementById("terms");
const preview = document.getElementById("preview");
const result = document.getElementById("booking-result");
const resetBtn = document.getElementById("reset-btn");
const themeBtn = document.getElementById("theme-btn");

const fields = [nameInput, emailInput, peopleInput, termsInput];
const errorBoxes = [
  document.getElementById("name-error"),
  document.getElementById("email-error"),
  document.getElementById("people-error"),
  document.getElementById("terms-error")
];


// ---------- TODO 2: condiții (if / else if / else) ----------
// a) Scrie funcția getDiscount(people) care returnează reducerea în procente:
//    10 sau mai multe persoane -> 20, 5 sau mai multe -> 10, altfel 0.
//    Folosește if / else if / else și return.
// b) Scrie funcția getTotal(people) care returnează prețul grupului după reducere:
//    people * PRICE_PER_PERSON * (100 - reducerea) / 100
// c) Testează în consolă: console.log(getDiscount(3), getDiscount(7), getDiscount(12));  // 0 10 20
function getDiscount(people) {
  // ... scrie aici ...
}

function getTotal(people) {
  // ... scrie aici ...
}


// ---------- TODO 3: evenimente (addEventListener) ----------
// a) Scrie funcția updatePreview(): citește numărul de persoane din peopleInput (parseInt(..., 10)),
//    iar dacă este invalid (isNaN sau mai mic ca 1) scrie un mesaj în preview și iese cu return;
//    altfel scrie în preview: "Reducere: ...% · Total estimat: ... lei" (cu toFixed(2)).
// b) Leagă-o de eveniment:  peopleInput.addEventListener("input", updatePreview);
// c) Butonul „Șterge datele”: resetBtn.addEventListener("click", function () { ... });
//    în funcție: form.reset(); clearErrors(); result.hidden = true; updatePreview();
// d) Cheamă updatePreview() o dată la sfârșit, ca previzualizarea să apară când se deschide pagina.
function updatePreview() {
  // ... scrie aici ...
}


// ---------- TODO 4: validarea formularului la trimitere ----------
// a) Scrie funcțiile showError(index, message), showOk(index) și clearErrors()
//    (index = poziția câmpului în tablourile fields și errorBoxes de mai sus).
//    showError scrie mesajul în errorBoxes[index].textContent.
// b) form.addEventListener("submit", function (event) { ... });
//    în funcție: event.preventDefault(); clearErrors(); let isValid = true;
//    apoi verifici pe rând (la fiecare greșeală: showError(...) și isValid = false):
//      - nume: după trim(), cel puțin 3 caractere și conține un spațiu (indexOf(" ") !== -1)
//      - e-mail: "@" nu e pe prima poziție, după el urmează un "." (lastIndexOf), iar "." nu e ultimul caracter
//        (folosește && ca să pui toate condițiile împreună)
//      - persoane: parseInt, apoi isNaN(...) || mai mic ca 1 || mai mare ca 30
//      - checkbox: termsInput.checked trebuie să fie true
//    dacă isValid este true: scrie în result (textContent) un mesaj cu numele, numărul de persoane,
//    reducerea și totalul, și afișează-l cu result.hidden = false; altfel result.hidden = true.
function showError(index, message) {
  // ... scrie aici ...
}

function showOk(index) {
  // ... scrie aici ...
}

function clearErrors() {
  // ... scrie aici (parcurgi fields și errorBoxes cu un for) ...
}


// ---------- TODO 5: schimbarea aspectului din JavaScript (classList) ----------
// a) În showError adaugă clasa "is-invalid" câmpului: fields[index].classList.add("is-invalid");
//    în showOk adaugă "is-valid"; în clearErrors scoate-le: classList.remove("is-invalid", "is-valid");
// b) Butonul themeBtn: la click, document.body.classList.toggle("dark-mode");
//    apoi schimbă textul butonului între „Mod întunecat” și „Mod luminos”, după
//    document.body.classList.contains("dark-mode"), și actualizează
//    themeBtn.setAttribute("aria-pressed", ...) cu true sau false.
