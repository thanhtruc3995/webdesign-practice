export function initNavbarMobile() {
  document.querySelectorAll('.navbar').forEach(navbar => {
    const hamburger = navbar.querySelector('.navbar__hamburger');
    const mobilePanel = navbar.querySelector('.navbar__mobile-panel');

    if (hamburger && mobilePanel) {
      hamburger.addEventListener('click', () => {
        mobilePanel.classList.toggle('show');
      });
    }
  });
}
