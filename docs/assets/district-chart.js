(() => {
  const D = window.DISTRICTS, svg = document.getElementById('district-svg');
  const pick = document.getElementById('district'), reading = document.getElementById('reading');
  const NS = 'http://www.w3.org/2000/svg', LO = .31, HI = 2.35;
  const kind = r => r[4] < 1 ? 'low' : r[3] > 1 ? 'high' : 'mid';
  const words = { low: 'lower use than expected', high: 'higher use than expected', mid: 'no clear difference from the national pattern' };
  D.map((r, i) => [r[0], i]).sort((a, b) => a[0].localeCompare(b[0])).forEach(([t, i]) => pick.add(new Option(t, i)));
  let cur = 0, W, H = 340, L = 38, step;
  const y = v => 14 + (H - 28) * (Math.log(HI) - Math.log(v)) / (Math.log(HI) - Math.log(LO));
  const x = i => L + (i + .5) * step;
  const el = (t, a, p = svg) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const draw = () => {
    W = svg.clientWidth; step = (W - L - 4) / D.length;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren();
    for (const v of [.5, .75, 1, 1.5, 2]) {
      el('line', { x1: L, x2: W, y1: y(v), y2: y(v), class: v === 1 ? 'one' : 'grid' });
      el('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end' }).textContent = v;
    }
    D.forEach((r, i) => {
      const q = el('g', { class: kind(r), 'data-i': i });
      el('line', { x1: x(i), x2: x(i), y1: y(r[3]), y2: y(r[4]) }, q);
      el('circle', { cx: x(i), cy: y(r[2]), r: Math.min(5, Math.max(2.4, step * .36)) }, q);
    });
    show(cur);
  };
  const show = i => {
    cur = i; pick.value = i; const r = D[i], f = v => v.toFixed(2);
    svg.querySelectorAll('g').forEach(q => q.classList.toggle('on', +q.dataset.i === i));
    svg.querySelector('.name')?.remove();
    const t = el('text', { x: x(i), y: i < 8 ? y(r[3]) + 18 : y(r[4]) - 8, class: 'name', 'text-anchor': i < 8 ? 'start' : i > 55 ? 'end' : 'middle' }); t.textContent = r[0];
    reading.innerHTML = `<b>${f(r[2])}</b> (${f(r[3])} to ${f(r[4])}), ${words[kind(r)]}. ${r[1]} division.`;
  };
  const near = e => show(Math.max(0, Math.min(D.length - 1, Math.floor((e.clientX - svg.getBoundingClientRect().left - L) / step))));
  svg.addEventListener('pointermove', near); svg.addEventListener('pointerdown', near);
  pick.addEventListener('change', () => show(+pick.value));
  addEventListener('resize', draw); draw();
})();
