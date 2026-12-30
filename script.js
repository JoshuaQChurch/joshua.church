// Keep the static footer current without rebuilding the site.
document.getElementById('year').textContent = new Date().getFullYear();

const shortcuts = document.querySelector('.jump');
const nextLink = document.getElementById('next-section');
const sections = [...document.querySelectorAll('main > section[id]')];
const header = document.querySelector('header');
const progress = document.getElementById('progress');
const links = [...header.querySelectorAll('nav a')];
let currentLink;

// Collapse the mobile menu before the browser positions the selected section.
const menu = header.querySelector('.menu');
const mobile = matchMedia('(max-width: 760px)');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  measureHeader();
}
menu.classList.add('ready');
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) && menu.getAttribute('aria-expanded') === 'true') setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Account for wrapping navigation and changes in text size.
function measureHeader() {
  const height = getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
  document.documentElement.style.setProperty('--header-offset', height + 16 + 'px');
  updateShortcuts();
}

function updateShortcuts() {
  shortcuts.hidden = window.scrollY < 100;
  // Match the anchor offset in CSS and allow for subpixel scroll rounding.
  const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const next = sections.find((section) => section.getBoundingClientRect().top > top + 2);
  // Short sections near the footer may never reach the top of the viewport.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY / range)) + ')';
  const active = atEnd || !next ? sections.at(-1) : sections[sections.indexOf(next) - 1];
  const link = links.find((item) => item.hash === '#' + active?.id);
  if (link !== currentLink) {
    currentLink?.removeAttribute('aria-current');
    currentLink = link;
    link?.setAttribute('aria-current', 'location');
  }
  nextLink.hidden = !next || atEnd;
  if (next && nextLink.hash !== '#' + next.id) {
    nextLink.href = '#' + next.id;
    nextLink.title = next.querySelector('h2').textContent;
  }
}
window.addEventListener('scroll', updateShortcuts, { passive: true });
window.addEventListener('resize', measureHeader);
new ResizeObserver(measureHeader).observe(header);
document
  .querySelectorAll('details')
  .forEach((group) => group.addEventListener('toggle', updateShortcuts));
// Back/forward navigation can restore the page partway down.
window.addEventListener('pageshow', updateShortcuts);
measureHeader();

// Project a pair of Gaussian peaks onto an isometric wire grid.
const terrain = document.getElementById('terrain');

function project(x, y) {
  const peak = (cx, cy, spread) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / spread);
  const height = 188 * peak(-0.14, 0.11, 0.18) + 90 * peak(0.5, -0.42, 0.09);
  // SVG coordinates increase downward, so elevation subtracts from screen Y.
  return [300 + 142 * (x - y), 265 + 74 * (x + y) - height].map(Math.round).join(',');
}

// Swap the sampling axes on the second pass to draw the lighter cross-lines.
for (const cross of [false, true]) {
  for (let i = -20; i <= 20; i++) {
    const line = document.createElementNS(terrain.namespaceURI, 'polyline');
    const points = [];
    for (let j = -40; j <= 40; j++) {
      points.push(cross ? project(i / 20, j / 40) : project(j / 40, i / 20));
    }
    line.setAttribute('points', points.join(' '));
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'var(--accent)');
    if (cross) line.setAttribute('stroke-opacity', '0.5');
    terrain.append(line);
  }
}
