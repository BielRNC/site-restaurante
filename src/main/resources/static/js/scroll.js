(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Pontos de navegação: marca a seção atual
  var pontos = $$('.pontos a');
  var ioPontos = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        pontos.forEach(function (a) { a.classList.toggle('ativo', a.dataset.s === e.target.id); });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  pontos.forEach(function (a) {
    var el = document.getElementById(a.dataset.s);
    if (el) ioPontos.observe(el);
  });

  // Entrada dos cards em sequência
  $$('.cards .card').forEach(function (c, i) { c.style.setProperty('--i', i); });

  // Quem pediu menos movimento fica só com o que está acima
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var topoEl = $('.topo');
  var hero = $('.hero'), conteudo = $('.hero-conteudo'), dica = $('.rolar');
  var trilhoFaixa = $('.trilho');
  var animFaixa = (trilhoFaixa && trilhoFaixa.getAnimations) ? trilhoFaixa.getAnimations()[0] : null;

  // Rolagem horizontal fixa
  var sec = $('.posters.pin'), box = sec && $('.pin-box', sec);
  var trilho = sec && $('.posters-grade', sec), barra = sec && $('.pin-barra span', sec);
  var desk = matchMedia('(min-width: 900px)');
  var max = 0, topoPin = 0;

  function medir() {
    if (!sec) return;
    if (!desk.matches) {
      sec.style.height = '';
      trilho.style.transform = '';
      max = 0;
      return;
    }
    sec.style.height = '';
    var cs = getComputedStyle(box);
    var visivel = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    max = Math.max(0, trilho.offsetWidth - visivel);
    topoPin = parseFloat(cs.top) || 0;
    sec.style.height = (box.offsetHeight + max) + 'px';
  }
  if (sec) {
    $$('img', sec).forEach(function (i) { i.addEventListener('load', medir); });
    addEventListener('load', medir);
    addEventListener('resize', medir);
    if (desk.addEventListener) desk.addEventListener('change', medir);
    medir();
  }

  var ultimoY = scrollY, velocidade = 1;

  function quadro() {
    var y = scrollY, dy = y - ultimoY;
    ultimoY = y;

    // Faixa dourada acelera quando você rola rápido
    var alvo = 1 + Math.min(Math.abs(dy), 50) / 7;
    velocidade += (alvo - velocidade) * 0.12;
    if (animFaixa) animFaixa.playbackRate = velocidade;

    // Topo some ao descer e volta ao subir
    if (topoEl) {
      if (y > 240 && dy > 4) topoEl.classList.add('escondido');
      else if (dy < -4 || y < 240) topoEl.classList.remove('escondido');
    }

    // Hero: texto sobe devagar e esmaece
    if (hero && y < hero.offsetHeight) {
      var t = y / hero.offsetHeight;
      conteudo.style.transform = 'translateY(' + (y * 0.22) + 'px)';
      conteudo.style.opacity = Math.max(0, 1 - t * 1.1);
      if (dica) dica.style.opacity = Math.max(0, 1 - t * 3);
    }

    // Destaques: desliza de lado conforme rola
    if (sec && max > 0) {
      var r = sec.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (topoPin - r.top) / max));
      trilho.style.transform = 'translate3d(' + (-p * max) + 'px,0,0)';
      if (barra) barra.style.width = (p * 100) + '%';
    }

    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();