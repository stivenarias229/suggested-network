const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-links");
const menuLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const progressBar = document.querySelector(".scroll-progress");
const backTopButton = document.querySelector(".back-top");
const parallaxElements = document.querySelectorAll(".parallax");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = entry.target;
      const staggerIndex = Number(target.dataset.delay || 0);
      target.style.transitionDelay = `${staggerIndex * 80}ms`;
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -60px 0px",
  }
);

revealElements.forEach((element, index) => {
  element.dataset.delay = String(index % 4);
  revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const id = entry.target.getAttribute("id");
      menuLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isMatch);
      });
    });
  },
  {
    threshold: 0.45,
    rootMargin: "-25% 0px -42% 0px",
  }
);

sections.forEach((section) => sectionObserver.observe(section));

if (backTopButton) {
  backTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let ticking = false;

function updateOnScroll() {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }

  if (backTopButton) {
    backTopButton.classList.toggle("is-visible", scrollTop > 420);
  }

  if (!prefersReducedMotion && parallaxElements.length > 0) {
    parallaxElements.forEach((element) => {
      const speed = Number(element.dataset.speed || 0.04);
      const yOffset = scrollTop * speed;
      element.style.transform = `translate3d(0, ${yOffset}px, 0)`;
    });
  }

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
});

updateOnScroll();
