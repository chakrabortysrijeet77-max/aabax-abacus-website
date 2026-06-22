const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const modal = document.querySelector("#enquiryModal");
const openModalButtons = document.querySelectorAll(".open-enquiry");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

const refreshIcons = () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

const openModal = () => {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector("input")?.focus();
};

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

openModalButtons.forEach((button) => button.addEventListener("click", openModal));
closeModalButtons.forEach((button) => button.addEventListener("click", closeModal));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

const animateCounter = (element) => {
  const target = Number(element.dataset.count);
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.floor(target * eased).toLocaleString("en-IN");
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      if (!countersStarted && entry.target.classList.contains("stats-grid")) {
        counters.forEach(animateCounter);
        countersStarted = true;
      }
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal, .stats-grid").forEach((element) => observer.observe(element));

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) {
      note.textContent = form.dataset.success || "Thank you. AABAX will contact you shortly.";
    }
    form.reset();
  });
});

window.addEventListener("load", refreshIcons);
document.addEventListener("DOMContentLoaded", refreshIcons);
