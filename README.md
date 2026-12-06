# Uday Singh: Developer Portfolio

**Live:** https://ud-portfolio-sigma.vercel.app

My personal portfolio, built with React and TypeScript. It has an interactive 3D hero, smooth scrolling, scroll-triggered animations and case studies for my main projects.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

## Features

- Interactive 3D canvas with React Three Fiber and Drei
- GSAP animations, Lenis smooth scroll, magnetic buttons and a custom cursor
- Sections: Hero, About, Capabilities bento grid, Skills, Selected projects with case-study modals, Journey timeline, Process, Contact
- Content kept in typed data files (`src/data/*.ts`), so updating projects or skills needs no component changes
- Preloader, scroll progress bar, active-section tracking and a 404 page
- Downloadable resume

## Tech stack

React · TypeScript · Vite · Tailwind CSS · Three.js (React Three Fiber, Drei) · GSAP · Lenis · Lucide icons · Oxlint · Vercel

## Project structure

```
src/
├── components/   # Navbar, CustomCursor, Preloader, 3D canvas, case-study modal
├── data/         # projects, skills, journey, site config
├── hooks/        # useActiveSection, useMediaQuery
├── lib/motion/   # Lenis scroll, magnetic effect
├── sections/     # Hero, About, Skills, Projects, Journey, Contact
└── styles/
```

## Run locally

```bash
git clone https://github.com/udsingh2024/UD-portfolio.git
cd UD-portfolio
npm install
npm run dev
```

## Contact

[LinkedIn](https://www.linkedin.com/in/uday-singh-dev/) · [GitHub](https://github.com/udsingh2024) · [LeetCode](https://leetcode.com/u/udsingh/)
