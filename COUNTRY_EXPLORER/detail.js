document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const name = decodeURIComponent(params.get("name"));
  const flag = decodeURIComponent(params.get("flag"));
  const population = decodeURIComponent(params.get("population"));
  const region = decodeURIComponent(params.get("region"));
  const subregion = decodeURIComponent(params.get("subregion"));
  const capital = decodeURIComponent(params.get("capital"));
  const currencies = decodeURIComponent(params.get("currencies"));
  const languages = decodeURIComponent(params.get("languages"));

  document.getElementById("country-name").textContent = name;
  document.getElementById("country-flag").src = flag;
  document.getElementById("population").textContent = population;
  document.getElementById("region").textContent = region;
  document.getElementById("subregion").textContent = subregion;
  document.getElementById("capital").textContent = capital;
  document.getElementById("currencies").textContent = currencies;
  document.getElementById("languages").textContent = languages;
});

const backButtonHandler = () => {
  window.location.href = "index.html";
};

document.addEventListener("DOMContentLoaded", () => {
  const backBtn = document.getElementById("back-btn");
  backBtn.addEventListener("click", backButtonHandler);
});
