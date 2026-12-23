// Runs in <head> before first paint. Layout.astro inlines this file as it is.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Resolve the theme early so the page never flashes the wrong one.
  let stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch {}
  root.dataset.theme = stored ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  // Phones colour the browser bar to match the page.
  const bar = document.querySelector('meta[name=theme-color]');
  const colourBar = () => (bar.content = root.dataset.theme === 'light' ? '#e9edf4' : '#07080b');
  colourBar();
  new MutationObserver(colourBar).observe(root, { attributeFilter: ['data-theme'] });

  // Name the picture and title shared by a project's card and its page, so the
  // browser can grow one into the other. Both pages agree on the same project:
  // the one on the far side if this page has a card for it, else this page's own.
  const parts = { art: '[data-project-art]', title: '[data-project-title]' };
  const slugOf = (url) => (url ? (new URL(url, location.href).pathname.match(/^\/projects\/([\w-]+)/)?.[1] ?? '') : '');
  const find = (slug) => slug && document.querySelector(`[data-project="${slug}"]`);
  const clear = () =>
    Object.values(parts).forEach((part) =>
      document.querySelectorAll(part).forEach((element) => (element.style.viewTransitionName = ''))
    );
  const pair = (url) => {
    clear();
    const project = find(slugOf(url)) || find(slugOf(location.href));
    if (!project) return;
    Object.entries(parts).forEach(([name, part]) => {
      const element = project.querySelector(part);
      if (element) element.style.viewTransitionName = `project-${name}`;
    });
  };

  addEventListener('pageswap', (event) => {
    if (event.viewTransition) pair(event.activation?.entry?.url);
  });

  addEventListener('pagereveal', (event) => {
    if (!event.viewTransition) return;
    root.classList.add('arrived');
    pair(window.navigation?.activation?.from?.url ?? document.referrer);
    event.viewTransition.finished.finally(clear);
  });
})();
