(() => {
  const root = document.documentElement;
  const key = 'joshua.church.theme';

  // Run before the first paint to avoid flashing dark mode for returning light-mode users.
  try {
    if (localStorage.getItem(key) === 'light') root.dataset.theme = 'light';
  } catch {
    /* Storage is optional. */
  }

  // Both pages load this script in the head, before the header exists.
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.createElement('button');
    button.className = 'theme';

    // Announce the theme the button will switch to.
    function updateLabel() {
      const next = root.dataset.theme === 'light' ? 'Dark' : 'Light';
      const path = next === 'Light'
        ? 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'
        : 'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z';
      button.innerHTML = `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <path d="${path}" /></svg>`;
      button.title = 'Switch to ' + next.toLowerCase() + ' mode';
      button.setAttribute('aria-label', button.title);
    }

    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      updateLabel();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        /* Keep the current page usable without storage. */
      }
    });
    updateLabel();
    document.querySelector('header').append(button);
  });
})();
