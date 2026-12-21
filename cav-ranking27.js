/* GP3 CAV · Ranking 2027 en la sección Ranking.
   Aditivo: el ranking 2026 (rkTabs / rkBody, CATS, FECHAS) no se toca; solo se oculta o se muestra.
   Agrega las pestañas de temporada 2027 | 2026 (abre en 2027) y la tabla 2027 por categoría. */
(function () {
  'use strict';
  // Las 10 categorías del CAV 2027, en el orden que confirmó Antonio (21-12-2026).
  var CATS27 = [
    'SBK PRO', 'SBK EXPERTO', 'SBK PROMOCIONAL', 'SBK SENIOR', 'SBK AMATEUR',
    '600 SSP', 'SPORTBIKE',
    'GP3 EXPERTO', 'GP3 PROMOCIONAL', 'GP3 AMATEUR'
  ];
  // Calendario 2027 provisorio (mismo que la sección Calendario).
  var FECHAS27 = [
    { n: 1, lugar: 'Buenos Aires', mes: 'Mar' },
    { n: 2, lugar: 'Villicum', mes: 'May' },
    { n: 3, lugar: 'Termas', mes: 'Jun' },
    { n: 4, lugar: 'Buenos Aires', mes: 'Ago' },
    { n: 5, lugar: 'Termas', mes: 'Sep' },
    { n: 6, lugar: 'Villicum', mes: 'Oct' },
    { n: 7, lugar: 'Villicum', mes: 'Nov' },
    { n: 8, lugar: 'Buenos Aires', mes: 'Dic' }
  ];
  // Resultados 2027 por categoría: {pos, num, name, pts, pf:"p1,p2,…"} (igual que el ranking 2026).
  // Vacío hasta la primera fecha.
  var RANK27 = {};

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function init() {
    var sec = document.getElementById('ranking');
    var tabs26 = document.getElementById('rkTabs');
    var body26 = document.getElementById('rkBody');
    if (!sec || !tabs26 || !body26 || document.getElementById('rkSeason')) return false;
    if (!tabs26.children.length) return false; // espera a que el ranking 2026 esté armado
    var head = sec.querySelector('.sechead');
    if (!head) return false;
    var k = head.querySelector('.k'), h = head.querySelector('h2'), p = head.querySelector('p');
    if (!k || !h || !p) return false;
    var k26 = k.innerHTML, h26 = h.innerHTML, p26 = p.innerHTML;

    var st = document.createElement('style');
    st.textContent =
      '#rkSeason{margin-bottom:14px}' +
      '#rkSeason .tab{font-size:15px;padding-left:22px;padding-right:22px}' +
      '.rk27vacio{text-align:center;color:var(--muted);font-size:14px;line-height:1.5;margin:0 auto 14px;max-width:620px}' +
      '#rkBody27 .rkscroll{overflow-x:auto;border-radius:14px}' +
      '#rkSeason .tab,#rkTabs27 .tab,#calTabs .tab{min-height:40px}' +
      '[hidden]{display:none!important}';
    document.head.appendChild(st);

    var season = document.createElement('div');
    season.className = 'tabs';
    season.id = 'rkSeason';
    season.setAttribute('role', 'group');
    season.setAttribute('aria-label', 'Temporada');
    season.innerHTML =
      '<button type="button" class="tab active" aria-pressed="true" data-s="2027">Temporada 2027</button>' +
      '<button type="button" class="tab" aria-pressed="false" data-s="2026">Temporada 2026</button>';
    head.insertAdjacentElement('afterend', season);

    var tabs27 = document.createElement('div');
    tabs27.className = 'tabs';
    tabs27.id = 'rkTabs27';
    var body27 = document.createElement('div');
    body27.className = 'rk pf';
    body27.id = 'rkBody27';
    tabs26.insertAdjacentElement('beforebegin', tabs27);
    tabs27.insertAdjacentElement('afterend', body27);

    function render27(cat) {
      var arr = RANK27[cat] || [];
      var hf = FECHAS27.map(function (f) {
        return '<th class="f">F' + f.n + '<small>' + esc(f.lugar) + ' · ' + f.mes + '</small></th>';
      }).join('');
      var rows, vacio = '';
      if (!arr.length) {
        vacio = '<p class="rk27vacio">Todavía no hay resultados. La temporada 2027 comienza en Buenos Aires, ' +
          'del 19 al 21 de marzo (calendario provisorio).</p>';
        rows = '<tr>' + new Array(FECHAS27.length + 4).join('<td class="f z"><span class="zv">–</span></td>') +
          '<td class="f z"><span class="zv">–</span></td></tr>';
      } else {
        rows = arr.map(function (r) {
          var v = r.pf ? String(r.pf).split(',') : [];
          var cf = FECHAS27.map(function (f, i) {
            var x = v[i];
            if (x === undefined || x === 'n' || x === '') x = '-';
            var z = (x === '-' || x === '0');
            return '<td class="f' + (z ? ' z' : '') + '">' + (z ? '<span class="zv">' + (x === '-' ? '–' : x) + '</span>' : esc(x)) + '</td>';
          }).join('');
          return '<tr><td class="p">' + esc(r.pos) + '</td><td class="n">#' + esc(r.num) + '</td><td>' + esc(r.name) + '</td>' + cf +
            '<td class="pt">' + esc(r.pts) + '</td></tr>';
        }).join('');
      }
      body27.innerHTML = vacio + '<div class="rkscroll"><table class="rktable pf"><thead><tr><th>Pos</th><th>N°</th><th>Piloto</th>' + hf +
        '<th style="text-align:right">Total</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p class="rknote">Fuente: resultados oficiales de la CAMOD.</p>';
    }

    CATS27.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab' + (i === 0 ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function () {
        var all = tabs27.querySelectorAll('.tab');
        for (var j = 0; j < all.length; j++) all[j].classList.remove('active');
        b.classList.add('active');
        render27(c);
      });
      tabs27.appendChild(b);
    });
    render27(CATS27[0]);

    function elegir(s) {
      var all = season.querySelectorAll('.tab');
      for (var i = 0; i < all.length; i++) {
        var on = all[i].getAttribute('data-s') === s;
        all[i].classList.toggle('active', on);
        all[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      var es27 = s === '2027';
      tabs27.hidden = !es27; body27.hidden = !es27;
      tabs26.hidden = es27; body26.hidden = es27;
      if (es27) {
        k.textContent = 'Temporada 2027 · 8 fechas';
        h.textContent = 'Ranking 2027';
        p.textContent = 'Posiciones por categoría del Campeonato Argentino de Velocidad 2027.';
      } else {
        k.innerHTML = k26; h.innerHTML = h26; p.innerHTML = p26;
      }
    }
    season.addEventListener('click', function (e) {
      var b = e.target.closest('.tab');
      if (b && season.contains(b)) elegir(b.getAttribute('data-s'));
    });
    elegir('2027');
    return true;
  }

  function start() {
    if (init()) return;
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (init() || tries > 20) clearInterval(t);
    }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
