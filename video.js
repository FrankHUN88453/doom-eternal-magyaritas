// A két előzetes váltakozva megy a Hamarosan gomb mögött, hang nélkül. Ha egyik sem játszható le, a háttérkép marad.
(function () {
  var v = [].slice.call(document.querySelectorAll('.hos video')), most = 0, hibas = 0;
  function indit() { v[most].muted = true; var p = v[most].play(); if (p) p.catch(function () {}); }
  function kovetkezo() { most = 1 - most; v[most].currentTime = 0; indit(); }
  // Az autoplay már a script betöltése előtt elindíthatja a videót, ezért a láthatóság nem csak a 'playing' eseményen múlik.
  function mutat(i) { if (i !== most || v[i].paused || v[i].readyState < 3) return; hibas = 0; v[i].classList.add('megy'); v[1 - i].classList.remove('megy'); }
  v.forEach(function (x, i) {
    x.addEventListener('playing', function () { mutat(i); });
    // A másik videó csak a vége felé kezd töltődni.
    x.addEventListener('timeupdate', function () { if (!x.classList.contains('megy')) mutat(i); if (x.duration - x.currentTime < 25 && v[1 - i].preload !== 'auto') v[1 - i].preload = 'auto'; });
    x.addEventListener('ended', kovetkezo);
    x.addEventListener('error', function () { x.classList.remove('megy'); if (i === most && ++hibas < 2) kovetkezo(); });
  });
  indit(); mutat(most);
  // Ha a böngésző nem engedte magától elindulni (vagy a háttérben megállította), kattintásra vagy visszatéréskor újra próbálja.
  function ujra() { if (!document.hidden && v[most].paused) indit(); }
  ['pointerdown', 'keydown'].forEach(function (n) { document.addEventListener(n, ujra); });
  document.addEventListener('visibilitychange', ujra);
})();
