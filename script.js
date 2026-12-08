/* FORJEN interactions: navigation, search, reveal effects and trainer modal */
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".search-panel");
const searchClose = document.querySelector(".search-close");
const searchInput = document.querySelector("#site-search");
const searchFeedback = document.querySelector(".search-feedback");
const videoModal = document.querySelector(".video-modal");
const playButton = document.querySelector(".play-button");
const modalClose = document.querySelector(".modal-close");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
}, { passive: true });

searchToggle.addEventListener("click", () => {
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) searchInput.focus();
});
searchClose.addEventListener("click", () => searchPanel.classList.remove("open"));
searchPanel.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = searchInput.value.trim().toLowerCase();
  if (!term) {
    searchFeedback.textContent = "Type a class, trainer or facility to search.";
    return;
  }
  const match = [...document.querySelectorAll("main h2, main h3, main .eyebrow")]
    .find((item) => item.textContent.toLowerCase().includes(term));
  if (match) {
    const section = match.closest("section") || match;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    searchFeedback.textContent = `Showing results for “${searchInput.value.trim()}”.`;
  } else {
    searchFeedback.textContent = `No on-page result for “${searchInput.value.trim()}”. Try “classes”, “trainer” or “facilities”.`;
  }
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

function openModal() {
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  modalClose.focus();
  document.body.style.overflow = "hidden";
}
function closeModal() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  playButton.focus();
}
playButton.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (videoModal.classList.contains("open")) closeModal();
    searchPanel.classList.remove("open");
    setMenu(false);
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
