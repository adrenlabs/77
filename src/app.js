(() => {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const categoryNav = document.getElementById("categoryNav");
  const projectGrid = document.getElementById("projectGrid");
  const emptyState = document.getElementById("emptyState");
  const dialog = document.getElementById("projectDialog");
  const frame = document.getElementById("projectFrame");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogCategory = document.getElementById("dialogCategory");
  const dialogDescription = document.getElementById("dialogDescription");
  const dialogWatch = document.getElementById("dialogWatch");

  const slug = (value) => String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderFilters() {
    if (!categoryNav) return;
    const categories = Array.from(new Set(
      projects.map((project) => String(project.category || "").trim()).filter(Boolean)
    ));

    categoryNav.replaceChildren();

    const featured = makeElement("button", "category-button is-active", "Featured");
    featured.type = "button";
    featured.dataset.filter = "all";
    featured.setAttribute("aria-pressed", "true");
    categoryNav.appendChild(featured);

    categories.forEach((category) => {
      const button = makeElement("button", "category-button", category);
      button.type = "button";
      button.dataset.filter = slug(category);
      button.setAttribute("aria-pressed", "false");
      categoryNav.appendChild(button);
    });

    categoryNav.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;

      categoryNav.querySelectorAll(".category-button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      renderProjects(button.dataset.filter);
    });
  }

  function openProject(project) {
    if (!dialog) return;

    dialogTitle.textContent = project.title || "Untitled project";
    dialogCategory.textContent = project.category || "Project";
    dialogDescription.textContent = project.description || "";
    dialogWatch.href = project.link || "#";
    dialogWatch.hidden = !project.link;
    frame.src = project.embed || "about:blank";
    frame.title = (project.title || "Project") + " video";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function renderProjects(filter) {
    if (!projectGrid) return;
    projectGrid.replaceChildren();

    const visibleProjects = projects.filter((project) => {
      return filter === "all" || slug(project.category) === filter;
    });

    visibleProjects.forEach((project) => {
      const card = makeElement("button", "project-card");
      card.type = "button";
      card.dataset.shape = project.shape === "wide" ? "wide" : "portrait";
      card.setAttribute("aria-label", "Open " + (project.title || "project"));

      if (project.thumbnail) {
        const image = makeElement("img", "project-thumb");
        image.src = project.thumbnail;
        image.alt = project.title ? project.title + " thumbnail" : "Project thumbnail";
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => image.remove(), { once: true });
        card.appendChild(image);
      } else {
        card.appendChild(makeElement("div", "project-placeholder", "77"));
      }

      card.appendChild(makeElement("div", "project-shade"));
      const info = makeElement("div", "project-info");
      info.appendChild(makeElement("span", "project-category", project.category || "Selected work"));
      info.appendChild(makeElement("h3", "project-title", project.title || "Untitled project"));
      card.appendChild(info);

      const openIcon = makeElement("span", "project-open", "↗");
      openIcon.setAttribute("aria-hidden", "true");
      card.appendChild(openIcon);

      card.addEventListener("click", () => openProject(project));
      projectGrid.appendChild(card);
    });

    if (emptyState) emptyState.hidden = visibleProjects.length > 0;
  }

  function closeProject() {
    if (dialog && typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else if (dialog) {
      dialog.removeAttribute("open");
      frame.src = "about:blank";
    }
  }

  const closeButton = document.getElementById("dialogClose");
  if (closeButton) closeButton.addEventListener("click", closeProject);

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeProject();
    });
    dialog.addEventListener("close", () => {
      frame.src = "about:blank";
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderFilters();
  renderProjects("all");

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const dockLinks = Array.from(document.querySelectorAll(".dock-link"));
  if ("IntersectionObserver" in window && sections.length && dockLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        dockLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
        });
      });
    }, { rootMargin: "-38% 0px -48% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();