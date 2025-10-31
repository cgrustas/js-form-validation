import "./styles/reset.css";
import "./styles/styles.css";
import { getNames, getCode } from "country-list";
import postalCodes from "postal-codes-js";

const emailField = document.getElementById("email");
const countrySelect = document.getElementById("country-select");
const postalCodeField = document.getElementById("postal-code");
const passwordField = document.getElementById("password");
const confirmPasswordField = document.getElementById("confirm-password");
const form = document.querySelector("form");

/**
 * Initializes form elements and their accompanying validators for a form that collects
 * Email, Country, Postal Code, Password, and Password Confirmation fields.
 */
(function init() {
  populateCountrySelect();
  attachValidationListeners();
})();

/**
 * Display all country names as options in a select/option dropdown
 */
function populateCountrySelect() {
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "--Select your country--";
  defaultOption.selected = true;
  countrySelect.appendChild(defaultOption);

  getNames().forEach((country) => {
    const option = document.createElement("option");
    option.textContent = country;
    countrySelect.appendChild(option);
  });
}

/**
 * Link form controls to their corresponding validation functions
 * Activates live inline validation to inform the user whether a field is valid
 */
function attachValidationListeners() {
  emailField.addEventListener("input", checkEmail);
  countrySelect.addEventListener("change", checkPostalCode);
  postalCodeField.addEventListener("input", checkPostalCode);
  passwordField.addEventListener("input", checkPassword);
  confirmPasswordField.addEventListener("input", checkConfirmPassword);
  form.addEventListener("submit", (e) => handleFormSubmission(e));
}

/**
 * Validates the user's email input.
 * If
 */
function checkEmail() {
  if (emailField.validity.typeMismatch) {
    emailField.setCustomValidity("Please enter a valid email address");
    emailField.reportValidity();
  } else {
    emailField.setCustomValidity("");
  }
}

/**
 * Validates the user's postal code input.
 * Reports error messages to the guide the user on invalid inputs.
 * A postal code is valid if:
 *  - the user selects a country from the country select
 *  - the postal code matches the country-specific postal code guidelines
 */
function checkPostalCode() {
  const countryName = countrySelect.value;

  if (!countryName) {
    postalCodeField.setCustomValidity("Please select a country first");
    postalCodeField.reportValidity();
    return;
  }

  const countryCode = getCode(countryName);
  console.log(countryCode);
  const postalCode = postalCodeField.value;
  const isValid = postalCodes.validate(countryCode, postalCode);
  console.log("Validation result:", isValid, "for", countryCode, postalCode);

  if (postalCodes.validate(countryCode, postalCode) !== true) {
    console.log("Hello");
    postalCodeField.setCustomValidity(`Invalid postal code for ${countryName}`);
    postalCodeField.reportValidity();
    return;
  } else {
    postalCodeField.setCustomValidity("");
  }
}

/**
 * Validates the user's password input.
 * Reports error messages to the guide the user on invalid inputs.
 * A valid password is between 8 and 16 characters (inclusive).
 */
function checkPassword() {
  if (passwordField.validity.tooShort) {
    passwordField.setCustomValidity("Password must be at least 8 characters");
    passwordField.reportValidity();
  } else if (passwordField.validity.tooLong) {
    passwordField.setCustomValidity("Password must no more than 16 characters");
    passwordField.reportValidity();
  } else {
    passwordField.setCustomValidity("");
  }
}

/**
 * Validates the user's 'confirm password' input.
 * Reports error messages to the guide the user on invalid inputs.
 * A confirm password is valid if it matches the valid password.
 */
function checkConfirmPassword() {
  if (confirmPasswordField.value !== passwordField.value) {
    confirmPasswordField.setCustomValidity("Passwords don't match");
    confirmPasswordField.reportValidity();
  } else {
    confirmPasswordField.setCustomValidity("");
  }
}

/**
 * Handles the form submission.
 * Clears the form if all form controls are valid.
 * Prevents submission if an invalid form control exists.
 */
function handleFormSubmission(event) {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
  } else {
    form.reset();
  }
}
