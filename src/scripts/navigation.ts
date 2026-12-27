function setNavOpen(open: boolean): void {
  if (typeof document === 'undefined') return;
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('nav-open', open);
}

function closeNav(): void {
  setNavOpen(false);
}

function initNavToggle(): void {
  if (typeof document === 'undefined') return;
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', (event: Event) => {
    event.preventDefault();
    setNavOpen(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', (event: Event) => {
    const target = event.target as Element | null;
    if (target?.closest('a')) closeNav();
  });

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event: Event) => {
    if (!nav.classList.contains('is-open')) return;
    const target = event.target as Node | null;
    const header = toggle.closest('.site-header');
    if (target && header && !header.contains(target)) closeNav();
  });

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const desktop = window.matchMedia('(min-width: 721px)');
    desktop.addEventListener('change', (event) => {
      if (event.matches) closeNav();
    });
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavToggle);
  } else {
    initNavToggle();
  }
}
