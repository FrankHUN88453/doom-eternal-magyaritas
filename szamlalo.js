// Eddigi letöltések: a GitHub saját számlálója, minden kiadás telepítője összeadva. A lecserélt fájl számlálója nullázódik, a korábbi letöltések ezért a KORABBI értékben vannak. Ha nem érhető el, a sor rejtve marad.
(function () {
  var hely = document.getElementById('letoltesek'), KULCS = 'letoltesek', FRISS = 10 * 60 * 1000, KORABBI = 4, mentett = null;
  function mutat(n) { hely.querySelector('strong').textContent = n.toLocaleString('hu-HU'); hely.hidden = false; }
  try { mentett = JSON.parse(localStorage.getItem(KULCS)); } catch (e) {}
  if (mentett && typeof mentett.n === 'number') { mutat(mentett.n); if (Date.now() - mentett.ido < FRISS) return; }
  fetch('https://api.github.com/repos/FrankHUN88453/doom-eternal-magyaritas/releases?per_page=100')
    .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
    .then(function (l) {
      var n = KORABBI; l.forEach(function (k) { k.assets.forEach(function (a) { if (/\.exe$/i.test(a.name)) n += a.download_count; }); });
      mutat(n); try { localStorage.setItem(KULCS, JSON.stringify({ n: n, ido: Date.now() })); } catch (e) {}
    }).catch(function () {});
})();
