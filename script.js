const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector("#nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light";
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙 Dark";
  }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", nextTheme);
  applyTheme(nextTheme);
});

const projects = [
  {
    title: "AI Resume Matcher",
    description:
      "An intelligent screening application that parses resumes and job descriptions to calculate ATS compatibility scores, keyword gaps, and actionable tailoring suggestions.",
    tags: ["Python", "NLP / AI", "Web App"],
    link: "https://github.com/Heenakousar26"
  },
  {
    title: "Online Booking System",
    description:
      "A full-stack reservation platform supporting real-time slot availability, conflict-free scheduling, user authentication, and automated booking status management.",
    tags: ["Java", "Spring Boot", "SQL"],
    link: "https://github.com/Heenakousar26"
  },
  {
    title: "E-Commerce Backend Engine",
    description:
      "A scalable backend service handling product catalogs, shopping cart state, order processing, and role-based access control with optimized relational queries.",
    tags: ["Java", "REST API", "PostgreSQL"],
    link: "https://github.com/Heenakousar26"
  },
  {
    title: "Interactive Flashcard App",
    description:
      "A spaced-repetition learning tool featuring custom study decks, flip animations, mastery tracking, and responsive keyboard-friendly navigation.",
    tags: ["JavaScript", "React.js", "CSS3"],
    link: "https://github.com/Heenakousar26"
  }
];

const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(category = "All") {
  projectsContainer.innerHTML = "";

  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(category));

  projectsContainer.innerHTML = filteredProjects
    .map(
      (project) => `
      <article class="project-card">
        <div>
          <div class="card-tags">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <a href="${project.link}" target="_blank" class="btn">View Source &rarr;</a>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

const reposContainer = document.querySelector("#repos-container");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");
let allRepos = [];

function renderRepos(reposList) {
  reposContainer.innerHTML = reposList
    .map(
      (repo) => `
      <article class="repo-card">
        <div>
          <h3>${repo.name}</h3>
          <p>${repo.description || "No description yet"}</p>
        </div>
        <div class="repo-meta">
          <div class="repo-stats">
            <span class="repo-lang">${repo.language || "Code"}</span>
            <span>&#9733; ${repo.stargazers_count}</span>
          </div>
          <a href="${repo.html_url}" target="_blank" class="btn">Repo &rarr;</a>
        </div>
      </article>
    `
    )
    .join("");
}

function populateLanguageDropdown(reposList) {
  const languages = [
    ...new Set(reposList.map((repo) => repo.language).filter(Boolean))
  ];

  languages.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    languageFilter.appendChild(option);
  });
}

languageFilter.addEventListener("change", () => {
  const selected = languageFilter.value;
  const filtered =
    selected === "All"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selected);
  renderRepos(filtered);
});

async function loadRepos() {
  reposStatus.textContent = "Loading repositories...";
  reposStatus.classList.remove("error");
  reposStatus.style.display = "block";

  try {
    const response = await fetch(
      "https://api.github.com/users/Heenakousar26/repos?per_page=100"
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();
    allRepos = data.sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );

    reposStatus.style.display = "none";
    populateLanguageDropdown(allRepos);
    renderRepos(allRepos);
  } catch (error) {
    reposStatus.textContent =
      "Unable to load GitHub repositories right now. Please check your connection or try again later.";
    reposStatus.classList.add("error");
  }
}

loadRepos();