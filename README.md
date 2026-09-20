# My Portfolio — Diarra Alifa Pratama

Personal portfolio website for **Diarra Alifa Pratama**, a Junior Web Developer and IT Support Specialist based in Bandung, Indonesia.

The portfolio highlights professional experience, selected projects, technical skills, and public GitHub repositories through a responsive single-page interface.

**Live Portfolio:** https://intersky-codex.github.io/My-Portfolio/

---

## About

This portfolio is designed as a personal professional profile rather than a framework-based web application.

The current version focuses on two complementary areas:
- **Web Development** — PHP, Laravel, JavaScript, MySQL, REST API, MVC, and Bootstrap
- **IT Support** — Windows, hardware/software troubleshooting, basic networking, maintenance, and end-user support

The interface uses an urban-minimalist / wayfinding visual concept with numbered sections, route-line navigation, technical labels, and a signal-yellow accent.

## Sections

| # | Section | Purpose |
|---|---|---|
| 01 | **Home** | Introduction, professional positioning, and current focus |
| 02 | **About** | Background, technical interests, and core capabilities |
| 03 | **Experience** | IT Support internship experience |
| 04 | **Projects** | Selected applications and systems |
| 05 | **Skills** | Development, backend, IT support, and development tools |
| 06 | **GitHub** | Public repositories loaded dynamically from GitHub |
| 07 | **Contact** | Professional contact and social links |

## Featured Projects

### SupportFlow
Custom PHP MVC helpdesk and ticketing system.

**Stack:** PHP, MySQL, PDO, MVC, Bootstrap

The project focuses on practical helpdesk workflows including authentication, role-based access control, ticket management, comments, attachments, notifications, settings, and knowledge-base functionality.

Repository: https://github.com/InterSky-Codex/SupportFlow

### FreeGameHub
Web application for discovering and tracking free game promotions.

**Stack:** Laravel, Next.js, JavaScript, REST API

Repository: https://github.com/InterSky-Codex/FreeGameHub

### Rinjani Mart
Full-stack e-commerce application.

**Stack:** Node.js, Express, SQLite, JavaScript

Repository: https://github.com/InterSky-Codex/Rinjani-Mart

### SuaraSiswa
School complaint and feedback application.

**Stack:** Native PHP, MySQL, Bootstrap

Repository: https://github.com/InterSky-Codex/pengaduanapp

## Experience

### PT Indocitarasa Prima Berjaya
**IT Support Intern — Bandung**  
NaN

Supported day-to-day IT operations through device troubleshooting, software support, maintenance, and technical assistance for users.

### HARRIS Hotel & Conventions Festival Citylink Bandung
**IT Support Intern — Bandung**  
NaN

Responsibilities included Windows installation and configuration, hardware and software troubleshooting, basic network troubleshooting, preventive maintenance, and end-user support.

## Features

- Responsive single-page portfolio
- Seven-section navigation system
- Bootstrap 5.3 responsive layout
- Custom CSS visual system
- Desktop route-line navigation
- Active section tracking
- Route-line auto-hide behavior
- Responsive mobile navigation
- Smooth internal navigation
- Scroll reveal animations
- `prefers-reduced-motion` support
- Back-to-top button
- Custom SVG hero illustration
- Dynamic GitHub repository integration
- Repository loading skeletons
- GitHub API error handling with retry support
- Repository filtering and sorting
- Repository language, star count, and update information
- Safe validation of external GitHub repository URLs

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure and content |
| CSS3 | Visual design, responsive styling, and animations |
| JavaScript | UI interactions and GitHub API integration |
| Bootstrap 5.3 | Responsive layout and utility components |
| Bootstrap Icons | Interface icons |
| GitHub REST API | Public repository data |
| Google Fonts | Space Grotesk, Inter, and JetBrains Mono |
| GitHub Pages | Static hosting |

## Project Structure

```text
My-Portfolio/
├── index.html     # Main portfolio page and content
├── style.css      # Custom design system and responsive styles
├── script.js      # Interactions and GitHub API integration
└── README.md      # Project documentation
```

## GitHub Integration

The GitHub section retrieves public repositories using the GitHub REST API.

The account is configured in `script.js`:

```javascript
const GITHUB_USERNAME = "InterSky-Codex";
```

Repositories are fetched, filtered to exclude forks, sorted by latest push/update date, displayed with repository metadata, and linked directly to GitHub.

No GitHub personal access token is required because the portfolio only reads public repository information.

If the GitHub API request fails, the interface displays an error state with a retry action.

## Run Locally

This is a static website. No backend, database, package installation, or build process is required.

### Option 1 — Open directly
Open `index.html` in a modern web browser.

### Option 2 — Python local server

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Option 3 — Laragon
Place the project inside the Laragon web root and access it through the configured local host.

## Deployment

The website is deployed through **GitHub Pages**.

Typical deployment flow:
1. Push changes to the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Select the `main` branch as the deployment source.
4. Select the repository root as the publishing directory.
5. Save the configuration and wait for GitHub Pages to publish the update.

**Live site:** https://intersky-codex.github.io/My-Portfolio/

## Customization

### Personal information
Most profile content is maintained in `index.html`.

Update the name, professional title, location, experience, projects, skills, contact information, and social links as needed.

### GitHub account
Change the username in `script.js`:

```javascript
const GITHUB_USERNAME = "InterSky-Codex";
```

### Visual theme
The main design tokens are defined at the top of `style.css`:

```css
:root {
  --color-bg: #F5F5F3;
  --color-ink: #16171A;
  --color-steel: #5B5E63;
  --color-line: #D9D9D4;
  --color-signal: #FFCC00;
}
```

The visual theme can therefore be adjusted without rewriting the entire stylesheet.

## Design Direction

The portfolio follows an **urban minimalist / wayfinding** concept.

Key visual principles:
- neutral background
- strong black typography
- thin structural lines
- numbered navigation
- signal-yellow accent
- monospace technical labels
- clean content cards
- restrained transitions and motion
- responsive layouts for desktop and mobile

The design is intentionally technical and structured while remaining suitable for a professional job-search portfolio.

## Browser Support

The portfolio uses modern browser features including Fetch API, IntersectionObserver, CSS custom properties, `backdrop-filter`, and `prefers-reduced-motion`.

A current version of **Chrome, Edge, Firefox, or Safari** is recommended.

## License

This repository is a personal portfolio.

The source code may be studied and adapted for personal or educational purposes. If you reuse substantial parts of the project, replace the personal information, project content, branding, and assets with your own.