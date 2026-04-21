const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const routeButtons = [...document.querySelectorAll("[data-route]")];

function navigate(route) {
  pages.forEach((page) => page.classList.toggle("active", page.id === route));
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.route === route));
  window.location.hash = route;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

routeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const route = btn.dataset.route;
    if (route) navigate(route);
  });
});

const startRoute = window.location.hash.replace("#", "") || "home";
navigate(startRoute);

window.addEventListener("hashchange", () => {
  const route = window.location.hash.replace("#", "") || "home";
  if (pages.find((p) => p.id === route)) navigate(route);
});
