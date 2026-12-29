// Averages of n exponential values, on the standard scale z = (mean - 1) * sqrt(n),
// stacked as dots under the exact density of z.
(() => {
  const cv = document.getElementById('dots'), g = cv.getContext('2d');
  const range = document.getElementById('n'), out = document.getElementById('n-out');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Z0 = -3.4, Z1 = 4.6;
  let W, H, d, K, dots = [], n = 1, start = 0, raf = 0, timers = [];

  const density = (z, n) => {
    const x = 1 + z / Math.sqrt(n);
    if (x < 0 || (x === 0 && n > 1)) return 0;
    let l = n * Math.log(n) + (n > 1 ? (n - 1) * Math.log(x) : 0) - n * x - Math.log(n) / 2;
    for (let i = 2; i < n; i++) l -= Math.log(i);
    return Math.exp(l);
  };
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    d = W < 600 ? 5.5 : W < 1000 ? 7.5 : 9; K = Math.floor(W / d);
  };
  const bin = () => (Z1 - Z0) / K;
  const count = () => {                       // enough dots to fill the space for this n
    let peak = 0; for (let k = 0; k < K; k++) peak = Math.max(peak, density(Z0 + (k + .5) * bin(), n));
    return Math.round(.62 * H / d / (peak * bin()));
  };
  const place = () => {
    const N = count(), piles = new Array(K).fill(0), next = [];
    for (let i = 0; i < N; i++) {
      let s = 0; for (let j = 0; j < n; j++) s -= Math.log(1 - Math.random());
      const k = Math.floor(((s / n - 1) * Math.sqrt(n) - Z0) / bin());
      if (k >= 0 && k < K) next.push([(k + .5) * d + (W - K * d) / 2, H - (piles[k]++ + .5) * d]);
    }
    next.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const now = performance.now(), old = dots.map(p => at(p, now));
    dots = next.map(([x, y], i) => {
      const o = old.length ? old[Math.floor(i * old.length / next.length)] : [x, -20 - Math.random() * H * .5];
      return { a: o, b: [x, y], w: Math.random() * (old.length ? 180 : 700) };
    });
    start = now; cancelAnimationFrame(raf); frame(still ? now + 1e5 : now);
  };
  const at = (p, t) => {
    const u = Math.min(1, Math.max(0, (t - start - p.w) / 750)), e = 1 - (1 - u) ** 3;
    return [p.a[0] + (p.b[0] - p.a[0]) * e, p.a[1] + (p.b[1] - p.a[1]) * e];
  };
  const frame = t => {
    g.clearRect(0, 0, W, H); g.fillStyle = '#338ced'; g.beginPath();
    for (const p of dots) { const [x, y] = at(p, t); g.moveTo(x + d * .42, y); g.arc(x, y, d * .42, 0, 7); }
    g.fill();
    g.strokeStyle = '#f08a50'; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath();
    const scale = count.N * bin() * d;
    for (let x = 0; x <= W; x += 1) {
      const y = H - 1.5 - density(Z0 + (x - (W - K * d) / 2) / (K * d) * (Z1 - Z0), n) * scale;
      x ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
    if (t - start < 1500) raf = requestAnimationFrame(frame);
  };
  const show = v => {
    n = v; range.value = v; out.textContent = v === 1 ? '1 value' : v + ' values';
    count.N = count(); place();
  };
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  range.addEventListener('input', () => { stop(); show(+range.value); });
  document.getElementById('again').addEventListener('click', () => { stop(); dots = []; show(n); });
  let last = 0;
  addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; size(); dots = []; show(n); } });
  last = innerWidth; size();
  if (still) show(30);
  else { show(1); timers = [[2, 2600], [5, 4200], [12, 5800], [30, 7400]].map(([v, t]) => setTimeout(show, t, v)); }
})();
