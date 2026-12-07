# My Portfolio — Diarra Alifa Pratama

Personal portfolio website for **Diarra Alifa Pratama**, an **IT Support & Junior Web Developer** based in Bandung, Indonesia.

The portfolio presents IT support internship experience, web development projects, technical capabilities, education and certification details, and live public GitHub repositories through a responsive Modern Dark single-page interface.

## Live Website

- **Production URL:** https://intersky-codex.github.io/My-Portfolio/
- **Repository:** https://github.com/InterSky-Codex/My-Portfolio

## Portfolio Preview

The portfolio uses a Modern Dark design system (`#101319` background, `#191F29` surfaces, `#3B82F6` primary, `#22D3EE` accent) with `Space Grotesk`, `Inter`, and `JetBrains Mono` typography across eight sections:

| # | Section | Purpose |
|---|---|---|
| 01 | **Hero** | Name, IT Support & Junior Web Developer positioning, location, CTAs, and technical profile summary |
| 02 | **About** | Concise introduction covering web development, database-driven apps, and IT support |
| 03 | **Expertise** | Separated into IT Support, Web Development, and Tools |
| 04 | **Experience** | IT Support internship history and responsibilities |
| 05 | **Featured Projects** | Priority showcase of SupportFlow, LifeDesk, DevSetup Doctor, and SuaraSiswa |
| 06 | **Education & Certifications** | SMK Rekayasa Perangkat Lunak and UKK SMKS LPPM-RI 1 certification |
| 07 | **GitHub Repositories** | Public repositories loaded dynamically from the GitHub REST API |
| 08 | **Contact** | Email and verified social profiles |

## Featured Projects

1. **SupportFlow** — Helpdesk and ticket management application (`Custom PHP MVC`, `MySQL`, `Bootstrap`)  
   Repository: https://github.com/InterSky-Codex/SupportFlow
2. **LifeDesk** — Personal productivity workspace (`Native PHP`, `MySQL`, `JavaScript`)  
   Repository: https://github.com/InterSky-Codex/LifeDesk
3. **DevSetup Doctor** *(In Development)* — Windows developer environment diagnostics desktop application (`Python`, `CustomTkinter`)  
   Repository: https://github.com/InterSky-Codex/devsetup-doctor
4. **SuaraSiswa** — School complaint management application (`Native PHP`, `MySQL`, `Bootstrap`)  
   Repository: https://github.com/InterSky-Codex/pengaduanapp

## Experience

- **PT Indocitarasa Prima Berjaya** — *IT Support Intern · Bandung* (`Jul 2026 – 11 Sep 2026`)  
  Supported day-to-day IT operations through device troubleshooting, software support, hardware and software maintenance, and technical assistance for users.
- **HARRIS Hotel & Conventions Festival Citylink Bandung** — *IT Support Intern · Bandung* (`August 2025 – December 2025`)  
  Performed Windows installation and configuration, hardware, software, and basic network troubleshooting, preventive maintenance, and end-user support for hotel and convention operations.

## Features

- Responsive single-page portfolio built with semantic HTML5, CSS3, and vanilla JavaScript
- Modern Dark design system with accessible contrast and visible keyboard focus states
- Conventional fixed top navigation bar with active-section tracking and mobile collapse menu
- Skip-to-content link and `prefers-reduced-motion` support
- Scroll-reveal animations and back-to-top button
- Live GitHub REST API repository loader with loading skeletons, error handling, retry action, empty state, language indicators, and star counts
- Safe external link handling (`rel="noopener noreferrer"` and GitHub URL validation)

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure, SEO, and Open Graph metadata |
| CSS3 | Modern Dark design system, layout, and responsive rules |
| JavaScript (ES6+) | Navigation state, scroll reveal, and GitHub API integration |
| Bootstrap 5.3 | Responsive grid and collapsible mobile navbar |
| Bootstrap Icons | Technical and UI iconography |
| Google Fonts | `Space Grotesk`, `Inter`, and `JetBrains Mono` |
| GitHub REST API | Real-time public repository data |
| GitHub Pages | Static site hosting |

## Project Structure

```text
My-Portfolio/
├── index.html     # Main portfolio page and content
├── style.css      # Modern Dark design system and responsive styles
├── script.js      # UI interactions and GitHub REST API integration
└── README.md      # Project documentation
```

## Local Development

No build step or package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/InterSky-Codex/My-Portfolio.git
   cd My-Portfolio
   ```
2. Serve the directory with any static HTTP server (for example, Laragon, VS Code Live Server, or Python):
   ```bash
   python -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

## GitHub API Integration

The **GitHub Repositories** section fetches public repositories from:

```text
https://api.github.com/users/InterSky-Codex/repos?sort=updated&direction=desc&per_page=100
```

- Configured via `GITHUB_USERNAME = "InterSky-Codex"` in `script.js`.
- No personal access token or secret is used or required.
- Forked repositories are filtered out, and results are sorted by most recent `pushed_at` timestamp.
- Includes loading skeletons, an empty state when no public repositories exist, and an error banner with a **Retry** button on network or rate-limit errors.

## Screenshots

No static screenshot images are bundled in the repository at this time. To inspect the live interface, visit https://intersky-codex.github.io/My-Portfolio/ or run the site locally using the instructions above.

## Deployment

This project is deployed as a static site via **GitHub Pages** from the `main` branch root (`/`):

1. Commit changes to the `main` branch and push to GitHub.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.

## License

This repository is a personal portfolio. You may study or adapt the structure for personal or educational use, provided you replace all personal information, project content, and links with your own.
