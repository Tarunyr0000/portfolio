# Personal Portfolio Website

A modern, responsive personal portfolio built from scratch with **HTML, CSS and vanilla JavaScript** (no frameworks or libraries). It showcases my skills, projects and contact details in one clean page.

**Live Demo:** https://tarunyr0000.github.io/portfolio/

![Portfolio Screenshot](screenshot.png)

> Tip: take a screenshot of the site, name it `screenshot.png` and upload it to this repo so the image shows here.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How to Run Locally](#how-to-run-locally)
- [How to Customize](#how-to-customize)
- [Deployment](#deployment)
- [What I Learned](#what-i-learned)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Features

- **Dark / light theme** with a toggle button; the choice is saved in the browser (localStorage)
- **Typing animation** in the hero section that cycles through roles
- **Responsive design** that works on phones, tablets and desktops
- **Mobile hamburger menu** with smooth open/close
- **Smooth scrolling** and automatic highlighting of the active nav link
- **Scroll-reveal animations** using the IntersectionObserver API
- **Animated counters** in the About section
- **Project filter** buttons (All / Frontend / Full Stack)
- **Contact form validation** for name, email and message, with clear error messages
- **Back-to-top button** that appears after scrolling
- Respects the user's `prefers-reduced-motion` setting for accessibility

## Tech Stack

| Area | Technology |
|------|-----------|
| Structure | HTML5 (semantic tags) |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries, animations) |
| Logic | JavaScript ES6 (DOM manipulation, events, IntersectionObserver, localStorage) |
| Hosting | GitHub Pages |

## Project Structure

```
portfolio/
├── index.html    # Page structure and content
├── style.css     # All styling, themes and responsive rules
├── script.js     # All interactivity
└── README.md     # Project documentation
```

## How to Run Locally

1. Clone the repository
   ```
   git clone https://github.com/tarunyr0000/portfolio.git
   ```
2. Open the folder `portfolio`
3. Open `index.html` in your browser, or use the **Live Server** extension in VS Code

No installation or build step is needed.

## How to Customize

- **Colors:** change the values under `:root` at the top of `style.css`
- **Typing roles:** edit the `roles` array in `script.js`
- **Skills:** add or edit the tags in the Skills section of `index.html`
- **Projects:** copy a `project-card` block in `index.html` and change the text and links

## Deployment

The site is hosted free on GitHub Pages:

1. Push the files to the `main` branch
2. Go to **Settings > Pages**
3. Choose **Deploy from a branch**, select `main` and `/ (root)`
4. The site goes live in a couple of minutes

## What I Learned

- Writing clean, semantic HTML structure
- Building a theme system with CSS custom properties
- Making layouts responsive with Grid, Flexbox and media queries
- Handling events and validating forms with JavaScript
- Using the IntersectionObserver API for scroll animations
- Storing user preferences with localStorage
- Publishing a project with Git and GitHub Pages

## Future Improvements

- Connect the contact form to a backend (Formspree, or my own Python Flask/Django API)
- Add a blog or certificates section
- Add more projects as I complete them
- Improve accessibility and performance scores (Lighthouse)

## Author

**Tarun YR**
BCA Graduate | Python Full Stack with Gen AI (learning)
Bangalore, India

- GitHub: [tarunyr0000](https://github.com/tarunyr0000)
- LinkedIn: [Tarun YR](https://www.linkedin.com/in/tarun-y-r-1a5aa9373)
- Email: Tarun.yr@gmail.com
