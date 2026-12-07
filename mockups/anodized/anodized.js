// Direction 4 extras: theme switch (drawing sheet / blueprint), scroll-driven toolpath, photo parallax.
// Without JS the page shows the finished drawing and toolpath, and follows the device's light/dark setting.
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dark = window.matchMedia('(prefers-color-scheme: dark)');

  // ---- Theme switch ----
  const btn = document.querySelector('[data-theme-toggle]');
  const current = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
  const sync = () => {
    if (!btn) return;
    const isDark = current() === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', 'Blueprint mode');
  };
  if (btn) {
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('ae-theme', next); } catch (e) { /* storage unavailable */ }
      sync();
    });
  }
  if (dark.addEventListener) dark.addEventListener('change', sync);
  sync();

  // ---- Toolpaths: the cut advances as its section scrolls through the viewport ----
  const toolpaths = [...document.querySelectorAll('[data-toolpath]')].map((fig) => {
    const paths = [...fig.querySelectorAll('.tp')];
    const lens = paths.map((p) => p.getTotalLength());
    paths.forEach((p, i) => { p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = reduce ? 0 : lens[i]; });
    return {
      paths, lens,
      total: lens.reduce((a, b) => a + b, 0),
      tool: fig.querySelector('.tool'),
      phase: fig.querySelector('[data-phase]'),
      scope: fig.closest('[data-toolpath-scope]') || fig,
      last: -1,
    };
  });
  const phases = ['Contour pass', 'Pocket pass', 'Complete'];

  const drawToolpath = (t, p) => {
    if (Math.abs(p - t.last) < 0.001) return;
    t.last = p;
    let d = p * t.total;
    let phase = 0;
    let point = null;
    t.paths.forEach((path, i) => {
      const len = t.lens[i];
      if (d >= len) {
        path.style.strokeDashoffset = 0;
        d -= len;
        if (i === t.paths.length - 1) { point = path.getPointAtLength(len); phase = 2; }
      } else if (d > 0 || i === 0) {
        path.style.strokeDashoffset = len - d;
        if (!point) { point = path.getPointAtLength(Math.max(d, 0)); phase = i; }
        d = 0;
      } else {
        path.style.strokeDashoffset = len;
      }
    });
    if (t.tool && point) t.tool.setAttribute('transform', `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);
    if (t.phase) t.phase.textContent = phases[phase];
  };

  // ---- Parallax on photos marked data-parallax="factor" ----
  const parallax = [...document.querySelectorAll('[data-parallax]')].map((el) => ({ el, k: parseFloat(el.dataset.parallax) || 0 }));

  const update = () => {
    const vh = window.innerHeight;
    toolpaths.forEach((t) => {
      const r = t.scope.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / Math.max(r.height * 0.75, 1)));
      drawToolpath(t, p);
    });
    parallax.forEach(({ el, k }) => {
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - vh / 2) * k;
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  };

  if (reduce) {
    toolpaths.forEach((t) => drawToolpath(t, 1));
    return;
  }
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
})();
