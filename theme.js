(() => {
  const root = document.documentElement;
  const key = 'joshua.church.theme';
  // Restore the preference before the stylesheet loads.
  try {
    if (localStorage.getItem(key) === 'light') root.dataset.theme = 'light';
  } catch { /* Storage is optional. */ }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.createElement('button');
    button.className = 'theme';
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
      } catch { /* Keep the current page usable without storage. */ }
    });
    updateLabel();
    document.querySelector('header').append(button);
  });
})();
