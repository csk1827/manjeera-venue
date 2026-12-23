const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const languageOptions = document.querySelectorAll(".language-option");
const hero = document.querySelector(".hero");
const floatingActions = document.querySelector(".floating-actions");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

function setLanguage(language) {
  const isTelugu = language === "te";

  document.documentElement.lang = isTelugu ? "te" : "en";
  document.body.classList.toggle("lang-te", isTelugu);

  document.querySelectorAll("[data-en][data-te]").forEach((element) => {
    const translated = element.dataset[language];
    if (translated !== undefined) {
      element.innerHTML = translated;
    }
  });

  document.querySelectorAll("[data-en-aria][data-te-aria]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`${language}Aria`]);
  });

  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    const message = link.dataset[`wa${language === "te" ? "Te" : "En"}`];
    if (message) {
      link.href = `https://wa.me/919887766766?text=${encodeURIComponent(message)}`;
    }
  });

  languageOptions.forEach((option) => {
    const active = option.dataset.language === language;
    option.classList.toggle("active", active);
    option.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("manjeera-language", language);
  } catch (_) {}
}

languageOptions.forEach((option) => {
  option.addEventListener("click", () => setLanguage(option.dataset.language));
});

if ("IntersectionObserver" in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    floatingActions.hidden = entry.isIntersecting;
  });
  heroObserver.observe(hero);
}

let initialLanguage = "te";
try {
  initialLanguage = localStorage.getItem("manjeera-language") || "te";
} catch (_) {}
setLanguage(initialLanguage === "te" ? "te" : "en");
