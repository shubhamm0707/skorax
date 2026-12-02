const currentYear = new Date().getFullYear();

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = currentYear;
});
