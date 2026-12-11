(function () {
  var CATS = [
    ['social', 'Social posts'], ['poster', 'Posters'], ['banner', 'Banners'],
    ['standee', 'Standees'], ['print', 'Brochures & flyers'], ['tee', 'T-shirts']
  ];
  var CATNAME = { social: 'Social post', poster: 'Poster', banner: 'Banner', standee: 'Standee', print: 'Print', tee: 'T-shirt' };
  // [file, category, title, client, tool]
  var W = [
    ['ig-baby', 'social', 'Only 20% of my baby’s heart', 'ImpactGuru', 'Photoshop'],
    ['om-robotics', 'social', '4-in-1 Robotics Foundation', 'Omotec', 'Photoshop'],
    ['ig-alarm', 'social', 'Medical emergency calling?', 'ImpactGuru', 'Photoshop'],
    ['om-teachers', 'social', 'Happy Teachers’ Day', 'Omotec', 'Photoshop'],
    ['ig-kian', 'social', 'Kian can’t hear his own voice', 'ImpactGuru', 'Photoshop'],
    ['ig-time', 'social', 'If only time could wait', 'ImpactGuru', 'Photoshop'],
    ['ig-test', 'social', 'Testimonials', 'ImpactGuru', 'Photoshop'],
    ['ig-yes', 'social', 'Say yes to critical care', 'ImpactGuru', 'Photoshop'],
    ['po-robothon', 'poster', 'Robothon: your spot is waiting', 'Omotec', 'Photoshop'],
    ['po-zaisha', 'poster', 'Zaisha fights SMA', 'ImpactGuru', 'Photoshop'],
    ['po-shiv', 'poster', 'Help save Shivanshi', 'ImpactGuru', 'Photoshop'],
    ['po-donate', 'poster', 'Donate & help', 'ImpactGuru', 'Photoshop'],
    ['po-gene', 'poster', 'Born without a gene', 'ImpactGuru', 'Photoshop'],
    ['po-inara', 'poster', 'Can you help me get one?', 'ImpactGuru', 'Photoshop'],
    ['bn-durga', 'banner', 'This Durga Pujo, be a lifeline', 'ImpactGuru', 'Photoshop'],
    ['bn-watch', 'banner', 'Smart watch banner', 'Concept', 'Photoshop'],
    ['bn-mobile', 'banner', 'Mobile shop banner', 'Concept', 'Photoshop'],
    ['bn-laptop', 'banner', 'Laptop banner', 'Concept', 'Photoshop'],
    ['st-kiara', 'standee', 'Kiara’s fight for survival', 'ImpactGuru', 'Illustrator'],
    ['st-ganesh', 'standee', 'This Ganesh Chaturthi', 'ImpactGuru', 'Illustrator'],
    ['st-innovision', 'standee', 'InnoVision: tech for good', 'Omotec', 'Illustrator'],
    ['st-compete', 'standee', 'Competition season begins', 'Omotec', 'Illustrator'],
    ['st-science', 'standee', 'The science behind robots', 'Omotec', 'Illustrator'],
    ['br-kumbh1', 'print', 'Kumbhathon Nashik 2027', 'Omotec', 'Illustrator'],
    ['br-kumbh2', 'print', 'Kumbhathon: expected outcomes', 'Omotec', 'Illustrator'],
    ['br-robo1', 'print', 'Robotics education', 'Omotec', 'Illustrator'],
    ['br-robo2', 'print', 'Mechanical robotics courses', 'Omotec', 'Illustrator'],
    ['fl-robothon', 'print', 'Robothon: build, battle, race', 'Omotec', 'Flyer'],
    ['fl-4in1', 'print', '4-in-1 master classes', 'Omotec', 'Flyer'],
    ['ts-deathless-a', 'tee', 'Deathless', 'Personal', 'Apparel'],
    ['ts-deathless-b', 'tee', 'Deathless (mono)', 'Personal', 'Apparel'],
    ['ts-butterfly', 'tee', 'Butterfly', 'Personal', 'Apparel'],
    ['ts-rose', 'tee', 'Thorn', 'Personal', 'Apparel'],
    ['ts-pandemic', 'tee', 'Pandemic', 'Personal', 'Apparel']
  ];

  var catsEl = document.getElementById('cats');
  var filters = document.getElementById('filters');
  var cards = [];
  var shown = [];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  CATS.forEach(function (c) {
    var items = W.filter(function (w) { return w[1] === c[0]; });
    var sec = document.createElement('section');
    sec.className = 'cat';
    sec.id = 'cat-' + c[0];
    sec.setAttribute('aria-labelledby', 'h-' + c[0]);
    var head = document.createElement('header');
    head.className = 'cat-head';
    var h = document.createElement('h3');
    h.id = 'h-' + c[0];
    h.textContent = c[1];
    var n = document.createElement('span');
    n.className = 'cat-n';
    n.textContent = items.length + (items.length === 1 ? ' piece' : ' pieces');
    head.appendChild(h); head.appendChild(n);
    var grid = document.createElement('div');
    grid.className = 'grid';
    sec.appendChild(head); sec.appendChild(grid);
    catsEl.appendChild(sec);

    items.forEach(function (w) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'card';
      b.setAttribute('aria-label', 'Open ' + w[2]);
      b.innerHTML = '<div class="frame"><img loading="lazy" src="img/' + w[0] + '.jpg" alt="' + w[2].replace(/"/g, '') + ' (' + w[3] + ')"><i class="br"></i></div>' +
        '<div class="cap"><b>' + w[2].replace(/&/g, '&amp;') + '</b><span>' + w[3] + '</span></div>';
      b.addEventListener('click', function () { openLb(w); });
      grid.appendChild(b);
      cards.push({ el: b, w: w });
    });

    var a = document.createElement('a');
    a.href = '#cat-' + c[0];
    a.dataset.cat = c[0];
    a.innerHTML = c[1].replace(/&/g, '&amp;') + ' <small>' + items.length + '</small>';
    filters.appendChild(a);
  });

  // highlight the category being read
  if ('IntersectionObserver' in window) {
    var links = {};
    Array.prototype.forEach.call(filters.children, function (a) { links[a.dataset.cat] = a; });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        var l = links['' + e.target.id.replace('cat-', '')];
        if (l) {
          l.setAttribute('aria-current', 'true');
          if (filters.scrollTo && filters.scrollWidth > filters.clientWidth) filters.scrollTo({ left: l.offsetLeft - 16, behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('.cat'), function (s) { io2.observe(s); });
  }

  // lightbox
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbm = document.getElementById('lbm');
  var idx = 0, lastFocus = null;
  function show() {
    var w = shown[idx];
    lbi.style.animation = 'none';
    void lbi.offsetWidth;
    lbi.style.animation = '';
    lbi.src = 'img/' + w[0] + '.jpg';
    lbi.alt = w[2];
    lbm.innerHTML = '<b></b><br><span></span>';
    lbm.querySelector('b').textContent = w[2];
    lbm.querySelector('span').textContent = CATNAME[w[1]] + ' · ' + w[3] + ' · ' + w[4] + '  (' + (idx + 1) + '/' + shown.length + ')';
  }
  function openLb(w) {
    shown = W.filter(function (x) { return x[1] === w[1]; });
    idx = shown.indexOf(w);
    lastFocus = document.activeElement;
    show();
    lb.classList.add('open');
    document.getElementById('lbx').focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    if (lastFocus) lastFocus.focus();
  }
  function step(d) { idx = (idx + d + shown.length) % shown.length; show(); }
  document.getElementById('lbx').addEventListener('click', closeLb);
  document.getElementById('lbp').addEventListener('click', function () { step(-1); });
  document.getElementById('lbn').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  // scroll effects: progress bar, marquee skew, sticker parallax
  var pg = document.getElementById('pg');
  var mqs = Array.prototype.slice.call(document.querySelectorAll('.marquee'));
  var stickers = Array.prototype.slice.call(document.querySelectorAll('.sticker'));
  var lastY = window.scrollY, ticking = false, decay = null;
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    pg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (!reduce) {
      var v = Math.max(-8, Math.min(8, (y - lastY) * 0.35));
      mqs.forEach(function (m) { m.style.setProperty('--sk', v + 'deg'); });
      stickers.forEach(function (s) { s.style.setProperty('--py', (y * parseFloat(s.dataset.speed)) + 'px'); });
      clearTimeout(decay);
      decay = setTimeout(function () { mqs.forEach(function (m) { m.style.setProperty('--sk', '0deg'); }); }, 120);
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // stat count-up (numbers stay readable if this never fires)
  function countUp(el) {
    var raw = el.textContent, n = parseInt(raw, 10), suf = raw.replace(/[0-9]/g, '');
    var t0 = performance.now();
    (function f(t) {
      var p = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(n * e) + suf;
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        countUp(e.target);
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(document.querySelectorAll('.stat b'), function (s) { io.observe(s); });
  }

  // card tilt + trailing cursor (mouse only)
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    cards.forEach(function (c) {
      c.el.addEventListener('pointermove', function (e) {
        var r = c.el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.el.style.setProperty('--ry', ((x - 0.5) * 14) + 'deg');
        c.el.style.setProperty('--rx', ((0.5 - y) * 14) + 'deg');
        c.el.style.setProperty('--mx', (x * 100) + '%');
        c.el.style.setProperty('--my', (y * 100) + '%');
      });
      c.el.addEventListener('pointerleave', function () {
        c.el.style.setProperty('--rx', '0deg');
        c.el.style.setProperty('--ry', '0deg');
      });
    });
    var cur = document.getElementById('cur');
    var tx = -100, ty = -100, cx = -100, cy = -100;
    document.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest ? e.target.closest('.card,a,button') : null;
      var isCard = !!(t && t.classList.contains('card'));
      cur.classList.toggle('big', isCard);
      cur.classList.toggle('link', !!t && !isCard);
    });
    document.documentElement.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    (function loop() {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  // ghost headlines drift sideways with scroll
  var ghosts = Array.prototype.slice.call(document.querySelectorAll('.ghost'));
  function ghostMove() {
    var vh = window.innerHeight;
    ghosts.forEach(function (g) {
      var r = g.parentElement.getBoundingClientRect();
      g.style.setProperty('--gx', (-(vh - r.top) * 0.4) + 'px');
    });
  }
  if (!reduce) {
    window.addEventListener('scroll', function () { requestAnimationFrame(ghostMove); }, { passive: true });
    ghostMove();
  }

  // text scramble on the hero labels
  function scramble(el, delay) {
    var fin = el.textContent, chars = '!<>-_/[]{}=+*^?#ABCDEFGHJKMNPQRSTUVWXYZ';
    setTimeout(function () {
      var t0 = performance.now(), dur = 900;
      (function f(t) {
        var p = Math.min(1, (t - t0) / dur), out = '';
        for (var i = 0; i < fin.length; i++) {
          out += (fin[i] === ' ' || i < fin.length * p) ? fin[i] : chars[Math.floor(Math.random() * chars.length)];
        }
        el.textContent = out;
        if (p < 1) requestAnimationFrame(f); else el.textContent = fin;
      })(t0);
    }, delay);
  }
  if (!reduce) {
    scramble(document.querySelector('.hero .tag'), 950);
    scramble(document.querySelector('.hero p.sub'), 1400);
  }

  // confetti burst for the copy buttons
  function confetti(btn) {
    if (reduce || !btn.animate) return;
    var r = btn.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    var colors = ['#fcc81a', '#ff2bd6', '#00e5ff', '#f3f2ec', '#0b0b0c'];
    for (var i = 0; i < 22; i++) {
      var d = document.createElement('i');
      d.className = 'conf';
      d.style.background = colors[i % colors.length];
      d.style.left = ox + 'px';
      d.style.top = oy + 'px';
      document.body.appendChild(d);
      var a = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 110;
      var a1 = d.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1 },
        { transform: 'translate(' + Math.cos(a) * dist + 'px,' + (Math.sin(a) * dist - 40) + 'px) rotate(' + (Math.random() * 540) + 'deg) scale(.4)', opacity: 0 }
      ], { duration: 750 + Math.random() * 350, easing: 'cubic-bezier(.2,.8,.3,1)' });
      a1.onfinish = (function (el) { return function () { el.remove(); }; })(d);
    }
  }

  // swipe left/right in the lightbox
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  // mouse-only extras: hero spotlight, sparkle trail, magnetic buttons
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    var hero = document.querySelector('.hero'), spot = document.getElementById('spot'), lastSpk = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      spot.style.setProperty('--sx', (e.clientX - r.left) + 'px');
      spot.style.setProperty('--sy', (e.clientY - r.top) + 'px');
      var now = performance.now();
      if (now - lastSpk < 55) return;
      lastSpk = now;
      var s = document.createElement('i');
      s.className = 'spk';
      s.style.left = (e.clientX - r.left - 7) + 'px';
      s.style.top = (e.clientY - r.top - 7) + 'px';
      hero.appendChild(s);
      var an = s.animate([
        { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'scale(0) rotate(180deg) translateY(24px)', opacity: 0 }
      ], { duration: 700, easing: 'ease-out' });
      an.onfinish = function () { s.remove(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('.links .pill, .filters a, .copy, .logo, .mail'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.3, dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  // HUD clock (Mumbai time)
  var clk = document.getElementById('clk');
  function tick() {
    try {
      clk.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false }) + ' IST';
    } catch (e) { clk.textContent = 'IST'; }
  }
  tick();
  setInterval(tick, 1000);

  // particle network behind the hero
  (function () {
    var cv = document.getElementById('net');
    if (!cv || reduce || !cv.getContext) return;
    var ctx = cv.getContext('2d'), hero = cv.parentElement, W = 0, H = 0, pts = [], m = { x: -999, y: -999 }, live = true;
    function size() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, W * H / 15000));
      while (pts.length < n) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 });
      pts.length = n;
    }
    size();
    window.addEventListener('resize', size);
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { m.x = m.y = -999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { live = es[0].isIntersecting; }).observe(hero);
    }
    (function frame() {
      requestAnimationFrame(frame);
      if (!live) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = 'rgba(0,229,255,.8)';
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 16900) {
            ctx.strokeStyle = 'rgba(0,229,255,' + (0.35 * (1 - d / 16900)) + ')';
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        var mx = p.x - m.x, my = p.y - m.y, md = mx * mx + my * my;
        if (md < 28900) {
          ctx.strokeStyle = 'rgba(255,43,214,' + (0.6 * (1 - md / 28900)) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        }
      }
    })();
  })();

  // copy buttons
  Array.prototype.forEach.call(document.querySelectorAll('.copy'), function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.dataset.copy);
      var text = el.textContent;
      function done() { confetti(btn); var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = o; }, 1400); }
      function fallback() {
        try {
          var r = document.createRange(); r.selectNodeContents(el);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        } catch (e) {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else fallback();
    });
  });
})();
