# Modern Interactive Portfolio & DevStudio

A responsive, interactive personal developer portfolio built from scratch using **HTML5**, **CSS3**, and **Vanilla JavaScript** as part of the **SkillMe Web Development Virtual Internship** (Kolimi Heena Kousar).

## Features Implemented

### Week 1: Semantic Structure & Modern Styling
* **Semantic HTML5:** Structured with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` for clean document hierarchy.
* **CSS Custom Properties:** Centralized theme variables in `:root` for consistent typography, spacing, and color palettes.
* **Flexbox Layout:** Clean navigation bar, hero metrics, internship/education cards, and project grid with smooth scrolling (`scroll-behavior: smooth`) and card hover transitions.

### Week 2: Responsive Design & Dynamic JavaScript
* **Mobile-First Responsiveness:** Tested across mobile (`375px`), tablet, and desktop widths with zero horizontal scrolling.
* **Interactive Hamburger Menu:** Vanilla JavaScript navigation toggle that opens/closes on mobile viewports and automatically closes when a section link is clicked.
* **Dynamic Project Rendering & Filtering:** Featured project cards are stored in a structured JavaScript array and dynamically rendered using `.filter()` and `.map()` with category filters (**All**, **Java**, **Python**, **JavaScript**).

### Week 3: Live GitHub REST API & Persistent Dark/Light Mode
* **Live GitHub Repositories:** Fetches real public repositories asynchronously from the GitHub REST API (`https://api.github.com/users/Heenakousar26/repos`) using `fetch` and `async/await`, sorted by most recently updated.
* **Loading, Error & Language Filter States:** Displays a loading message while fetching, gracefully catches network/API errors, handles missing repo descriptions, and includes a dynamic programming language filter dropdown.
* **Persistent Theme Toggle:** Switches between **Dark Mode** and **Light Mode** by toggling CSS custom properties on `body` and saving the user's preference in `localStorage`.

## Tech Stack
* **Frontend:** HTML5, CSS3 (Flexbox, CSS Variables, Media Queries), JavaScript (ES6+, Fetch API, DOM Manipulation, `localStorage`)
* **External APIs:** GitHub REST API
* **Version Control:** Git & GitHub

## Project Structure
```text
├── index.html      # Semantic HTML5 structure, sections, and GitHub repos container
├── style.css       # Light/Dark theme variables, Flexbox layouts, and responsive media queries
├── script.js       # Mobile menu, theme persistence, dynamic project filters, and GitHub API fetch
└── README.md       # Project documentation

```

## How to Run Locally

1. Clone this repository:
```bash
git clone [https://github.com/Heenakousar26/Portfolio-Page.git](https://github.com/Heenakousar26/Portfolio-Page.git)

```


2. Navigate into the project directory:
```bash
cd Portfolio-Page

```


3. Open `index.html` in any web browser (or run via VS Code Live Server).

---

*Built by **Kolimi Heena Kousar** · SkillMe Full Stack / Web Dev Virtual Internship (2026)*

```

To push the updated `README.md` to GitHub:
```powershell
git add README.md
git commit -m "Update README with Week 3 GitHub API and Dark Mode features"
git push

```
