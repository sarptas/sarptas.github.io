// Mobile navigation toggle & publication filter
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const pubSearch = document.getElementById("pub-search");
  const pubItems = document.querySelectorAll(".pub-item");
  const pubCount = document.getElementById("pub-count");

  if (pubSearch && pubItems.length > 0) {
    pubSearch.addEventListener("input", () => {
      const query = pubSearch.value.trim().toLowerCase();
      let visible = 0;

      pubItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const match = !query || text.includes(query);
        item.style.display = match ? "" : "none";
        if (match) visible += 1;
      });

      if (pubCount) {
        pubCount.textContent = `${visible} of ${pubItems.length} publications`;
      }
    });
  }
});
