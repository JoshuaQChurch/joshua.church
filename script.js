document.getElementById('year').textContent = new Date().getFullYear();

const shortcuts = document.querySelector('.jump');
const nextLink = document.getElementById('next-section');
const sections = [...document.querySelectorAll('main > section[id]')];
function updateShortcuts() {
  shortcuts.hidden = window.scrollY < 100;
  const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const next = sections.find(section => section.getBoundingClientRect().top > top + 2);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  nextLink.hidden = !next || atEnd;
  if (next && nextLink.hash !== '#' + next.id) {
    nextLink.href = '#' + next.id;
    nextLink.title = next.querySelector('h2').textContent;
  }
}
window.addEventListener('scroll', updateShortcuts, {passive:true});
window.addEventListener('resize', updateShortcuts);
window.addEventListener('pageshow', updateShortcuts);
updateShortcuts();

// Project a pair of Gaussian peaks onto an isometric wire grid.
const terrain = document.getElementById('terrain');
function project(x, y) {
  const peak = (cx, cy, spread) =>
    Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / spread);
  const height = 188 * peak(-.14, .11, .18) + 90 * peak(.5, -.42, .09);
  return [300 + 142 * (x - y), 265 + 74 * (x + y) - height]
    .map(Math.round).join(',');
}
for (const cross of [false, true]) {
  for (let i = -20; i <= 20; i++) {
    const line = document.createElementNS(terrain.namespaceURI, 'polyline');
    const points = [];
    for (let j = -40; j <= 40; j++) {
      points.push(cross ? project(i/20, j/40) : project(j/40, i/20));
    }
    line.setAttribute('points', points.join(' '));
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'var(--accent)');
    if (cross) line.setAttribute('stroke-opacity', '0.5');
    terrain.append(line);
  }
}
