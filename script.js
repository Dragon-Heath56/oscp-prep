const navLinks = Array.from(document.querySelectorAll(".sidebar-nav a"));
const trackedSections = Array.from(document.querySelectorAll("main [id]"));

if ("IntersectionObserver" in window && navLinks.length > 0 && trackedSections.length > 0) {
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
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    }
  );

  trackedSections.forEach((section) => observer.observe(section));
}
