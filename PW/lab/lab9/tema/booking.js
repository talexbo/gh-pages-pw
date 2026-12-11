// booking.js – Lab 9: conditions, events and changing the page from JavaScript
// This file belongs to booking.html only (calculator.html keeps its own script.js).
// Open DevTools (F12 -> Console) to see errors and console.log() messages.

const PRICE_PER_PERSON = 80;   // lei, fixed value -> const

// Elements of the page, found once (getElementById, as in Lab 8).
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


// ---------- [2] Conditions: if / else if / else ----------
// Returns the discount (in percent) for a group. The first condition that is true wins.
function getDiscount(people) {
  if (people >= 200) {
    return 20;
  } else if (people >= 2) {
    return 10;
  } else {
    return 0;
  }
}
console.log(getDiscount(3), getDiscount(7), getDiscount(12));

// Total price for the group, using the discount from getDiscount().
function getTotal(people) {
  const discount = getDiscount(people);
  return people * PRICE_PER_PERSON * (100 - discount) / 100;
}

console.log(getDiscount(3), getDiscount(7), getDiscount(12));   // 0 10 20


// ---------- [3] Events: addEventListener ----------
// updatePreview() runs every time the user changes the number of people.
//function updatePreview() {
//  const people = parseInt(peopleInput.value, 10);
//  if (isNaN(people) || people < 1) {
//    preview.textContent = "Scrie numărul de persoane ca să vezi prețul.";
//    return;
//  }
//  preview.textContent =
//    "Reducere: " + getDiscount(people) + "% · Total estimat: " + getTotal(people).toFixed(2) + " lei";
//}

funtion updatePreview() {
  const vulturari = parseInt(peopleInput.value, 10);
  if (isNaN(vulturari))
}

// addEventListener(event, function): when the event happens, the browser calls the function.
peopleInput.addEventListener("input", updatePreview);   // "input" = every change in the field

resetBtn.addEventListener("click", function () {         // "click" = the button was pressed
  form.reset();          // puts every field back to its starting value
  clearErrors();
  result.hidden = true;
  updatePreview();
});

updatePreview();         // show the preview once when the page opens


// ---------- [4] Validating the form when it is submitted ----------
// Shows an error under a field and (see [5]) marks the field in red.
function showError(index, message) {
  errorBoxes[index].textContent = message;
  fields[index].classList.add("is-invalid");        // [5] Bootstrap class: red border
  fields[index].classList.remove("is-valid");
}

function showOk(index) {
  fields[index].classList.add("is-valid");          // [5] Bootstrap class: green border
}

function clearErrors() {
  for (let i = 0; i < fields.length; i++) {
    errorBoxes[i].textContent = "";
    fields[i].classList.remove("is-invalid", "is-valid");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();      // stops the browser from sending/reloading the page: we check first
  clearErrors();
  let isValid = true;          // becomes false at the first error found

  // Name: at least 3 characters and a space between first name and last name.
  const fullName = nameInput.value.trim();
  if (fullName.length < 3 || fullName.indexOf(" ") === -1) {
    showError(0, "Scrie prenumele și numele, separate printr-un spațiu.");
    isValid = false;
  } else {
    showOk(0);
  }

  // E-mail: "@" not at the start, then a "." after it, and not at the end.
  const email = emailInput.value.trim();
  const at = email.indexOf("@");
  const dot = email.lastIndexOf(".");
  if (at > 0 && dot > at + 1 && dot < email.length - 1) {   // && = "and": all three must be true
    showOk(1);
  } else {
    showError(1, "Scrie o adresă de e-mail validă, de exemplu nume@exemplu.ro.");
    isValid = false;
  }

  // Number of people: a whole number between 1 and 30.
  const people = parseInt(peopleInput.value, 10);
  if (isNaN(people) || people < 1 || people > 30) {         // || = "or": one true condition is enough
    showError(2, "Numărul de persoane trebuie să fie între 1 și 30.");
    isValid = false;
  } else {
    showOk(2);
  }

  // Checkbox: .checked is true or false.
  if (!termsInput.checked) {                                // ! = "not"
    showError(3, "Trebuie să confirmi că ai citit regulile de siguranță.");
    isValid = false;
  } else {
    showOk(3);
  }

  if (isValid) {
    // textContent is used because the name was typed by the user (it is shown as plain text).
    result.textContent =
      "Rezervare înregistrată pentru " + fullName + ": " + people + " persoane, " +
      "reducere " + getDiscount(people) + "%, total " + getTotal(people).toFixed(2) + " lei.";
    result.hidden = false;
  } else {
    result.hidden = true;
  }
});


// ---------- [5] Changing the look of the page: classList ----------
// classList.toggle("x") adds the class if it is missing and removes it if it is there.
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");              // style.css defines body.dark-mode
  const isDark = document.body.classList.contains("dark-mode");   // true or false
  themeBtn.textContent = isDark ? "Mod luminos" : "Mod întunecat";
  themeBtn.setAttribute("aria-pressed", isDark);            // tells screen readers if it is "on"
});
