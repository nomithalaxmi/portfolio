const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const filters = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const projectModal = document.querySelector("[data-project-modal]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalType = document.querySelector("[data-modal-type]");
const modalBody = document.querySelector("[data-modal-body]");
const modalTags = document.querySelector("[data-modal-tags]");
const resumeModal = document.querySelector("[data-resume-modal]");

const projects = {
  blog: {
    type: "Full Stack",
    title: "Blog Application",
    body: "A content management platform for creating, editing, and organizing posts. The project includes user authentication, comments, frontend screens, and REST API integration for CRUD operations.",
    tags: ["Flask", "SQL", "HTML", "Bootstrap", "Authentication"]
  },
  event: {
    type: "Full Stack",
    title: "Event Management Web Application",
    body: "A web app for creating, scheduling, and managing events with registration workflows. Built with backend services, database storage, and an AI integration to make event handling smarter.",
    tags: ["Python", "JavaScript", "HTML", "SQLite3", "AI Integration"]
  },
  commerce: {
    type: "Full Stack",
    title: "E-Commerce Web Application",
    body: "A shopping platform with product browsing, cart management, and secure checkout flow. The app uses Flask for backend logic and SQL for data persistence.",
    tags: ["Flask", "SQL", "HTML", "CSS", "Bootstrap"]
  },
  dustbin: {
    type: "IoT",
    title: "Automatic Smart Dustbin",
    body: "An IoT-based smart dustbin that detects proximity with an ultrasonic sensor and opens automatically using a servo motor. The prototype combines embedded C, Arduino IDE, and sensor-actuator control.",
    tags: ["Arduino Uno", "ESP32", "Embedded C", "HC-SR04", "Servo Motor"]
  }
};

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme) {
  document.documentElement.dataset.theme = storedTheme;
}

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

menuToggle.addEventListener("click", () => {
  header.classList.toggle("is-open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => header.classList.remove("is-open"));
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    modalTitle.textContent = project.title;
    modalType.textContent = project.type;
    modalBody.textContent = project.body;
    modalTags.replaceChildren(...project.tags.map((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      return item;
    }));
    projectModal.showModal();
  });
});

document.querySelector("[data-close-modal]").addEventListener("click", () => {
  projectModal.close();
});

document.querySelector("[data-resume-open]").addEventListener("click", () => {
  resumeModal.showModal();
});

document.querySelector("[data-resume-close]").addEventListener("click", () => {
  resumeModal.close();
});

[projectModal, resumeModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    const rect = modal.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) {
      modal.close();
    }
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
