
// ===================================
// RUDRAKSHA PORTFOLIO - JAVASCRIPT
// ===================================

// 1. Theme Toggle (Dark / Light)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  root.setAttribute("data-theme", "light");
}

if (themeToggle) {
  themeToggle.textContent =
    root.getAttribute("data-theme") === "light" ? "☾" : "☼";

  themeToggle.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";

    if (isLight) {
      root.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");
      themeToggle.textContent = "☼";
    } else {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");
      themeToggle.textContent = "☾";
    }
  });
}

// 2. Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuToggle.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });

  // Close menu after clicking a navigation link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

// 3. Scroll Progress Bar
const progress = document.getElementById("progress");

window.addEventListener("scroll", () => {
  if (!progress) return;

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

  progress.style.width = `${percentage}%`;
});

// 4. Automatically Update Footer Year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// 5. Scroll Reveal Animation
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

// Apply animation to all reveal elements
document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// ===================================
// END OF JAVASCRIPT
// ===================================
