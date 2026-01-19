/* =========================
START: script.js
========================= */
(() => {
  const menuBtn = document.querySelector('.menu');
  const mnav = document.getElementById('mnav');

  function closeMenu(){
    if (!menuBtn || !mnav) return;
    mnav.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu(){
    if (!menuBtn || !mnav) return;
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    mnav.hidden = isOpen;
  }

  if (menuBtn && mnav){
    menuBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mnav.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) closeMenu();
    });

    // Close on Escape
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  // Smooth scroll for same-page anchors
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const id = a.getAttribute('href');
    if (!id || id.length < 2) return;

    const el = document.querySelector(id);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
/* =========================
END: script.js
========================= */
