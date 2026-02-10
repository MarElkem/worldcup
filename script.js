(function () {
  const tabButtons = Array.from(document.querySelectorAll(".tab-button"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  const bubbleHost = document.getElementById("bubbles");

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

  function spawnBubbles() {
    if (!bubbleHost) {
      return;
    }

    const colors = [
      "rgba(89, 230, 207, 0.65)",
      "rgba(100, 0, 255, 0.45)",
      "rgba(166, 239, 0, 0.58)",
      "rgba(255, 77, 16, 0.48)",
      "rgba(50, 86, 246, 0.5)",
      "rgba(162, 133, 232, 0.52)",
      "rgba(235, 0, 0, 0.32)"
    ];

    for (let i = 0; i < 28; i += 1) {
      const bubble = document.createElement("span");
      bubble.className = "bubble";

      const size = Math.round(18 + Math.random() * 92);
      const left = Math.random() * 100;
      const duration = 9 + Math.random() * 11;
      const delay = -Math.random() * 16;
      const color = colors[i % colors.length];

      bubble.style.width = size + "px";
      bubble.style.height = size + "px";
      bubble.style.left = left + "%";
      bubble.style.animationDuration = duration + "s";
      bubble.style.animationDelay = delay + "s";
      bubble.style.background = color;

      bubbleHost.appendChild(bubble);
    }
  }

  spawnBubbles();
})();
