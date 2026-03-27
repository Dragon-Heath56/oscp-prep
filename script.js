const focusToggle = document.querySelector("[data-focus-toggle]");
const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const archiveCards = Array.from(document.querySelectorAll(".box-card"));
const filterStatus = document.querySelector("#filter-status");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const trackedSections = Array.from(document.querySelectorAll("main > section[id]"));

if (focusToggle) {
  focusToggle.addEventListener("click", () => {
    const focusModeEnabled = document.body.classList.toggle("focus-mode");

    focusToggle.textContent = focusModeEnabled ? "Close reader mode" : "Open reader mode";
    focusToggle.setAttribute("aria-pressed", String(focusModeEnabled));
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.tabTarget;

    tabButtons.forEach((item) => {
      const isActive = item === button;

      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((panel) => {
      const isActive = panel.id === `tab-${targetId}`;

      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));

    archiveCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      const matches = filter === "all" || tags.includes(filter);

      card.classList.toggle("is-muted", !matches);
    });

    if (filterStatus) {
      filterStatus.textContent =
        filter === "all"
          ? "Showing all cards. Use the filters to preview how your future archive can be grouped."
          : `Filtered to ${filter.replace("-", " ")} cards. Non-matching cards stay visible but fade back.`;
    }
  });
});

if ("IntersectionObserver" in window && trackedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-current", isCurrent);
        });
      });
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: 0.1,
    }
  );

  trackedSections.forEach((section) => observer.observe(section));
}
