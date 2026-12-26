// A játék főmenüjének zenéje. 213,966 másodpercnél újraindul, a lecsengés rászól az elejére, ezért két lejátszó váltja egymást.
// A böngészők csak kattintás vagy gombnyomás után engednek hangot: ha magától nem indulhat, az első kattintás indítja.
(function () {
  var FORDULO = 213.966, HANGERO = 0.35, KULCS = 'zene', esemenyek = ['pointerdown', 'click', 'touchend', 'keydown'];
  var gomb = document.getElementById('zenegomb'), most = 0, szol = false, kesziti = false, szunet = [];
  var l = [0, 1].map(function () { var a = new Audio('zene/fomenu.mp3'); a.preload = 'none'; a.volume = HANGERO; return a; });
  var nemitva = false; try { nemitva = localStorage.getItem(KULCS) === 'ki'; } catch (e) {}
  function felirat() { gomb.querySelector('span').textContent = szol ? 'Zene: be' : 'Zene: ki'; gomb.classList.toggle('nema', !szol); }
  function megall() { szunet = l.filter(function (a) { return !a.paused; }); szunet.forEach(function (a) { a.pause(); }); }
  function indul() {
    if (szol || kesziti) return; kesziti = true;
    var lista = szunet.length ? szunet : [l[most]];
    Promise.all(lista.map(function (a) { return a.play(); })).then(function () {
      kesziti = false; if (nemitva || document.hidden) { megall(); return; }
      szol = true; szunet = []; felirat(); figyel(false);
    }, function () { kesziti = false; });
  }
  function elso(e) { if (!nemitva && !gomb.contains(e.target)) indul(); }
  function figyel(be) { esemenyek.forEach(function (n) { document[be ? 'addEventListener' : 'removeEventListener'](n, elso); }); }
  gomb.addEventListener('click', function () {
    nemitva = szol; try { localStorage.setItem(KULCS, nemitva ? 'ki' : 'be'); } catch (e) {}
    if (nemitva) { szol = false; megall(); figyel(false); felirat(); } else indul();
  });
  function valt() { most = 1 - most; l[most].currentTime = 0; l[most].play().catch(function () {}); }
  setInterval(function () { if (szol && l[most].currentTime >= FORDULO) valt(); }, 20);
  l.forEach(function (a, i) { a.addEventListener('ended', function () { if (szol && i === most) valt(); }); });
  // Háttérbe tett lapon nem szól.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (szol) { szol = false; megall(); felirat(); } } else if (!nemitva) { figyel(true); indul(); }
  });
  felirat(); if (!nemitva) { figyel(true); indul(); }
})();
