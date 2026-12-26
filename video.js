// A két előzetes váltakozva megy a Hamarosan gomb mögött, hang nélkül. Ha egyik sem játszható le, a háttérkép marad.
(function () {
  var v = [].slice.call(document.querySelectorAll('.hos video')), most = 0, hibas = 0;
  function indit() { v[most].muted = true; var p = v[most].play(); if (p) p.catch(function () {}); }
  function kovetkezo() { most = 1 - most; v[most].currentTime = 0; indit(); }
  v.forEach(function (x, i) {
    x.addEventListener('playing', function () { if (i !== most) return; hibas = 0; x.classList.add('megy'); v[1 - i].classList.remove('megy'); });
    // A másik videó csak a vége felé kezd töltődni.
    x.addEventListener('timeupdate', function () { if (x.duration - x.currentTime < 25 && v[1 - i].preload !== 'auto') v[1 - i].preload = 'auto'; });
    x.addEventListener('ended', kovetkezo);
    x.addEventListener('error', function () { x.classList.remove('megy'); if (i === most && ++hibas < 2) kovetkezo(); });
  });
  indit();
})();
