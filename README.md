# TEWODROS ABERA — Personal Portfolio

A  local-first personal portfolio built with **Bootstrap 5.3**, **Tailwind CSS v4**, and **native JavaScript**. Designed for zero-CDN offline asset delivery while providing smooth HTTPS interactions when hosted on GitHub Pages.

## Live Demo
- **Portfolio:** (https://user-2u.github.io/portfolio/)

## Features
- **Local-First Assets:** Runs cleanly with local Bootstrap 5.3 CSS/JS and custom styling (`css/style.css`).
- **CV Download & Preview:** Protocol-aware `fetch()` / `Blob` handler ensures **Download CV** reliably saves `assets/CV.pdf` over `https://`, paired with an in-page Bootstrap modal preview.
- **Expandable Project Cards:** Inline Bootstrap `collapse` drawers for **UniHub** and **Offline Portfolio System** with **Details →** / **Hide ↑** button toggling and gold `#c9a45c` `:focus-visible` keyboard rings.
- **Async Contact Form:** Integrated with Formspree for instant, no-reload message submission and status feedback.

## Project Structure
```text
├── index.html
├── css/
│   ├── bootstrap.min.css
│   └── style.css
├── js/
│   ├── bootstrap.bundle.min.js
│   └── script.js
├── assets/
│   └── CV.pdf
└── images/
    └── pic.jpeg
