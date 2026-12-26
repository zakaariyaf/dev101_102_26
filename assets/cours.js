// Génère automatiquement le bloc de code sous chaque exemple
// à partir du HTML réel de la démo : le code affiché est donc toujours exact.
(function () {
  function dedent(txt) {
    var lignes = txt.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
    var min = Infinity;
    lignes.forEach(function (l) {
      if (l.trim()) { min = Math.min(min, l.match(/^\s*/)[0].length); }
    });
    return lignes.map(function (l) { return l.slice(min === Infinity ? 0 : min); }).join('\n');
  }
  function echapper(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function colorer(s) {
    var e = echapper(s);
    e = e.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="c">$1</span>');
    e = e.replace(/(&lt;\/?)([a-zA-Z0-9-]+)([^&]*?)(\/?&gt;)/g, function (m, o, tag, attrs, f) {
      attrs = attrs.replace(/([a-zA-Z-:]+)(=)("[^"]*")/g, '<span class="a">$1</span>$2<span class="v">$3</span>');
      return '<span class="t">' + o + tag + '</span>' + attrs + '<span class="t">' + f + '</span>';
    });
    return e;
  }
  document.querySelectorAll('.exemple').forEach(function (ex) {
    var demo = ex.querySelector('.demo');
    if (!demo) return;
    var titre = ex.getAttribute('data-titre');
    if (titre) {
      var h = document.createElement('div');
      h.className = 'exemple-titre';
      h.textContent = '▶ Résultat : ' + titre;
      ex.insertBefore(h, demo);
    }
    var src = demo.innerHTML
      .replace(/ style=""/g, '')
      .replace(/=""/g, '');
    var pre = document.createElement('pre');
    var code = document.createElement('code');
    code.innerHTML = colorer(dedent(src));
    pre.appendChild(code);
    ex.appendChild(pre);
  });
  // Empêche les liens "#" des démos de remonter en haut de page
  document.querySelectorAll('.demo a[href="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });
})();
