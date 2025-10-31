import { getNames, getCode } from "country-list";
import postalCodes from "postal-codes-js";

const countrySelect = document.getElementById("country-select");
const postalCodeField = document.getElementById("postal-code");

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
  countrySelect.addEventListener("change", checkPostalCode);
  postalCodeField.addEventListener("input", checkPostalCode);
}

/**
 * Checks the validity of the user's postal code input
 *  - If a country has not been selected, it raises an error message to the user, saying that you must
 *    select a country before filling out the postal code
 *  - Else if the postal code is incorrect, it indicates that the postal code is invalid for the selected country
 * @param {string} countryName - the country selected by the user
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
