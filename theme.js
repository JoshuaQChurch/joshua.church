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
      button.textContent = next + ' mode';
      button.setAttribute('aria-label', 'Switch to ' + next.toLowerCase() + ' mode');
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
