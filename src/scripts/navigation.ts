function setNavOpen(open: boolean): void {
  if (typeof document === 'undefined') return;
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

function initNavToggle(): void {
  if (typeof document === 'undefined') return;
  const toggle = document.getElementById('nav-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', (event: Event) => {
    event.preventDefault();
    const nav = document.getElementById('site-nav');
    if (!nav) return;
    setNavOpen(!nav.classList.contains('is-open'));
  });
}

function closeNav(): void {
  setNavOpen(false);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('#site-nav a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavToggle);
  } else {
    initNavToggle();
  }
}
