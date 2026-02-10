// Tab switching for World Cup website
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update active button
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update visible content
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === targetTab) {
          content.classList.add('active');
          // Re-trigger animation on tab switch
          const card = content.querySelector('.card');
          if (card) {
            card.classList.remove('animate-in');
            void card.offsetWidth; // Trigger reflow
            card.classList.add('animate-in');
          }
        }
      });
    });
  });
});
