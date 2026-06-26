const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const galleryImage = document.querySelector("[data-gallery-image]");
const galleryTitle = document.querySelector("[data-gallery-title]");
const galleryText = document.querySelector("[data-gallery-text]");
const galleryTabs = document.querySelectorAll(".gallery-tab");
const revealItems = document.querySelectorAll(".reveal");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

galleryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    galleryTabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");

    galleryImage.style.opacity = "0";
    window.setTimeout(() => {
      galleryImage.src = tab.dataset.image;
      galleryImage.alt = `${tab.dataset.title} by Snug and Snuggle`;
      galleryTitle.textContent = tab.dataset.title;
      galleryText.textContent = tab.dataset.text;
      galleryImage.style.opacity = "1";
    }, 160);
  });
});

galleryImage.style.transition = "opacity 0.22s ease";

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
);

revealItems.forEach((item) => revealObserver.observe(item));
