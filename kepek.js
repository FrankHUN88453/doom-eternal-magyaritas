// A példaképek kattintásra nagyban nyílnak meg az oldalon belül. Kattintás vagy Esc zárja be.
(function () {
  var d = document.getElementById('nagykep'), kep = d.querySelector('img');
  if (!d.showModal) return;
  [].forEach.call(document.querySelectorAll('.nagyit'), function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); kep.src = a.href; kep.alt = a.querySelector('img').alt; d.showModal();
    });
  });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
})();
