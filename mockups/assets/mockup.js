// Shared mockup behaviour: scroll reveals, condensing nav, current-section nav state.
// Content is visible without JS; the .js class opts in to motion.
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // Stagger index for grouped reveals
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--i', i);
    });
  });

  const items = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  }

  // Page-load moment: wait two frames so the starting state is painted and the transitions run
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

  // Condense the header after the first scroll
  const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mark the nav link for the section in view
  const links = [...document.querySelectorAll('[data-nav] a[href^="#"]')];
  const targets = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if (targets.length && 'IntersectionObserver' in window) {
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => {
            if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => navIO.observe(t));
  }
})();
