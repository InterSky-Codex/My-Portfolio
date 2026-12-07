/* =========================================================
   DIARRA ALIFA PRATAMA — PORTFOLIO
   script.js
   ========================================================= */

const GITHUB_USERNAME = "InterSky-Codex";
const MAX_REPOS_VISIBLE = 6;

// Keep infrastructure/profile repositories out of the public portfolio showcase.
const EXCLUDED_REPOSITORIES = new Set(["My-Portfolio", "InterSky-Codex"]);

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Shell: "#89e051",
  Dart: "#00B4AB",
  Go: "#00ADD8",
  Ruby: "#701516",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Rust: "#dea584",
  Vue: "#41b883",
  Jupyter: "#DA5B0B",
};
const DEFAULT_LANG_COLOR = "#9CA3AF";

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initNavbarScrollState();
  initSectionSpy();
  initMobileNavCollapse();
  initScrollReveal();
  initBackToTop();
  initGithubRepos();
});

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initNavbarScrollState() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;

  const toggle = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
}

function initSectionSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id], footer[id]"));
  if (sections.length === 0) return;

  const navLinks = Array.from(document.querySelectorAll("#mainNavList [data-section]"));

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === id;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveSection = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];

    sections.forEach((section) => {
      if (section.offsetTop <= marker) {
        current = section;
      }
    });

    setActive(current.id);
  };

  updateActiveSection();
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
}

function initMobileNavCollapse() {
  const collapseEl = document.getElementById("navMenu");
  if (!collapseEl || typeof bootstrap === "undefined") return;

  const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

  collapseEl.querySelectorAll(".nav-link, .btn").forEach((link) => {
    link.addEventListener("click", () => {
      if (collapseEl.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (items.length === 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const delay = Number(entry.target.dataset.revealDelay || 0);
        window.setTimeout(() => entry.target.classList.add("is-visible"), delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };

  toggle();
  window.addEventListener("scroll", toggle, { passive: true });

  btn.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

function initGithubRepos() {
  const grid = document.getElementById("repo-grid");
  const status = document.getElementById("repo-status");
  const profileLink = document.getElementById("repo-profile-link");
  if (!grid || !status) return;

  if (profileLink) {
    profileLink.href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  }

  renderSkeletons(grid, MAX_REPOS_VISIBLE);
  status.textContent = "Loading public repositories…";
  status.classList.remove("is-error");

  fetchRepos()
    .then((repos) => {
      const cleaned = repos
        .filter((repo) => !repo.fork && !EXCLUDED_REPOSITORIES.has(repo.name))
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

      if (cleaned.length === 0) {
        grid.innerHTML = "";
        status.textContent = "No public repositories found yet.";
        return;
      }

      status.textContent = `Showing ${Math.min(cleaned.length, MAX_REPOS_VISIBLE)} of ${cleaned.length} public repositories.`;
      renderRepoCards(grid, cleaned);
    })
    .catch((err) => {
      console.error("Failed to load GitHub repositories:", err);
      grid.innerHTML = "";
      status.classList.add("is-error");
      status.textContent = `Couldn't load repositories right now (${err.message}).`;

      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "btn btn-outline-custom btn-sm px-3";
      retryBtn.textContent = "Retry";
      retryBtn.addEventListener("click", initGithubRepos);
      status.appendChild(retryBtn);
    });
}

async function fetchRepos() {
  const url = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&direction=desc&per_page=100`;
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    if (response.status === 404) throw new Error("GitHub user not found");
    if (response.status === 403) throw new Error("GitHub API rate limit reached, try again later");
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Unexpected response from GitHub API");
  return data;
}

function renderSkeletons(grid, count) {
  grid.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="repo-skeleton" aria-hidden="true">
        <div class="skeleton-line" style="width: 60%;"></div>
        <div class="skeleton-line" style="width: 90%;"></div>
        <div class="skeleton-line" style="width: 75%;"></div>
        <div class="skeleton-line" style="width: 40%;"></div>
      </div>
    `;
    grid.appendChild(col);
  }
}

function renderRepoCards(grid, repos) {
  grid.innerHTML = "";

  const visible = repos.slice(0, MAX_REPOS_VISIBLE);
  const remaining = repos.slice(MAX_REPOS_VISIBLE);

  visible.forEach((repo) => grid.appendChild(buildRepoCard(repo)));

  if (remaining.length > 0) {
    const moreWrap = document.createElement("div");
    moreWrap.className = "col-12 text-center mt-2";
    moreWrap.innerHTML = `
      <button type="button" class="btn btn-outline-custom px-4 py-2" id="showMoreRepos">
        Show ${remaining.length} more
      </button>
    `;
    grid.appendChild(moreWrap);

    const status = document.getElementById("repo-status");
    document.getElementById("showMoreRepos").addEventListener("click", (e) => {
      remaining.forEach((repo) => grid.insertBefore(buildRepoCard(repo), moreWrap));
      moreWrap.remove();
      if (status) {
        status.textContent = `Showing all ${repos.length} public repositories.`;
      }
      e.currentTarget.blur();
    });
  }
}

function buildRepoCard(repo) {
  const col = document.createElement("div");
  col.className = "col-md-6 col-lg-4 reveal is-visible";

  const language = repo.language || "N/A";
  const langColor = LANGUAGE_COLORS[language] || DEFAULT_LANG_COLOR;
  const description = repo.description ? escapeHtml(repo.description) : "No description provided.";
  const updated = repo.pushed_at
    ? new Date(repo.pushed_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
      })
    : "";

  const repoUrl = isSafeGithubUrl(repo.html_url)
    ? repo.html_url
    : `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;

  col.innerHTML = `
    <a class="repo-card text-decoration-none" href="${repoUrl}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(repo.name)} on GitHub">
      <div class="repo-card-header">
        <span class="repo-name">${escapeHtml(repo.name)}</span>
        <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
      </div>
      <p class="repo-desc">${description}</p>
      <div class="repo-footer">
        <span class="repo-lang">
          <span class="lang-dot" style="background:${langColor};" aria-hidden="true"></span>${escapeHtml(language)}
        </span>
        <span class="repo-stats">
          <span><i class="bi bi-star" aria-hidden="true"></i> ${repo.stargazers_count ?? 0}</span>
          ${updated ? `<span>${updated}</span>` : ""}
        </span>
      </div>
    </a>
  `;

  return col;
}

function isSafeGithubUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "github.com";
  } catch {
    return false;
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}
