(() => {
  const cfg = window.SITE_CONFIG;
  const placeholderUser = !cfg.githubUsername || cfg.githubUsername.includes("YOUR_GITHUB_USERNAME");

  function getProfileUrl() {
    if (placeholderUser) return "https://github.com";
    return `https://github.com/${cfg.githubUsername}`;
  }

  function getRepoUrl() {
    if (placeholderUser) return "https://github.com";
    return `https://github.com/${cfg.githubUsername}/${cfg.repoName}`;
  }

  function getReleasesUrl() {
    return placeholderUser ? getProfileUrl() : `${getRepoUrl()}/releases`;
  }

  function getIssuesUrl() {
    return placeholderUser ? getProfileUrl() : `${getRepoUrl()}/issues`;
  }

  function getDownloadUrl(app) {
    if (placeholderUser || !app.releaseTag || !app.assetName) return null;
    return `https://github.com/${cfg.githubUsername}/${cfg.repoName}/releases/download/${encodeURIComponent(app.releaseTag)}/${encodeURIComponent(app.assetName)}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3800);
  }

  function handleDownloadClick(e, app) {
    const url = getDownloadUrl(app);
    if (!url) {
      e.preventDefault();
      showToast(`Set your GitHub username in assets/js/config.js and upload "${app.assetName}" to GitHub Releases (${app.releaseTag}).`);
    }
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("Could not copy automatically.");
    }
    ta.remove();
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function iconMarkup(app, cls = "") {
    if (app.icon) {
      return `<img class="${cls}" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} icon" loading="lazy" />`;
    }
    return `<span class="app-icon-fallback" aria-hidden="true">${escapeHtml(app.fallbackLetter || app.name[0])}</span>`;
  }

  function bindGlobalLinks() {
    const profileUrl = getProfileUrl();
    const releasesUrl = getReleasesUrl();
    const issuesUrl = getIssuesUrl();

    ["navGithubBtn", "mobileGithubBtn", "footerGithubBtn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = profileUrl;
    });
    ["heroReleasesBtn", "footerReleasesBtn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = releasesUrl;
    });
    const issuesBtn = document.getElementById("feedbackIssuesBtn");
    if (issuesBtn) issuesBtn.href = issuesUrl;

    const statusBadge = document.getElementById("repoStatusBadge");
    if (statusBadge) {
      statusBadge.textContent = placeholderUser
        ? "Config: set githubUsername in assets/js/config.js"
        : `${cfg.githubUsername}/${cfg.repoName}`;
    }
  }

  function renderHeroQuickList() {
    const wrap = document.getElementById("heroQuickList");
    if (!wrap) return;
    const readyApps = cfg.apps.filter(a => a.status === "ready");
    wrap.innerHTML = readyApps.map(app => `
      <button type="button" class="quick-row" data-open-modal="${escapeHtml(app.id)}">
        ${iconMarkup(app, "quick-icon")}
        <span class="quick-meta">
          <span class="quick-name">${escapeHtml(app.name)}</span>
          <span class="quick-sub">${escapeHtml(app.version)} &middot; ${escapeHtml(app.sizeLabel)} &middot; Windows</span>
        </span>
        <span class="quick-badge">Setup</span>
      </button>
    `).join("");

    wrap.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const app = cfg.apps.find(a => a.id === btn.dataset.openModal);
        if (app) openModal(app);
      });
    });
  }

  function renderApps(filter = "all") {
    const grid = document.getElementById("appsGrid");
    if (!grid) return;

    const list = cfg.apps.filter(app => {
      if (filter === "all") return app.status === "ready";
      return app.status === filter;
    });

    grid.innerHTML = list.map(app => {
      const isReady = app.status === "ready";
      const dlUrl = getDownloadUrl(app);
      const chips = (app.highlights || []).slice(0, 3).map(h => `<span class="chip">${escapeHtml(h)}</span>`).join("");
      const shots = app.screenshots || [];
      const previewHtml = shots.length
        ? `<button type="button" class="card-preview" data-preview-app="${escapeHtml(app.id)}" aria-label="Preview ${escapeHtml(app.name)} screenshots">
             <img src="${escapeHtml(shots[0].src)}" alt="${escapeHtml(shots[0].caption)}" loading="lazy" />
             <span class="card-preview-badge">${shots.length} ${shots.length === 1 ? "shot" : "shots"}</span>
           </button>`
        : "";

      return `
        <article class="app-card">
          <div class="app-card-top">
            <div class="app-icon-wrap">${iconMarkup(app)}</div>
            <span class="status-tag ${isReady ? "status-ready" : "status-paused"}">
              ${isReady ? "Ready" : "Paused Lab"}
            </span>
          </div>
          ${previewHtml}
          <h3>${escapeHtml(app.name)}</h3>
          <div class="app-meta">
            <span>${escapeHtml(app.version)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(app.sizeLabel)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(app.platform)}</span>
          </div>
          <p class="app-desc">${escapeHtml(app.shortDescription)}</p>
          <div class="chip-list">${chips}</div>
          <div class="card-actions">
            ${isReady
              ? `<a href="${dlUrl ? escapeHtml(dlUrl) : "#apps"}" class="btn btn-primary btn-sm" data-download-id="${escapeHtml(app.id)}" ${dlUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>
                  </svg>
                  <span>Download</span>
                </a>`
              : `<button type="button" class="btn btn-secondary btn-sm" data-open-modal="${escapeHtml(app.id)}">View Notes</button>`
            }
            <button type="button" class="btn btn-ghost btn-sm" data-open-modal="${escapeHtml(app.id)}">Details</button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-preview-app]").forEach(btn => {
      btn.addEventListener("click", () => {
        const app = cfg.apps.find(a => a.id === btn.dataset.previewApp);
        if (app && app.screenshots && app.screenshots.length) {
          const items = app.screenshots.map(s => ({ ...s, appName: app.name }));
          openLightbox(items, 0);
        }
      });
    });

    grid.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const app = cfg.apps.find(a => a.id === btn.dataset.openModal);
        if (app) openModal(app);
      });
    });

    grid.querySelectorAll("[data-download-id]").forEach(link => {
      const app = cfg.apps.find(a => a.id === link.dataset.downloadId);
      if (app) link.addEventListener("click", e => handleDownloadClick(e, app));
    });
  }

  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  function getAllGalleryItems(filter = "all") {
    const out = [];
    cfg.apps.forEach(app => {
      if (filter !== "all" && app.id !== filter) return;
      (app.screenshots || []).forEach(shot => {
        out.push({
          ...shot,
          appId: app.id,
          appName: app.name,
          isDialog: app.id === "adm-pro"
        });
      });
    });
    return out;
  }

  function renderGallery(filter = "all") {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    const items = getAllGalleryItems(filter);
    grid.innerHTML = items.map((item, idx) => `
      <button type="button" class="gallery-item ${item.isDialog ? "is-dialog" : ""}" data-shot-index="${idx}">
        <span class="gallery-thumb">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        </span>
        <span class="gallery-meta">
          <span class="gallery-app">${escapeHtml(item.appName)}</span>
          <span class="gallery-cap">${escapeHtml(item.caption)}</span>
        </span>
      </button>
    `).join("");

    grid.querySelectorAll("[data-shot-index]").forEach(btn => {
      btn.addEventListener("click", () => {
        openLightbox(items, Number(btn.dataset.shotIndex));
      });
    });
  }

  function openLightbox(items, index = 0) {
    if (!items || !items.length) return;
    activeLightboxItems = items;
    activeLightboxIndex = (index + items.length) % items.length;
    updateLightbox();
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const item = activeLightboxItems[activeLightboxIndex];
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    const prev = document.getElementById("lightboxPrevBtn");
    const next = document.getElementById("lightboxNextBtn");
    if (!item || !img || !cap) return;
    img.src = item.src;
    img.alt = item.caption;
    cap.textContent = `${item.appName} — ${item.caption} (${activeLightboxIndex + 1}/${activeLightboxItems.length})`;
    const multi = activeLightboxItems.length > 1;
    if (prev) prev.hidden = !multi;
    if (next) next.hidden = !multi;
  }

  function stepLightbox(delta) {
    if (activeLightboxItems.length <= 1) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxItems.length) % activeLightboxItems.length;
    updateLightbox();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
    const modal = document.getElementById("appModal");
    if (!modal || modal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function renderLabSection() {
    const wrap = document.getElementById("labContainer");
    if (!wrap) return;
    const paused = cfg.apps.filter(a => a.status === "paused");
    wrap.innerHTML = paused.map(app => `
      <div class="lab-card">
        <div class="lab-card-left">
          <div class="app-icon-wrap">${iconMarkup(app)}</div>
          <div>
            <h3>
              <span>${escapeHtml(app.name)}</span>
              <span class="status-tag status-paused">On Hold &middot; Source Archived</span>
            </h3>
            <p>${escapeHtml(app.shortDescription)}</p>
          </div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-open-modal="${escapeHtml(app.id)}">Read Overview</button>
      </div>
    `).join("");

    wrap.querySelectorAll("[data-open-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const app = cfg.apps.find(a => a.id === btn.dataset.openModal);
        if (app) openModal(app);
      });
    });
  }

  function openModal(app) {
    const modal = document.getElementById("appModal");
    const body = document.getElementById("modalBody");
    if (!modal || !body) return;

    const isReady = app.status === "ready";
    const dlUrl = getDownloadUrl(app);

    const featuresHtml = (app.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join("");
    const shots = app.screenshots || [];
    const shotsHtml = shots.length
      ? `
        <div class="modal-section">
          <h4>Screenshots</h4>
          <div class="modal-shots">
            ${shots.map((s, i) => `
              <button type="button" class="modal-shot-btn" data-modal-shot="${i}" aria-label="${escapeHtml(s.caption)}">
                <img src="${escapeHtml(s.src)}" alt="${escapeHtml(s.caption)}" loading="lazy" />
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";
    const hotkeysHtml = app.hotkeys && app.hotkeys.length
      ? `
        <div class="modal-section">
          <h4>Global Hotkeys</h4>
          <div class="hotkey-grid">
            ${app.hotkeys.map(h => `<span class="hotkey-pill"><kbd>${escapeHtml(h.key)}</kbd><span>${escapeHtml(h.action)}</span></span>`).join("")}
          </div>
        </div>
      ` : "";

    const checksumHtml = app.sha256
      ? `
        <div class="modal-section">
          <h4>SHA-256 Checksum (${escapeHtml(app.assetName)})</h4>
          <div class="checksum-box">
            <code>${escapeHtml(app.sha256)}</code>
            <button type="button" class="btn btn-ghost btn-sm" id="copyHashBtn">Copy</button>
          </div>
        </div>
      ` : "";

    const noteHtml = app.note
      ? `
        <div class="modal-section">
          <div class="note-box">${escapeHtml(app.note)}</div>
        </div>
      ` : "";

    body.innerHTML = `
      <div class="modal-head">
        <div class="app-icon-wrap">${iconMarkup(app)}</div>
        <div>
          <h3 id="modalTitle">${escapeHtml(app.name)}</h3>
          <div class="app-meta" style="margin-bottom:0">
            <span class="status-tag ${isReady ? "status-ready" : "status-paused"}">${isReady ? "Ready" : "Paused Lab"}</span>
            <span>${escapeHtml(app.version)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(app.sizeLabel)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(app.updated)}</span>
          </div>
        </div>
      </div>

      <p style="margin:0;color:#c7d1e0;line-height:1.65">${escapeHtml(app.fullDescription || app.shortDescription)}</p>

      <div class="modal-section">
        <h4>Key Features</h4>
        <ul class="feature-list">${featuresHtml}</ul>
      </div>

      ${shotsHtml}
      ${hotkeysHtml}
      ${checksumHtml}
      ${noteHtml}

      <div class="modal-footer">
        ${isReady
          ? `<a href="${dlUrl ? escapeHtml(dlUrl) : "#apps"}" class="btn btn-primary" id="modalDownloadBtn" ${dlUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>
              Download ${escapeHtml(app.assetName || "Setup.exe")}
            </a>`
          : ""
        }
        <a href="${escapeHtml(getIssuesUrl())}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          Send Feedback
        </a>
      </div>
    `;

    const hashBtn = document.getElementById("copyHashBtn");
    if (hashBtn && app.sha256) {
      hashBtn.addEventListener("click", () => copyText(app.sha256, "SHA-256 checksum copied."));
    }
    body.querySelectorAll("[data-modal-shot]").forEach(btn => {
      btn.addEventListener("click", () => {
        openLightbox(shots.map(s => ({ ...s, appName: app.name })), Number(btn.dataset.modalShot));
      });
    });
    const modalDl = document.getElementById("modalDownloadBtn");
    if (modalDl) {
      modalDl.addEventListener("click", e => handleDownloadClick(e, app));
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("appModal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initEvents() {
    document.querySelectorAll(".filter-btn[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn[data-filter]").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderApps(btn.dataset.filter);
      });
    });

    document.querySelectorAll(".filter-btn[data-gallery-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn[data-gallery-filter]").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderGallery(btn.dataset.galleryFilter);
      });
    });

    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxCloseBtn");
    const lbPrev = document.getElementById("lightboxPrevBtn");
    const lbNext = document.getElementById("lightboxNextBtn");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
    if (lb) {
      lb.addEventListener("click", e => {
        if (e.target === lb) closeLightbox();
      });
    }

    const modal = document.getElementById("appModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", e => {
      if (lb && !lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", () => {
        const open = !mobileNav.hidden;
        mobileNav.hidden = open;
        mobileBtn.setAttribute("aria-expanded", String(!open));
      });
      mobileNav.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          mobileNav.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const copyBtn = document.getElementById("copySiteUrlBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(window.location.href, "Site link copied to clipboard.");
      });
    }
  }

  bindGlobalLinks();
  renderHeroQuickList();
  renderApps("all");
  renderGallery("all");
  renderLabSection();
  initEvents();
})();
