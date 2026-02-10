(function () {
  const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  const topLinks = Array.from(document.querySelectorAll(".top-bar__nav a"));
  const oddsBars = Array.from(document.querySelectorAll(".fill"));

  function updateOdds(activeKey) {
    oddsBars.forEach((bar) => {
      const nextWidth = activeKey === "prediction" ? Number(bar.dataset.odds || 0) : 0;
      bar.style.width = nextWidth + "%";
    });
  }

  function activateTab(targetKey, moveFocus) {
    tabButtons.forEach((button) => {
      const isActive = button.dataset.target === targetKey;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
      button.setAttribute("tabindex", isActive ? "0" : "-1");

      if (isActive && moveFocus) {
        button.focus();
      }
    });

    tabPanels.forEach((panel) => {
      const isActive = panel.id === "panel-" + targetKey;
      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });

    updateOdds(targetKey);
  }

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activateTab(button.dataset.target, false);
    });

    button.addEventListener("keydown", (event) => {
      const currentIndex = tabButtons.indexOf(button);
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % tabButtons.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabButtons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateTab(tabButtons[nextIndex].dataset.target, true);
    });
  });

  topLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const panelId = link.getAttribute("href") || "";
      const targetKey = panelId.replace("#panel-", "");
      if (!targetKey) {
        return;
      }

      event.preventDefault();
      activateTab(targetKey, false);
      document.getElementById("panel-" + targetKey)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  activateTab("about", false);
})();
