// Szálló parázs a háttérkép előtt, az oldal elemei mögött
(() => {
  const nyugi = matchMedia('(prefers-reduced-motion: reduce)');
  const v = document.createElement('canvas'), c = v.getContext('2d');
  v.id = 'parazs'; v.setAttribute('aria-hidden', 'true');
  document.body.prepend(v);

  // Előre megrajzolt izzó pontok: világos narancs, narancs, vörös
  const pont = ['255,150,40', '255,108,24', '255,62,14'].map(sz => {
    const k = document.createElement('canvas'); k.width = k.height = 64;
    const x = k.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,226,170,1)'); g.addColorStop(.12, `rgba(${sz},1)`);
    g.addColorStop(.26, `rgba(${sz},.3)`); g.addColorStop(1, `rgba(${sz},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return k;
  });
  const vel = (a, b) => a + Math.random() * (b - a);
  // Kikapcsolt rendszeranimációknál lassabb, villódzás nélküli változat fut
  let sz = 0, m = 0, lista = [], elozo = 0, kor = 0;

  const uj = (p, barhol) => {
    const kozel = Math.random() ** 3;            // a legtöbb távoli és apró, néhány közeli
    p.r = 1.3 + kozel * 2.2; p.vy = 26 + kozel * 70 + vel(0, 22); p.vx = vel(4, 20) + kozel * 14;
    p.x = vel(-.15, 1) * sz; p.y = barhol ? vel(0, m) : m + vel(5, 60);
    p.f = vel(0, 6.28); p.s = vel(.5, 1.5); p.l = vel(8, 26); p.kep = pont[Math.random() * 3 | 0];
    p.ut = vel(.45, 1.1) * m; p.fel = 0; p.pisla = vel(3, 9);
    if (barhol) p.fel = vel(0, .8) * p.ut;
    return p;
  };
  const meret = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5), regi = m;
    sz = innerWidth; m = innerHeight; v.width = sz * d; v.height = m * d; c.setTransform(d, 0, 0, d, 0, 0);
    const db = Math.round(Math.min(110, Math.max(32, sz * m / 15000)));
    while (lista.length < db) lista.push(uj({}, true));
    lista.length = db;
    if (regi && m > regi * 1.3) lista.forEach(p => uj(p, true));
  };
  const rajz = most => {
    kor = requestAnimationFrame(rajz);
    const las = nyugi.matches ? .45 : 1, dt = Math.min(.05, (most - elozo) / 1000) * las, t = most / 1000 * las; elozo = most;
    c.clearRect(0, 0, sz, m); c.globalCompositeOperation = 'lighter';
    for (const p of lista) {
      const vx = p.vx + Math.cos(t * p.s + p.f) * p.l, vy = -p.vy;
      p.x += vx * dt; p.y += vy * dt; p.fel += p.vy * dt;
      const e = p.fel / p.ut;
      if (e >= 1 || p.y < -20 || p.x > sz + 30) { uj(p); continue; }
      c.globalAlpha = Math.min(1, e * 8) * (1 - e) ** .7 * (nyugi.matches ? .85 : .78 + .22 * Math.sin(t * p.pisla + p.f));
      const a = p.r * 7, h = a * (1 + p.vy / 130);  // a gyorsabbak kissé megnyúlnak
      c.save(); c.translate(p.x, p.y); c.rotate(Math.atan2(vy, vx)); c.drawImage(p.kep, -h / 2, -a / 2, h, a); c.restore();
    }
    c.globalAlpha = 1;
  };
  const indit = () => {
    cancelAnimationFrame(kor); c.clearRect(0, 0, sz, m);
    if (!document.hidden) { elozo = performance.now(); kor = requestAnimationFrame(rajz); }
  };
  meret(); indit();
  addEventListener('resize', meret);
  document.addEventListener('visibilitychange', indit);
})();
