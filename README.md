# Times Running Out

<p align="center">
  <img src="https://img.shields.io/badge/language-TypeScript-3178C6" alt="TypeScript">
  <img src="https://img.shields.io/badge/language-CSS-663399" alt="CSS">
  <img src="https://img.shields.io/badge/framework-React_19-61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/build_tool-Vite-646CFF" alt="Vite">
</p>

WORK IN PROGRESS.

## Basic Structure

```text
src/
├── components/   NavBar, Footer, Counter, SplitFlapText, Background
├── hooks/        commitCount (GitHub commit fetching and caching)
├── pages/        Home, About, Profile
└── styles/       Global CSS and bundled fonts
```

## Notes

The commit counter calls the public GitHub API from the browser, so unauthenticated rate limits apply.