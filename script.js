/* ═══════════════════════════════════════════════════════════
   BazarBD — Premium Animation Suite
   Vanilla JS · No dependencies
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. SCROLL PROGRESS BAR
  ────────────────────────────────────────── */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position:fixed; top:0; left:0; height:3px; width:0%;
    background:linear-gradient(90deg,#1a56db,#f97316,#ef4444);
    z-index:9999; transition:width 0.1s linear;
    box-shadow:0 0 10px rgba(249,115,22,0.6);
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });


  /* ──────────────────────────────────────────
     2. CUSTOM CURSOR GLOW
  ────────────────────────────────────────── */
  const cursor = document.createElement('div');
  const cursorDot = document.createElement('div');

  cursor.style.cssText = `
    position:fixed; width:40px; height:40px; border-radius:50%;
    border:2px solid rgba(26,86,219,0.5); pointer-events:none;
    transform:translate(-50%,-50%); transition:transform 0.12s ease,
    width 0.2s ease, height 0.2s ease, background 0.2s ease,
    border-color 0.2s ease; z-index:9998; mix-blend-mode:multiply;
  `;
  cursorDot.style.cssText = `
    position:fixed; width:8px; height:8px; border-radius:50%;
    background:#f97316; pointer-events:none; transform:translate(-50%,-50%);
    transition:transform 0.06s ease; z-index:9999;
  `;

  document.body.append(cursor, cursorDot);

  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  (function animateCursor() {
    curX += (mouseX - curX) * 0.14;
    curY += (mouseY - curY) * 0.14;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll('a, button, .product-card, .cat-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '60px';
      cursor.style.height = '60px';
      cursor.style.background = 'rgba(26,86,219,0.08)';
      cursor.style.borderColor = 'rgba(26,86,219,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.background = 'transparent';
      cursor.style.borderColor = 'rgba(26,86,219,0.5)';
    });
  });


  /* ──────────────────────────────────────────
     3. FLOATING PARTICLES IN HERO
  ────────────────────────────────────────── */
  const hero = document.querySelector('.hero');
  if (hero) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('span');
      const size = Math.random() * 10 + 4;
      const colors = ['rgba(26,86,219,0.15)','rgba(249,115,22,0.15)','rgba(239,68,68,0.12)','rgba(26,86,219,0.08)'];
      p.style.cssText = `
        position:absolute; width:${size}px; height:${size}px; border-radius:50%;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        left:${Math.random()*100}%; top:${Math.random()*100}%;
        animation:floatParticle ${4+Math.random()*6}s ease-in-out infinite alternate;
        animation-delay:${Math.random()*4}s; pointer-events:none;
      `;
      hero.style.position = 'relative';
      hero.style.overflow = 'hidden';
      hero.appendChild(p);
    }

    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      @keyframes floatParticle {
        0%   { transform: translate(0, 0) scale(1); opacity:0.4; }
        100% { transform: translate(${Math.random()>0.5?'':'-'}${20+Math.random()*30}px, ${Math.random()>0.5?'':'-'}${20+Math.random()*30}px) scale(1.5); opacity:0.9; }
      }
    `;
    document.head.appendChild(styleSheet);
  }


  /* ──────────────────────────────────────────
     4. SCROLL REVEAL (Intersection Observer)
  ────────────────────────────────────────── */
  const revealStyles = document.createElement('style');
  revealStyles.textContent = `
    .reveal { opacity:0; transform:translateY(40px); transition:opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .reveal.revealed { opacity:1; transform:translateY(0); }
    .reveal-left { opacity:0; transform:translateX(-50px); transition:opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .reveal-left.revealed { opacity:1; transform:translateX(0); }
    .reveal-right { opacity:0; transform:translateX(50px); transition:opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .reveal-right.revealed { opacity:1; transform:translateX(0); }
    .reveal-scale { opacity:0; transform:scale(0.88); transition:opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1); }
    .reveal-scale.revealed { opacity:1; transform:scale(1); }
  `;
  document.head.appendChild(revealStyles);

  document.querySelectorAll('.section-title, .section-header').forEach(el => el.classList.add('reveal'));
  document.querySelectorAll('.cat-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.08) + 's';
  });
  document.querySelectorAll('.product-card').forEach((el, i) => {
    el.classList.add('reveal-scale');
    el.style.transitionDelay = (i * 0.07) + 's';
  });
  document.querySelectorAll('.testi-card').forEach((el, i) => {
    el.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
    el.style.transitionDelay = (i * 0.12) + 's';
  });
  document.querySelectorAll('.trust-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.footer-col').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.hero-content').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.hero-images').forEach(el => el.classList.add('reveal-right'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     5. HERO NUMBER COUNTER ANIMATION
  ────────────────────────────────────────── */
  function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const tick = () => {
      start += step;
      if (start >= target) {
        el.textContent = prefix + target.toLocaleString() + suffix;
        return;
      }
      el.textContent = prefix + start.toLocaleString() + suffix;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const stats = entry.target.querySelectorAll('.hero-stat strong');
      const targets = [50000, 10000, 0];
      const prefixes = ['', '', '৳'];
      const suffixes = ['+', '+', ''];
      stats.forEach((stat, i) => animateCounter(stat, targets[i], 1600, prefixes[i], suffixes[i]));
      statsObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);


  /* ──────────────────────────────────────────
     6. LIVE COUNTDOWN TIMER
  ────────────────────────────────────────── */
  function updateCountdown() {
    const blocks = document.querySelectorAll('.countdown-block');
    if (!blocks.length) return;

    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(23, 59, 59, 0);
    let diff = Math.floor((midnight - now) / 1000);

    const h = Math.floor(diff / 3600).toString().padStart(2, '0');
    diff %= 3600;
    const m = Math.floor(diff / 60).toString().padStart(2, '0');
    const s = (diff % 60).toString().padStart(2, '0');

    const vals = [h, m, s];
    blocks.forEach((block, i) => {
      const numEl = block.querySelector('.countdown-num');
      if (numEl && numEl.textContent !== vals[i]) {
        numEl.style.transform = 'translateY(-100%)';
        numEl.style.opacity = '0';
        numEl.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
        setTimeout(() => {
          numEl.textContent = vals[i];
          numEl.style.transform = 'translateY(100%)';
          setTimeout(() => {
            numEl.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
            numEl.style.transform = 'translateY(0)';
            numEl.style.opacity = '1';
          }, 30);
        }, 200);
      }
    });
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ──────────────────────────────────────────
     7. NAVBAR SCROLL SHRINK + SHADOW
  ────────────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const navInner = navbar.querySelector('.nav-inner');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.style.boxShadow = '0 4px 24px rgba(26,86,219,0.15)';
        if (navInner) navInner.style.height = '56px';
      } else {
        navbar.style.boxShadow = '0 2px 12px rgba(26,86,219,0.07)';
        if (navInner) navInner.style.height = '68px';
      }
    }, { passive: true });
    if (navInner) navInner.style.transition = 'height 0.3s ease';
  }


  /* ──────────────────────────────────────────
     8. 3D TILT EFFECT ON PRODUCT CARDS
  ────────────────────────────────────────── */
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.style.transition = 'transform 0.15s ease, box-shadow 0.3s ease';

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -8;
      const rotY = ((x - cx) / cx) * 8;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03) translateY(-6px)`;
      card.style.boxShadow = `${-rotY * 1.5}px ${rotX * 1.5}px 32px rgba(0,0,0,0.18)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1) translateY(0)';
      card.style.boxShadow = '';
    });
  });


  /* ──────────────────────────────────────────
     9. RIPPLE EFFECT ON BUTTONS
  ────────────────────────────────────────── */
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    .ripple-btn { position:relative; overflow:hidden; }
    .ripple-wave { position:absolute; border-radius:50%; background:rgba(255,255,255,0.35);
      transform:scale(0); animation:rippleAnim 0.6s linear; pointer-events:none; }
    @keyframes rippleAnim { to { transform:scale(4); opacity:0; } }
  `;
  document.head.appendChild(rippleStyle);

  document.querySelectorAll('.btn-primary, .add-cart, .newsletter-form button').forEach(btn => {
    btn.classList.add('ripple-btn');
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;`;
      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 700);
    });
  });


  /* ──────────────────────────────────────────
     10. FLY-TO-CART ANIMATION
  ────────────────────────────────────────── */
  const flyStyle = document.createElement('style');
  flyStyle.textContent = `
    .fly-item { position:fixed; width:20px; height:20px; border-radius:50%;
      background:linear-gradient(135deg,#1a56db,#f97316); z-index:9997;
      pointer-events:none; animation:flyToCart 0.8s cubic-bezier(0.22,1,0.36,1) forwards; }
    @keyframes flyToCart { 0%{transform:scale(1);opacity:1;} 80%{transform:scale(0.4);opacity:0.8;} 100%{transform:scale(0);opacity:0;} }

    .cart-bounce { animation:cartBounce 0.4s cubic-bezier(0.22,1,0.36,1); }
    @keyframes cartBounce { 0%,100%{transform:scale(1);} 50%{transform:scale(1.35);} }
  `;
  document.head.appendChild(flyStyle);

  const cartBtn = document.querySelector('.nav-btn[title="Cart"]');
  const cartBadge = cartBtn ? cartBtn.querySelector('.badge') : null;
  let cartCount = 3;

  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const cardRect = btn.closest('.product-card').getBoundingClientRect();
      const cartRect = cartBtn ? cartBtn.getBoundingClientRect() : null;

      if (cartRect) {
        const fly = document.createElement('div');
        fly.className = 'fly-item';
        fly.style.left = (cardRect.left + cardRect.width / 2) + 'px';
        fly.style.top  = (cardRect.top  + cardRect.height / 2) + 'px';

        const dx = cartRect.left + cartRect.width / 2 - (cardRect.left + cardRect.width / 2);
        const dy = cartRect.top  + cartRect.height / 2 - (cardRect.top  + cardRect.height / 2);

        fly.style.setProperty('--dx', dx + 'px');
        fly.style.setProperty('--dy', dy + 'px');

        const keyframes = `
          @keyframes flyPath_${Date.now()} {
            0%   { transform:translate(0,0) scale(1); opacity:1; }
            60%  { transform:translate(${dx*0.6}px,${dy*0.6 - 60}px) scale(0.7); opacity:0.9; }
            100% { transform:translate(${dx}px,${dy}px) scale(0.1); opacity:0; }
          }
        `;
        const ks = document.createElement('style');
        ks.textContent = keyframes;
        document.head.appendChild(ks);
        const animName = 'flyPath_' + Date.now();
        fly.style.animation = `${animName} 0.75s cubic-bezier(0.22,1,0.36,1) forwards`;

        document.body.appendChild(fly);
        setTimeout(() => { fly.remove(); ks.remove(); }, 800);

        setTimeout(() => {
          if (cartBadge) {
            cartCount++;
            cartBadge.textContent = cartCount;
            cartBtn.classList.add('cart-bounce');
            setTimeout(() => cartBtn.classList.remove('cart-bounce'), 400);
          }
        }, 650);
      }

      showToast('✅ পণ্যটি কার্টে যোগ হয়েছে!', 'Added to cart successfully');
    });
  });


  /* ──────────────────────────────────────────
     11. TOAST NOTIFICATION
  ────────────────────────────────────────── */
  const toastStyle = document.createElement('style');
  toastStyle.textContent = `
    #toast-container { position:fixed; bottom:28px; right:28px; z-index:99999; display:flex; flex-direction:column; gap:10px; }
    .toast {
      background:#fff; border-radius:14px; padding:14px 20px;
      box-shadow:0 8px 32px rgba(0,0,0,0.18); display:flex; align-items:center; gap:12px;
      min-width:280px; max-width:340px; border-left:4px solid #1a56db;
      transform:translateX(120%); opacity:0;
      transition:transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease;
      font-size:14px;
    }
    .toast.show { transform:translateX(0); opacity:1; }
    .toast-icon { font-size:22px; flex-shrink:0; }
    .toast-main { font-size:14px; font-weight:700; color:#111827; }
    .toast-sub  { font-size:12px; color:#6b7280; font-family:'Hind Siliguri',sans-serif; }
  `;
  document.head.appendChild(toastStyle);

  const toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  document.body.appendChild(toastContainer);

  function showToast(main, sub = '', duration = 3000) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span class="toast-icon">🛍️</span><div><div class="toast-main">${main}</div>${sub ? `<div class="toast-sub">${sub}</div>` : ''}</div>`;
    toastContainer.appendChild(t);
    requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 400);
    }, duration);
  }


  /* ──────────────────────────────────────────
     12. PARALLAX HERO IMAGES
  ────────────────────────────────────────── */
  const heroImgs = document.querySelectorAll('.hero-img img');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroImgs.forEach((img, i) => {
      const speed = (i % 2 === 0) ? 0.08 : 0.05;
      img.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }, { passive: true });


  /* ──────────────────────────────────────────
     13. HERO TYPEWRITER EFFECT
  ────────────────────────────────────────── */
  const h1 = document.querySelector('.hero h1');
  if (h1) {
    const firstLine = h1.childNodes[0];
    if (firstLine && firstLine.nodeType === Node.TEXT_NODE) {
      const fullText = firstLine.textContent.trim();
      firstLine.textContent = '';
      let i = 0;
      const type = () => {
        if (i <= fullText.length) {
          firstLine.textContent = fullText.slice(0, i) + (i < fullText.length ? '|' : '');
          i++;
          setTimeout(type, 55);
        }
      };
      setTimeout(type, 600);
    }
  }


  /* ──────────────────────────────────────────
     14. CATEGORY CARD MAGNETIC HOVER
  ────────────────────────────────────────── */
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
      card.style.transform = `translateY(-4px) translate(${x}px, ${y}px) scale(1.04)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ──────────────────────────────────────────
     15. SMOOTH SCROLL FOR ANCHOR LINKS
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ──────────────────────────────────────────
     16. ANNOUNCEMENT BAR AUTO-SCROLL TEXT
  ────────────────────────────────────────── */
  const annBar = document.querySelector('.announcement-bar');
  if (annBar) {
    const originalText = annBar.innerHTML;
    annBar.innerHTML = `<div style="display:inline-block;animation:tickerScroll 20s linear infinite;white-space:nowrap;">${originalText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${originalText}</div>`;
    const tickerStyle = document.createElement('style');
    tickerStyle.textContent = `
      .announcement-bar { overflow:hidden; }
      @keyframes tickerScroll { 0%{transform:translateX(0);} 100%{transform:translateX(-50%);} }
    `;
    document.head.appendChild(tickerStyle);
  }


  /* ──────────────────────────────────────────
     17. STAGGERED SECTION ENTRANCE
         (extra shimmer on flash sale cards)
  ────────────────────────────────────────── */
  const shimmerStyle = document.createElement('style');
  shimmerStyle.textContent = `
    .flash-card::after {
      content:''; position:absolute; inset:0; border-radius:inherit;
      background:linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%);
      background-size:200% 100%; animation:cardShimmer 2.5s ease infinite;
      pointer-events:none;
    }
    @keyframes cardShimmer { 0%{background-position:200% 0;} 100%{background-position:-200% 0;} }
    .product-img::after {
      content:''; position:absolute; inset:0;
      background:linear-gradient(135deg,transparent 60%,rgba(255,255,255,0.06));
      opacity:0; transition:opacity 0.3s; pointer-events:none;
    }
    .product-card:hover .product-img::after { opacity:1; }
  `;
  document.head.appendChild(shimmerStyle);


  /* ──────────────────────────────────────────
     18. NEWSLETTER FORM SUCCESS ANIMATION
  ────────────────────────────────────────── */
  const nlForm = document.querySelector('.newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = nlForm.querySelector('input');
      const btn   = nlForm.querySelector('button');
      if (!input.value.includes('@')) {
        input.style.animation = 'shake 0.4s ease';
        setTimeout(() => input.style.animation = '', 400);
        return;
      }
      btn.textContent = '✅ সাবস্ক্রাইব হয়েছে!';
      btn.style.background = '#16a34a';
      input.value = '';
      input.placeholder = 'ধন্যবাদ! আপনি সফলভাবে সাবস্ক্রাইব করেছেন।';
      setTimeout(() => {
        btn.textContent = 'সাবস্ক্রাইব করুন →';
        btn.style.background = '';
        input.placeholder = 'আপনার ইমেইল লিখুন / Enter your email';
      }, 3000);
    });

    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
      @keyframes shake {
        0%,100%{transform:translateX(0);}
        20%{transform:translateX(-8px);}
        40%{transform:translateX(8px);}
        60%{transform:translateX(-6px);}
        80%{transform:translateX(6px);}
      }
    `;
    document.head.appendChild(shakeStyle);
  }


  /* ──────────────────────────────────────────
     19. WISHLIST HEART TOGGLE ANIMATION
  ────────────────────────────────────────── */
  const heartStyle = document.createElement('style');
  heartStyle.textContent = `
    .wishlist-btn.loved { animation:heartPop 0.4s cubic-bezier(0.22,1,0.36,1); }
    @keyframes heartPop { 0%{transform:scale(1);} 50%{transform:scale(1.5);} 100%{transform:scale(1);} }
  `;
  document.head.appendChild(heartStyle);

  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    let loved = false;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      loved = !loved;
      btn.textContent = loved ? '❤️' : '🤍';
      btn.classList.remove('loved');
      void btn.offsetWidth;
      btn.classList.add('loved');
      if (loved) showToast('❤️ উইশলিস্টে যোগ হয়েছে!', 'Saved to your wishlist', 2500);
    });
  });


  /* ──────────────────────────────────────────
     20. PAGE LOAD SPLASH (fade-in body)
  ────────────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

  if (document.readyState === 'complete') {
    document.body.style.opacity = '1';
  }

});
