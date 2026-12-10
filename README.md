# Joshitha — Personal Portfolio

A responsive, minimalist portfolio website for Joshita, a Computer Science Engineering student and aspiring Full-Stack Developer.

## Technologies

- Semantic HTML5
- CSS3 (responsive layout, reduced-motion support, scroll transitions)
- Vanilla JavaScript (mobile navigation, active section states, editable internship note)
- Google Fonts (DM Sans and Manrope; system fallbacks are included)

No framework, package install, build step, or runtime dependency is required.

## Features

- Split-screen hero with a neutral, replaceable portrait placeholder
- Page-like sections with smooth, reversible scroll transitions
- Unified technical-skills grid with React.js marked as currently learning and JavaScript marked basic
- Education timeline and compact certification list
- Responsive project, experience, and contact sections
- Keyboard skip link, semantic headings, accessible navigation, and reduced-motion preference support
- Internship description can be edited in the page and is saved in that browser

## Run locally

Open `index.html` directly in a browser, or serve the folder locally:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

- **Portrait:** Replace `public/assets/profile-placeholder.svg` with your image and change the image `src` and `alt` text in `index.html`.
- **Contact:** Replace `your.email@example.com` and the LinkedIn/GitHub profile placeholders in `index.html` with your real details.
- **Projects:** Add links when GitHub repositories or demos are ready. List only technology details confirmed for each project.
- **Internship:** Edit the note directly in the Experience section; browser storage remembers the change locally. Edit `.editable-copy` in `index.html` to change the default.
- **Content and style:** Edit `index.html` for content, `src/styles.css` for layout and theme, and `src/main.js` for navigation and the editable note.

## Publish to GitHub

Create a public repository and push the contents of this folder. The site is static and can be hosted directly with GitHub Pages from the repository root. No secrets, build artifacts, or personal photograph are included.
