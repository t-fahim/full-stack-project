const countryCardsContainer = document.querySelector("#country-card-container");

let displayCount = 12;
let countries = data;

const populateCountryCards = () => {
  //   console.log(countries.length);
  countryCardsContainer.innerHTML = "";
  if (countries.length === 0) {
    countryCardsContainer.innerHTML =
      "<p class='countries-error'>No countries found matching the criteia.</p>";

    document.getElementById("show-more").style.display = "none";
    return;
  }
  const loopCounter = Math.min(displayCount, countries.length);
  for (let i = 0; i < loopCounter; i++) {
    const country = countries[i];
    const card = document.createElement("div");
    card.classList.add("country-card");
    const img = document.createElement("img");
    const name = document.createElement("h2");
    const population = document.createElement("p");
    const capital = document.createElement("p");
    const region = document.createElement("p");
    img.src = country.flags.svg;
    img.alt = country.name.common;
    name.textContent = country.name.official;
    population.textContent = country.population;
    capital.textContent = country.capital;
    region.textContent = country.region;
    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(population);
    card.appendChild(capital);
    card.append(region);
    card.addEventListener("click", () => {
      countryCardHandler(country);
    });
    countryCardsContainer.appendChild(card);
  }
  const showMoreBtn = document.getElementById("show-more");
  if (displayCount < countries.length) {
    showMoreBtn.style.display = "block";
  } else {
    showMoreBtn.style.display = "none";
  }
};

const filterData = () => {
  const nameInput = document
    .getElementById("country-input")
    .value.trim()
    .toLowerCase();
  const regionInput = document.getElementById("region-select").value;
  const populationInput = document.getElementById("population-input").value;
  const regex = new RegExp(/^[a-zA-Z -]*$/);
  if (!regex.test(nameInput)) {
    alert("Enter valid Country Name.");
    return;
  }
  if (populationInput && Number(populationInput) > 1500000000) {
    alert("Country’s population cannot be greater than 1.5 billion.");
    return;
  }
  countries = data.filter((country) => {
    const matchesName =
      country.name.common.toLowerCase().includes(nameInput) ||
      country.name.official.toLowerCase().includes(nameInput);
    const matchesRegion = regionInput === "" || country.region === regionInput;
    const matchesPopulation = country.population >= Number(populationInput);
    return matchesName && matchesRegion && matchesPopulation;
  });
  displayCount = 12;
  populateCountryCards();
};

const showMoreHandler = () => {
  displayCount += 10;
  populateCountryCards();
};

function getFormattedNames(list) {
  if (!list || list.length === 0) {
    return "";
  }
  let result = [];
  for (let i = 0; i < list.length; i++) {
    let itemVlaue = list[i].name;
    if (itemVlaue) {
      result.push(itemVlaue);
    }
  }
  return result.join(", ");
}

function countryCardHandler(country) {
  const queryString =
    "?name=" +
    encodeURIComponent(country.name.official) +
    "&flag=" +
    encodeURIComponent(country.flags.svg) +
    "&population=" +
    encodeURIComponent(country.population) +
    "&region=" +
    encodeURIComponent(country.region) +
    "&subregion=" +
    encodeURIComponent(country.subregion) +
    "&capital=" +
    encodeURIComponent(country.capital) +
    "&currencies=" +
    encodeURIComponent(getFormattedNames(country.currencies)) +
    "&languages=" +
    encodeURIComponent(getFormattedNames(country.languages));

  window.location.href = "detail.html" + queryString;
}

document.addEventListener("DOMContentLoaded", () => {
  populateCountryCards();
  const nameInput = document.getElementById("country-input");
  nameInput.addEventListener("input", filterData);
  const regionSelect = document.getElementById("region-select");
  regionSelect.addEventListener("change", filterData);
  const populationInput = document.getElementById("population-input");
  populationInput.addEventListener("input", filterData);
  const showMoreBtn = document.getElementById("show-more");
  showMoreBtn.addEventListener("click", showMoreHandler);
});
