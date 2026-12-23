/* ==========================================================================
   PORTFOLIO RENDERER & INTERACTIONS — script.js
   Reads all personal details from portfolio-data.js and populates the page.
   ========================================================================== */

(function () {
  "use strict";

  const data = typeof portfolioData !== "undefined" ? portfolioData : null;
  if (!data) {
    console.error("portfolio-data.js could not be loaded.");
    return;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const ICON_SVGS = {
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10L12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    arrowRight: `<svg class="contact-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    external: `<svg class="btn-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^(https?:\/\/|mailto:|assets\/|#)/i.test(trimmed)) return trimmed;
    return "";
  }

  /* ------------------------------------------------------------------------
     1. Basic Profile & Document Title
     ------------------------------------------------------------------------ */
  function renderProfile() {
    document.title = `${data.name} | ${data.role}`;

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (data[key] !== undefined && data[key] !== "") {
        el.textContent = data[key];
      }
    });

    const badge = document.getElementById("hero-badge");
    if (badge && !String(data.availabilityBadge || "").trim()) {
      badge.hidden = true;
    }

    const githubHref = sanitizeUrl(data.contact?.githubUrl);
    document.querySelectorAll("[data-github-link]").forEach((link) => {
      if (githubHref) {
        link.setAttribute("href", githubHref);
      } else {
        link.hidden = true;
      }
    });

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    renderHeroCodeCard();
  }

  function renderHeroCodeCard() {
    const preview = document.getElementById("hero-code-preview");
    const countEl = document.getElementById("hero-project-count");
    if (!preview) return;

    const firstDegree = data.education?.[0]?.degree || "";
    const programmingGroup = data.skillGroups?.find(
      (g) => g.title.toLowerCase() === "programming"
    );
    const webGroup = data.skillGroups?.find((g) =>
      g.title.toLowerCase().includes("web")
    );
    const firstProject = data.projects?.[0]?.title || "";

    const formatArr = (items = []) =>
      items.map((item) => `<span class="tk-str">"${escapeHtml(item)}"</span>`).join(", ");

    const lines = [
      `<span class="tk-kw">const</span> <span class="tk-var">developer</span> <span class="tk-op">=</span> {`,
      `  <span class="tk-key">name</span>: <span class="tk-str">"${escapeHtml(data.name)}"</span>,`,
      `  <span class="tk-key">role</span>: <span class="tk-str">"${escapeHtml(data.role)}"</span>,`
    ];

    if (firstDegree) {
      lines.push(`  <span class="tk-key">education</span>: <span class="tk-str">"${escapeHtml(firstDegree)}"</span>,`);
    }
    if (programmingGroup?.items?.length) {
      lines.push(`  <span class="tk-key">programming</span>: [${formatArr(programmingGroup.items)}],`);
    }
    if (webGroup?.items?.length) {
      lines.push(`  <span class="tk-key">webSkills</span>: [${formatArr(webGroup.items)}],`);
    }
    if (firstProject) {
      lines.push(`  <span class="tk-key">project</span>: <span class="tk-str">"${escapeHtml(firstProject)}"</span>`);
    }

    lines.push(`};`);
    preview.innerHTML = `<code>${lines.join("\n")}</code>`;

    if (countEl) {
      const total = Array.isArray(data.projects) ? data.projects.length : 0;
      countEl.textContent = `${total} ${total === 1 ? "Project" : "Projects"}`;
    }
  }

  /* ------------------------------------------------------------------------
     2. Resume Download & View Wiring (Pure native <a> links, zero fakes)
     ------------------------------------------------------------------------ */
  function setupResumeLinks() {
    const resume = data.resume || {};
    const filePath = String(resume.filePath || "assets/Sathish_Kumar_Resume.pdf").trim();
    const downloadFilename = String(
      resume.downloadFilename || "Sathish_Kumar_R_Resume.pdf"
    ).trim();

    // Update all Download Resume links
    document.querySelectorAll("[data-resume-download]").forEach((anchor) => {
      anchor.setAttribute("href", filePath);
      anchor.setAttribute("download", downloadFilename);
    });

    // Update all View Resume links (always open PDF in a new browser tab)
    document.querySelectorAll("[data-resume-view]").forEach((anchor) => {
      anchor.setAttribute("href", filePath);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });

    // Update button labels from portfolio-data.js
    document.querySelectorAll('[data-resume-label="hero"]').forEach((el) => {
      if (resume.heroButtonLabel) el.textContent = resume.heroButtonLabel;
    });
    document.querySelectorAll('[data-resume-label="about"]').forEach((el) => {
      if (resume.aboutButtonLabel) el.textContent = resume.aboutButtonLabel;
    });
    document.querySelectorAll('[data-resume-label="view"]').forEach((el) => {
      if (resume.viewButtonLabel) el.textContent = resume.viewButtonLabel;
    });

    const filenameLabel = document.getElementById("resume-filename-label");
    if (filenameLabel) filenameLabel.textContent = downloadFilename;

    const helperNote = document.getElementById("resume-helper-note");
    if (helperNote && resume.helperNote) helperNote.textContent = resume.helperNote;

    // Non-blocking HEAD check ONLY over HTTP(S) so the owner gets a clear reminder
    // if the real PDF has not been placed in assets/ yet. Never blocks clicking.
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      fetch(filePath, { method: "HEAD", cache: "no-store" })
        .then((response) => {
          const notice = document.getElementById("resume-status-notice");
          const noticeText = document.getElementById("resume-status-text");
          if (!notice || !noticeText) return;

          if (!response.ok) {
            noticeText.innerHTML = `Resume PDF not found yet. Add your actual file at <code>${escapeHtml(filePath)}</code> to enable downloads.`;
            notice.hidden = false;
          } else {
            notice.hidden = true;
          }
        })
        .catch(() => {
          // Silently ignore network errors (e.g., offline preview)
        });
    }
  }

  /* ------------------------------------------------------------------------
     3. About Section
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const about = data.about || {};
    const heading = document.getElementById("about-heading");
    if (heading && about.heading) heading.textContent = about.heading;

    const paraContainer = document.getElementById("about-paragraphs");
    if (paraContainer && Array.isArray(about.paragraphs)) {
      paraContainer.innerHTML = about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    const highlightsContainer = document.getElementById("about-highlights");
    if (highlightsContainer && Array.isArray(about.highlights)) {
      highlightsContainer.innerHTML = about.highlights
        .filter((h) => h && h.label && h.value)
        .map(
          (item) => `
          <div class="highlight-item">
            <span class="highlight-label">${escapeHtml(item.label)}</span>
            <span class="highlight-value">${escapeHtml(item.value)}</span>
          </div>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     4. Skills & Coursework
     ------------------------------------------------------------------------ */
  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container || !Array.isArray(data.skillGroups)) return;

    container.innerHTML = data.skillGroups
      .map((group) => {
        const icon = ICON_SVGS[group.icon] || ICON_SVGS.code;
        const tags = (group.items || [])
          .map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
          .join("");

        return `
        <article class="skill-card reveal">
          <div class="skill-icon">${icon}</div>
          <h3 class="skill-card-title">${escapeHtml(group.title)}</h3>
          <p class="skill-card-desc">${escapeHtml(group.description || "")}</p>
          <div class="tag-list">${tags}</div>
        </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     5. Projects (Supports Easy Additions & Auto Category Filtering)
     ------------------------------------------------------------------------ */
  let activeCategory = "All";

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const countPill = document.getElementById("projects-count-pill");
    const filtersEl = document.getElementById("project-filters");
    if (!grid) return;

    const allProjects = Array.isArray(data.projects) ? data.projects : [];
    const categories = [
      ...new Set(
        allProjects
          .map((p) => String(p.category || "").trim())
          .filter(Boolean)
      )
    ];

    // Show category filter bar only when 2+ categories exist
    if (filtersEl) {
      if (categories.length >= 2) {
        const filterItems = ["All", ...categories];
        filtersEl.hidden = false;
        filtersEl.innerHTML = filterItems
          .map(
            (cat) => `
            <button
              type="button"
              class="filter-btn ${activeCategory === cat ? "is-active" : ""}"
              data-filter="${escapeHtml(cat)}"
            >${escapeHtml(cat)}</button>`
          )
          .join("");

        filtersEl.querySelectorAll("[data-filter]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCategory = btn.getAttribute("data-filter") || "All";
            renderProjects();
          });
        });
      } else {
        filtersEl.hidden = true;
      }
    }

    const filtered =
      activeCategory === "All"
        ? allProjects
        : allProjects.filter(
            (p) => String(p.category || "").trim() === activeCategory
          );

    if (countPill) {
      const label =
        allProjects.length === 1 ? "1 Project" : `${allProjects.length} Projects`;
      countPill.textContent = label;
    }

    grid.classList.toggle("is-single", filtered.length === 1);

    if (!filtered.length) {
      grid.innerHTML = `
        <article class="project-card reveal is-visible">
          <div>
            <h3 class="project-title">No projects in this category yet</h3>
            <p class="project-summary">Add a project inside <code>portfolio-data.js</code> to display it here.</p>
          </div>
        </article>`;
      return;
    }

    grid.innerHTML = filtered
      .map((project, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const githubUrl = sanitizeUrl(project.githubUrl);
        const liveUrl = sanitizeUrl(project.liveUrl);

        const featuresHtml = Array.isArray(project.features) && project.features.length
          ? `
          <div class="project-features-box">
            <div class="features-label">Key Features</div>
            <ul class="feature-list">
              ${project.features
                .map(
                  (feat) => `
                <li class="feature-item">
                  ${ICON_SVGS.check}
                  <span>${escapeHtml(feat)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>`
          : "";

        const techHtml = Array.isArray(project.technologies) && project.technologies.length
          ? `<div class="project-tech">${project.technologies
              .map((tech) => `<span class="skill-tag">${escapeHtml(tech)}</span>`)
              .join("")}</div>`
          : "";

        const buttons = [];
        if (githubUrl) {
          buttons.push(`
            <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              <span class="btn-icon-sm">${ICON_SVGS.github}</span>
              <span>View on GitHub</span>
            </a>`);
        }
        if (liveUrl) {
          buttons.push(`
            <a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <span>Live Demo</span>
              ${ICON_SVGS.external}
            </a>`);
        }

        const actionsHtml = buttons.length
          ? `<div class="project-actions">${buttons.join("")}</div>`
          : "";

        return `
        <article class="project-card reveal is-visible">
          <div>
            <div class="project-header">
              <span class="project-category">${escapeHtml(project.category || "Project")}</span>
              <span class="project-index">${num}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-summary">${escapeHtml(project.summary || "")}</p>
            ${techHtml}
            ${actionsHtml}
          </div>
          ${featuresHtml}
        </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     6. Education
     ------------------------------------------------------------------------ */
  function renderEducation() {
    const container = document.getElementById("education-list");
    if (!container || !Array.isArray(data.education)) return;

    container.innerHTML = data.education
      .map((edu) => {
        const institutionHtml = String(edu.institution || "").trim()
          ? `<p class="edu-institution">${escapeHtml(edu.institution)}</p>`
          : "";
        const durationHtml = String(edu.duration || "").trim()
          ? `<span class="edu-duration">${escapeHtml(edu.duration)}</span>`
          : "";
        const descHtml = String(edu.description || "").trim()
          ? `<p class="edu-desc">${escapeHtml(edu.description)}</p>`
          : "";
        const courseworkHtml =
          Array.isArray(edu.coursework) && edu.coursework.length
            ? `
            <div class="edu-coursework">
              <span class="edu-coursework-label">Relevant Coursework</span>
              <div class="tag-list">
                ${edu.coursework
                  .map((course) => `<span class="skill-tag">${escapeHtml(course)}</span>`)
                  .join("")}
              </div>
            </div>`
            : "";

        return `
        <article class="edu-card reveal">
          <div class="edu-icon">${ICON_SVGS.cap}</div>
          <div class="edu-body">
            <div class="edu-top">
              <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
              ${durationHtml}
            </div>
            ${institutionHtml}
            ${descHtml}
            ${courseworkHtml}
          </div>
        </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     7. Contact Cards (Auto-hides empty optional fields)
     ------------------------------------------------------------------------ */
  function renderContact() {
    const contact = data.contact || {};
    const heading = document.getElementById("contact-heading");
    const desc = document.getElementById("contact-description");
    const grid = document.getElementById("contact-links-grid");

    if (heading && contact.heading) heading.textContent = contact.heading;
    if (desc && contact.description) desc.textContent = contact.description;
    if (!grid) return;

    const cards = [];

    const githubUrl = sanitizeUrl(contact.githubUrl);
    if (githubUrl) {
      const handle =
        contact.githubHandle || githubUrl.replace(/^https?:\/\/(www\.)?github\.com\//i, "@");
      cards.push(`
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="contact-card">
          <div class="contact-card-left">
            <div class="contact-card-icon">${ICON_SVGS.github}</div>
            <div>
              <span class="contact-card-label">GitHub</span>
              <span class="contact-card-value">${escapeHtml(handle)}</span>
            </div>
          </div>
          ${ICON_SVGS.arrowRight}
        </a>`);
    }

    const email = String(contact.email || "").trim();
    if (email) {
      cards.push(`
        <div class="contact-card">
          <a href="mailto:${escapeHtml(email)}" class="contact-card-left">
            <div class="contact-card-icon">${ICON_SVGS.mail}</div>
            <div>
              <span class="contact-card-label">Email</span>
              <span class="contact-card-value">${escapeHtml(email)}</span>
            </div>
          </a>
          <button type="button" class="copy-btn" data-copy-email="${escapeHtml(email)}">Copy</button>
        </div>`);
    }

    const linkedinUrl = sanitizeUrl(contact.linkedin);
    if (linkedinUrl) {
      cards.push(`
        <a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-card">
          <div class="contact-card-left">
            <div class="contact-card-icon">${ICON_SVGS.linkedin}</div>
            <div>
              <span class="contact-card-label">LinkedIn</span>
              <span class="contact-card-value">View Profile</span>
            </div>
          </div>
          ${ICON_SVGS.arrowRight}
        </a>`);
    }

    const locationText = String(contact.location || "").trim();
    if (locationText) {
      cards.push(`
        <div class="contact-card">
          <div class="contact-card-left">
            <div class="contact-card-icon">${ICON_SVGS.pin}</div>
            <div>
              <span class="contact-card-label">Location</span>
              <span class="contact-card-value">${escapeHtml(locationText)}</span>
            </div>
          </div>
        </div>`);
    }

    grid.innerHTML = cards.join("");

    grid.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-copy-email") || "";
        if (!value) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(value)
            .then(() => showToast(`Copied email: ${value}`))
            .catch(() => showToast(value));
        } else {
          showToast(value);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Navigation, Sticky Header & Scroll Spy
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const closeMenu = () => {
      if (!toggle || !nav) return;
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        nav.classList.toggle("is-open", !isOpen);
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (
          nav.classList.contains("is-open") &&
          !nav.contains(event.target) &&
          !toggle.contains(event.target)
        ) {
          closeMenu();
        }
      });
    }

    // Header scroll shadow
    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active section highlight
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function setupRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  renderProfile();
  setupResumeLinks();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderContact();
  setupNavigation();
  setupRevealAnimations();
})();
