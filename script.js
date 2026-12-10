// Prince Raj Chaudhary — portfolio
// Mobile nav, scroll-reveal, typing effect, animated neural-network canvas.
(function () {
  'use strict';

  // --- Mobile navigation ---
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav && !toggle.dataset.navBound) {
    toggle.dataset.navBound = '1';
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- Scroll reveal (IntersectionObserver) ---
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // --- Typing effect for hero roles ---
  var typed = document.getElementById('typed-role');
  if (typed) {
    var roles = ['practical AI', 'websites that work', 'custom software', 'AI that delivers results', 'Nepal–South Korea innovation'];
    var roleIndex = 0, charIndex = 0, deleting = false;
    (function tick() {
      var word = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typed.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) { deleting = true; setTimeout(tick, 1800); return; }
        setTimeout(tick, 55);
      } else {
        charIndex--;
        typed.textContent = word.slice(0, charIndex);
        if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(tick, 350); return; }
        setTimeout(tick, 28);
      }
    })();
  }

  // --- Animated AI neural network canvas ---
  // Moving nodes + connecting lines, with subtle pulses travelling along links.
  var canvases = document.querySelectorAll('canvas.neural-canvas');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  canvases.forEach(function (canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var nodes = [];
    var W = 0, H = 0;
    var COUNT = 55;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width; H = rect.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) {
        for (var i = 0; i < COUNT; i++) {
          nodes.push({
            x: Math.random() * W, y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
            r: 1.4 + Math.random() * 2.2
          });
        }
      }
    }
    resize();
    window.addEventListener('resize', resize);

    if (reduced) {
      // Static network, no motion.
      nodes.forEach(function (n) {
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94, 234, 212, 0.7)'; ctx.fill();
      });
      return;
    }

    var pulses = [];
    for (var p = 0; p < 6; p++) pulses.push({ a: Math.floor(Math.random() * COUNT), b: Math.floor(Math.random() * COUNT), t: Math.random() });

    function frame() {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(function (n) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = 'rgba(94, 234, 212,' + (0.22 * (1 - dist / 130)) + ')';
            ctx.lineWidth = 1; ctx.stroke();
          }
        }
      }
      pulses.forEach(function (pu) {
        var a = nodes[pu.a % nodes.length], b = nodes[pu.b % nodes.length];
        pu.t += 0.008; if (pu.t > 1) { pu.t = 0; pu.a = Math.floor(Math.random() * nodes.length); pu.b = Math.floor(Math.random() * nodes.length); }
        var px = a.x + (b.x - a.x) * pu.t, py = a.y + (b.y - a.y) * pu.t;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.9)'; ctx.fill();
      });
      nodes.forEach(function (n) {
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94, 234, 212, 0.8)'; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94, 234, 212, 0.12)'; ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
})();
