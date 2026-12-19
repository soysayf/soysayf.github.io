(function () {
  var box = document.getElementById('search'), out = document.getElementById('results'), data = null;
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function run() {
    var q = box.value.trim().toLowerCase();
    if (!q) { out.hidden = true; return; }
    var hits = data.filter(function (p) { return (p.title + ' ' + p.content).toLowerCase().indexOf(q) > -1; });
    out.innerHTML = hits.length ? hits.map(function (p) {
      return '<li><a href="' + p.url + '">' + esc(p.title) + '</a><p>' + esc(p.summary) + '</p></li>';
    }).join('') : '<li>No results</li>';
    out.hidden = false;
  }
  box.addEventListener('input', function () {
    if (data) return run();
    fetch(window.SEARCH_INDEX).then(function (r) { return r.json(); }).then(function (d) { data = d; run(); });
  });
})();
