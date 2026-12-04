(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Carrossel de depoimentos (cards já vêm renderizados no HTML) */
  var track = document.getElementById('track');
  var dots = document.getElementById('dots');
  if (track && dots) {
    var cards = track.children;
    var step = function () { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth; };
    var current = function () { return Math.round(track.scrollLeft / step()); };
    var maxIndex = function () { return Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step())); };
    var go = function (i) { var m = maxIndex(); if (i > m) i = 0; if (i < 0) i = m; track.scrollTo({ left: i * step() }); };
    var hold = 0, hover = false;
    var pause = function (ms) { hold = Date.now() + ms; };
    var buildDots = function () {
      var m = maxIndex(); if (dots.children.length === m + 1) return;
      dots.innerHTML = '';
      for (var i = 0; i <= m; i++) {
        (function (i) {
          var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ir para a posição ' + (i + 1));
          b.addEventListener('click', function () { go(i); pause(7000); }); dots.appendChild(b);
        })(i);
      }
    };
    var sync = function () { var c = current(); [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === c ? 'true' : 'false'); }); };
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    document.getElementById('next').addEventListener('click', function () { go(current() + 1); pause(7000); });
    document.getElementById('prev').addEventListener('click', function () { go(current() - 1); pause(7000); });
    buildDots(); sync();
    window.addEventListener('resize', function () { buildDots(); sync(); });
    track.addEventListener('mouseenter', function () { hover = true; });
    track.addEventListener('mouseleave', function () { hover = false; });
    track.addEventListener('touchstart', function () { pause(9000); }, { passive: true });
    track.addEventListener('focusin', function () { pause(9000); });
    if (!reduce) { setInterval(function () { if (hover || Date.now() < hold || document.hidden) return; go(current() + 1); }, 5000); }
  }

  /* Entrada dos elementos ao rolar */
  var groups = ['.sec-head', '.pain', '.closing', '.pillars li', '.shell-art', '.goals div', '.program', '.steps li',
    '.inc', '.center-cta', '.place .body', '.score', '.chips', '.carousel', '.rev-foot', '.about .role',
    '.about .bio', '.creds li', '.signature', '.qa', '.final .eyebrow', '.final h2', '.final .lead', '.final .cta-row',
    '.querencia', '.substack-bar', '.contact', '.trust li', '.ornament', '.method .spiral-deco'];
  var targets = [];
  groups.forEach(function (sel) {
    [].slice.call(document.querySelectorAll(sel)).forEach(function (el, i) {
      if (el.closest('.hero')) return;
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = Math.min(i, 6) * 80 + 'ms';
      targets.push(el);
    });
  });
  [].slice.call(document.querySelectorAll('[data-reveal-img]')).forEach(function (el) { targets.push(el); });
  var revealAll = function () { targets.forEach(function (el) { el.classList.add('in'); }); };
  if (reduce || !('IntersectionObserver' in window)) { revealAll(); }
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
    window.addEventListener('load', function () { setTimeout(revealAll, 1800); });
  }

  /* Cabeçalho e barra de progresso */
  var bar = document.querySelector('.topbar'), prog = document.getElementById('progress');
  var onScroll = function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.classList.toggle('scrolled', y > 24);
    if (prog) prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')';
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Balão do WhatsApp aparece uma vez */
  var wa = document.getElementById('wa-float');
  if (wa) setTimeout(function () { wa.classList.add('hint'); setTimeout(function () { wa.classList.remove('hint'); }, 5200); }, 4000);

  /* Conversão: clique no WhatsApp vira evento no GA4 (só se o GA4 estiver ativo) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me"]');
    if (a && window.gtag) {
      window.gtag('event', 'generate_lead', { method: 'whatsapp', link_text: (a.textContent || '').trim().slice(0, 40), page_path: location.pathname });
    }
  });
})();
