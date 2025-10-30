import { getNames } from "country-list";

/**
 * Display all country names as options in a select/option dropdown input
 */
function populateCountrySelect() {
  // TODO: retrieve select#country-select
  const select = document.getElementById("country-select");

  // TODO: create/append default option value
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "--Select your country--";
  defaultOption.selected = true;
  select.appendChild(defaultOption);

  // TODO: loop through getNames and create/append option values for each country
  getNames().forEach((country) => {
    const option = document.createElement("option");
    option.textContent = country;
    select.appendChild(option);
  });
}

populateCountrySelect();
