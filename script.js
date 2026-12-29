// Keep the static footer current without rebuilding the site.
document.getElementById('year').textContent = new Date().getFullYear();

const shortcuts = document.querySelector('.jump');
const nextLink = document.getElementById('next-section');
const sections = [...document.querySelectorAll('main > section[id]')];

function updateShortcuts() {
  shortcuts.hidden = window.scrollY < 100;
  // Match the anchor offset in CSS and allow for subpixel scroll rounding.
  const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const next = sections.find((section) => section.getBoundingClientRect().top > top + 2);
  // Short sections near the footer may never reach the top of the viewport.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  nextLink.hidden = !next || atEnd;
  if (next && nextLink.hash !== '#' + next.id) {
    nextLink.href = '#' + next.id;
    nextLink.title = next.querySelector('h2').textContent;
  }
}
window.addEventListener('scroll', updateShortcuts, { passive: true });
window.addEventListener('resize', updateShortcuts);
// Back/forward navigation can restore the page partway down.
window.addEventListener('pageshow', updateShortcuts);
updateShortcuts();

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
