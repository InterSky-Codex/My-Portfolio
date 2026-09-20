# My Portfolio — Diarra Alifa Pratama

Personal portfolio website for **Diarra Alifa Pratama**, a Junior Web Developer and IT Support Specialist based in Bandung, Indonesia.

The portfolio presents professional experience, selected projects, technical skills, and public GitHub repositories in a responsive single-page interface.

🌐 **Live Portfolio:** https://intersky-codex.github.io/My-Portfolio/

## Overview

This project is a lightweight static portfolio built without a frontend framework. The design combines a minimalist visual system with a route-line navigation concept to make the portfolio structured and easy to explore.

The page is organized into seven sections:

1. **Home** — introduction and professional focus
2. **About** — background and technical focus
3. **Experience** — IT Support internship experience
4. **Projects** — selected applications and systems
5. **Skills** — development, backend, IT support, and tools
6. **GitHub** — dynamically loaded public repositories
7. **Contact** — professional contact and social links

## Features

- Responsive single-page portfolio
- Bootstrap 5.3 responsive layout
- Custom minimalist visual design
- Desktop route-line navigation with active section tracking
- Responsive mobile navigation
- Route-line auto-hide behavior
- Smooth internal navigation
- Scroll reveal animations
- `prefers-reduced-motion` support
- Back-to-top button
- Custom SVG hero illustration
- GitHub REST API integration
- Repository loading skeletons
- GitHub API error handling with retry support
- Repository sorting by latest update
- Repository language, star, and update information
- Safe validation for external GitHub repository links

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic content |
| CSS3 | Custom visual design, responsive styling, and animations |
| JavaScript | Interactive behavior and GitHub API integration |
| Bootstrap 5.3 | Responsive layout and UI utilities |
| Bootstrap Icons | Interface icons |
| GitHub REST API | Dynamic public repository data |
| Google Fonts | Space Grotesk, Inter, and JetBrains Mono |
| GitHub Pages | Static website hosting |

## Repository Structure

```text
My-Portfolio/
├── index.html     # Main portfolio page and content
├── style.css      # Custom design system and responsive styles
├── script.js      # Interactions and GitHub API integration
└── README.md      # Project documentation
```

## GitHub Repository Integration

The GitHub section retrieves public repositories directly from the GitHub REST API.

The username is configured in `script.js`:

```javascript
const GITHUB_USERNAME = "InterSky-Codex";
```

Repositories are:

- fetched from the GitHub API
- filtered to exclude forks
- sorted by latest push/update date
- displayed with repository name, description, language, stars, and update date
- linked directly to their GitHub repository

The portfolio does not require a GitHub personal access token because it only reads public repository information.

## Run Locally

The project is a static website and does not require a backend or database.

You can open `index.html` directly in a browser, or use a local development server.

### Python

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Laragon

If using Laragon, place the project inside the web root and access it through the configured local host.

## Deployment

This portfolio is deployed using GitHub Pages.

Typical deployment flow:

1. Push changes to the `main` branch.
2. Open the repository's **Settings → Pages**.
3. Select the `main` branch as the deployment source.
4. Use the repository root (`/`) as the publishing folder.
5. Save the configuration and wait for GitHub Pages to publish the latest version.

### Live Site

https://intersky-codex.github.io/My-Portfolio/

## Customization

To adapt this portfolio for another profile:

### Personal information

Edit the profile content in `index.html`, including name, professional title, location, experience, projects, skills, contact information, and social links.

### GitHub account

Update `GITHUB_USERNAME` in `script.js`:

```javascript
const GITHUB_USERNAME = "InterSky-Codex";
```

### Visual design

Most visual styling is centralized in `style.css`. The main CSS variables are defined near the top of the file:

```css
:root {
  --color-bg: #F5F5F3;
  --color-ink: #16171A;
  --color-steel: #5B5E63;
  --color-line: #D9D9D4;
  --color-signal: #FFCC00;
}
```

This makes it possible to adjust the visual theme without rewriting the entire stylesheet.

## Design Direction

The visual identity uses an **urban minimalist / wayfinding** concept:

- neutral background and typography
- thin structural lines
- numbered navigation
- signal-yellow accent
- monospace labels for technical information
- card-based content blocks
- restrained motion and transitions

The goal is to keep the interface professional while still reflecting a technical/developer identity.

## Browser Compatibility

The portfolio relies on modern browser APIs and CSS features including Fetch API, IntersectionObserver, CSS custom properties, `backdrop-filter`, and `prefers-reduced-motion`.

A modern version of Chrome, Edge, Firefox, or Safari is recommended.

## License

This repository contains a personal portfolio. The source code can be studied and adapted for personal or educational use.

If you reuse substantial parts of the design or content, please replace the personal information, project information, and branding with your own.
