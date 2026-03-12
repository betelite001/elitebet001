/* ========================================
   BetElite - Main JavaScript
   AJAX, Animations, Touch Support
   ======================================== */

(function () {
  'use strict';

  // ====== PRELOADER ======
  window.addEventListener('load', function () {
    var preloader = document.getElementById('preloader');
    setTimeout(function () {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
      initAnimations();
      initCounters();
    }, 600);
  });

  document.body.style.overflow = 'hidden';

  // ====== AJAX CONTENT LOADER ======
  function loadContent() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'data/content.json', true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200 || xhr.status === 0) {
          try {
            var data = JSON.parse(xhr.responseText);
            renderFeatures(data.features);
            renderSports(data.sports);
            renderCasino(data.casino);
            renderPromotions(data.promotions);
            renderTestimonials(data.testimonials);
            renderFAQ(data.faq);
            initAnimations();
          } catch (e) {
            loadFallbackContent();
          }
        } else {
          loadFallbackContent();
        }
      }
    };
    xhr.onerror = function () { loadFallbackContent(); };
    xhr.send();
  }

  // ====== RENDER FUNCTIONS ======

  function renderFeatures(features) {
    var grid = document.getElementById('featuresGrid');
    if (!grid || !features) return;
    grid.innerHTML = features.map(function (f, i) {
      return '<div class="feature-card" data-animate="fade-up" data-delay="' + (i * 80) + '">' +
        '<div class="feature-icon" style="background:' + f.bgColor + ';color:' + f.iconColor + '">' +
        '<i class="' + f.icon + '"></i></div>' +
        '<div><h3>' + f.title + '</h3>' +
        '<p>' + f.desc + '</p></div></div>';
    }).join('');
  }

  function renderSports(sports) {
    var grid = document.getElementById('sportsGrid');
    if (!grid || !sports) return;
    grid.innerHTML = sports.map(function (s, i) {
      var img = s.image ? '<div class="sport-card-img"><img src="' + s.image + '" alt="' + s.title + '" loading="lazy"></div>' : '';
      return '<div class="sport-card' + (s.image ? ' has-image' : '') + '" data-animate="fade-up" data-delay="' + (i * 80) + '">' +
        img +
        '<div class="sport-card-body">' +
        '<div class="sport-card-icon" style="background:' + s.bgColor + ';color:' + s.iconColor + '">' +
        '<i class="' + s.icon + '"></i></div>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '<span class="sport-card-link">Bet Now <i class="fas fa-arrow-right"></i></span>' +
        '</div></div>';
    }).join('');
  }

  function renderCasino(casino) {
    var grid = document.getElementById('casinoGrid');
    if (!grid || !casino) return;
    grid.innerHTML = casino.map(function (c, i) {
      var badge = c.badge ? '<span class="casino-badge" style="background:' + c.badgeColor + ';color:#000">' + c.badge + '</span>' : '';
      var img = c.image ? '<div class="casino-card-img"><img src="' + c.image + '" alt="' + c.title + '" loading="lazy"></div>' : '';
      return '<div class="casino-card' + (c.image ? ' has-image' : '') + '" data-animate="fade-up" data-delay="' + (i * 60) + '">' +
        badge + img +
        '<div class="casino-card-overlay"><h3>' + c.title + '</h3></div></div>';
    }).join('');
  }

  function renderPromotions(promos) {
    var grid = document.getElementById('promoGrid');
    if (!grid || !promos) return;
    grid.innerHTML = promos.map(function (p, i) {
      var img = p.image ? '<div class="promo-card-img"><img src="' + p.image + '" alt="' + p.title + '" loading="lazy"></div>' : '';
      return '<div class="promo-card' + (p.image ? ' has-image' : '') + '" data-animate="fade-up" data-delay="' + (i * 80) + '">' +
        img +
        '<div class="promo-card-body">' +
        '<div class="promo-card-icon" style="background:' + p.bgColor + ';color:' + p.color + '">' +
        '<i class="' + p.icon + '"></i></div>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<span class="promo-tag" style="background:' + p.bgColor + ';color:' + p.color + '">' + p.tag + '</span>' +
        '</div></div>';
    }).join('');
  }

  function renderTestimonials(testimonials) {
    var track = document.getElementById('testimonialsTrack');
    var dotsContainer = document.getElementById('testimonialDots');
    if (!track || !testimonials) return;

    track.innerHTML = testimonials.map(function (t) {
      var stars = '';
      for (var i = 0; i < 5; i++) stars += '<i class="fas fa-star"></i>';
      return '<div class="testimonial-card">' +
        '<div class="testimonial-stars">' + stars + '</div>' +
        '<p class="testimonial-text">"' + t.text + '"</p>' +
        '<div class="testimonial-author">' +
        '<div class="testimonial-avatar" style="background:' + t.avatarBg + '">' + t.initials + '</div>' +
        '<div class="testimonial-info"><h4>' + t.name + '</h4><p>' + t.location + '</p></div>' +
        '</div></div>';
    }).join('');

    dotsContainer.innerHTML = testimonials.map(function (_, i) {
      return '<div class="slider-dot' + (i === 0 ? ' active' : '') + '" data-index="' + i + '"></div>';
    }).join('');

    initTestimonialSlider(testimonials.length);
  }

  function renderFAQ(faqItems) {
    var list = document.getElementById('faqList');
    if (!list || !faqItems) return;
    list.innerHTML = faqItems.map(function (f) {
      return '<div class="faq-item">' +
        '<button class="faq-question" aria-expanded="false">' +
        '<span>' + f.question + '</span>' +
        '<i class="fas fa-chevron-down"></i></button>' +
        '<div class="faq-answer"><div class="faq-answer-inner">' + f.answer + '</div></div></div>';
    }).join('');
    initFAQAccordion();
  }

  // ====== TESTIMONIAL SLIDER WITH TOUCH ======
  function initTestimonialSlider(count) {
    var track = document.getElementById('testimonialsTrack');
    var prevBtn = document.getElementById('testimonialPrev');
    var nextBtn = document.getElementById('testimonialNext');
    var dots = document.querySelectorAll('.slider-dot');
    var current = 0;
    var autoplayInterval;
    var touchStartX = 0;
    var touchEndX = 0;
    var isDragging = false;

    function goTo(index) {
      if (index < 0) index = count - 1;
      if (index >= count) index = 0;
      current = index;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayInterval = setInterval(function () { goTo(current + 1); }, 5000);
    }

    function stopAutoplay() {
      clearInterval(autoplayInterval);
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { stopAutoplay(); goTo(current - 1); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stopAutoplay(); goTo(current + 1); startAutoplay(); });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        stopAutoplay();
        goTo(parseInt(this.getAttribute('data-index')));
        startAutoplay();
      });
    });

    // Touch/swipe support
    var slider = track.parentElement;

    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      isDragging = true;
      stopAutoplay();
    }, { passive: true });

    slider.addEventListener('touchmove', function (e) {
      if (!isDragging) return;
      touchEndX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', function () {
      if (!isDragging) return;
      isDragging = false;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) goTo(current + 1);
        else goTo(current - 1);
      }
      startAutoplay();
    }, { passive: true });

    startAutoplay();
  }

  // ====== FAQ ACCORDION ======
  function initFAQAccordion() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('active');
        items.forEach(function (other) {
          other.classList.remove('active');
          other.querySelector('.faq-answer').style.maxHeight = null;
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // ====== SCROLL ANIMATIONS ======
  function initAnimations() {
    var elements = document.querySelectorAll('[data-animate]:not(.animated)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('animated'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-delay')) || 0;
          setTimeout(function () { el.classList.add('animated'); }, delay);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  // ====== COUNTER ANIMATION ======
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    var observed = new Set();

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent = el.getAttribute('data-count');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !observed.has(entry.target)) {
          observed.add(entry.target);
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'));
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);

      el.textContent = target >= 1000 ? current.toLocaleString('en-IN') : current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target >= 1000 ? target.toLocaleString('en-IN') : target;
      }
    }

    requestAnimationFrame(step);
  }

  // ====== HEADER SCROLL ======
  var header = document.getElementById('header');
  var backToTop = document.getElementById('backToTop');
  var lastScrollY = 0;
  var ticking = false;

  function onScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;

    header.classList.toggle('scrolled', scrollY > 40);

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }

    updateActiveNav(scrollY);
    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ====== ACTIVE NAV LINK ======
  var sectionPositions = [];

  function cacheSectionPositions() {
    sectionPositions = [];
    var sections = document.querySelectorAll('section[id]');
    sections.forEach(function (section) {
      sectionPositions.push({
        id: section.getAttribute('id'),
        top: section.offsetTop,
        height: section.offsetHeight
      });
    });
  }

  function updateActiveNav(scrollPos) {
    var pos = (scrollPos || window.pageYOffset) + 100;
    var navLinksAll = document.querySelectorAll('.nav-links a');
    var activeId = '';

    for (var i = sectionPositions.length - 1; i >= 0; i--) {
      if (pos >= sectionPositions[i].top) {
        activeId = sectionPositions[i].id;
        break;
      }
    }

    navLinksAll.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
    });
  }

  window.addEventListener('resize', debounce(cacheSectionPositions, 250));
  window.addEventListener('load', cacheSectionPositions);

  // ====== MOBILE NAV ======
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  function toggleNav() {
    var isOpen = navLinks.classList.contains('open');
    hamburger.classList.toggle('active', !isOpen);
    navLinks.classList.toggle('open', !isOpen);
    overlay.classList.toggle('visible', !isOpen);
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  }

  function closeNav() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', toggleNav);
  overlay.addEventListener('click', closeNav);

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
    });
  });

  // Close nav on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeNav();
    }
  });

  // ====== SMOOTH SCROLL ======
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64;
        var offset = target.offsetTop - headerH;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  // ====== WHATSAPP REDIRECT (global) ======
  var WHATSAPP_NUMBER = '919174864930';

  var waMessage = 'Hi BetElite! 🎯\n\nI want to get my *Betting ID*.\nPlease help me get started.';
  var waLink = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waMessage);

  document.querySelectorAll('a[href="#contact"]').forEach(function (link) {
    var text = link.textContent.trim().toLowerCase();
    if (text === 'contact') return;
    link.href = waLink;
    link.target = '_blank';
    link.rel = 'noopener';
  });

  document.addEventListener('click', function (e) {
    var card = e.target.closest('.sport-card, .casino-card, .promo-card, .app-promo-card');
    if (card && !e.target.closest('a, button')) {
      window.open(waLink, '_blank');
    }
  });

  // ====== CONTACT FORM → WHATSAPP ======

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('fullName').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var email = document.getElementById('email').value.trim();
      var interest = document.getElementById('interest').value;

      if (!name || !phone || !email || !interest) return;

      var btn = contactForm.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      var interestLabel = {
        'cricket': 'Cricket Betting',
        'football': 'Football Betting',
        'casino': 'Live Casino',
        'all': 'All Sports & Casino'
      };

      var msg = '🎯 *New BetElite ID Request*\n\n' +
        '👤 *Name:* ' + name + '\n' +
        '📱 *Phone:* ' + phone + '\n' +
        '📧 *Email:* ' + email + '\n' +
        '🎮 *Interest:* ' + (interestLabel[interest] || interest) + '\n\n' +
        'Please create my Betting ID.';

      var waURL = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);

      setTimeout(function () {
        window.open(waURL, '_blank');

        contactForm.innerHTML =
          '<div class="form-success">' +
          '<div class="form-success-icon"><i class="fas fa-check-circle"></i></div>' +
          '<h3>Thank You!</h3>' +
          '<p>WhatsApp is opening with your details. Send the message and our team will set up your ID instantly.</p>' +
          '</div>';
        contactForm.classList.add('submitted');
      }, 800);
    });
  }

  // ====== HERO PARTICLES ======
  function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    if (window.innerWidth < 768) return;

    for (var i = 0; i < 25; i++) {
      var particle = document.createElement('div');
      var size = 2 + Math.random() * 3;
      particle.style.cssText =
        'position:absolute;width:' + size + 'px;' +
        'height:' + size + 'px;' +
        'background:rgba(245,158,11,' + (0.1 + Math.random() * 0.15) + ');' +
        'border-radius:50%;' +
        'left:' + Math.random() * 100 + '%;' +
        'top:' + Math.random() * 100 + '%;' +
        'animation:float ' + (4 + Math.random() * 5) + 's ease-in-out infinite;' +
        'animation-delay:' + Math.random() * 4 + 's;' +
        'will-change:transform;';
      container.appendChild(particle);
    }
  }

  // ====== CARD HOVER GLOW (desktop only) ======
  function initCardGlow() {
    if (window.innerWidth < 768 || !window.matchMedia('(hover: hover)').matches) return;

    document.addEventListener('mousemove', function (e) {
      var cards = document.querySelectorAll('.sport-card, .casino-card, .promo-card');
      cards.forEach(function (card) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;

        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          card.style.setProperty('--glow-x', x + 'px');
          card.style.setProperty('--glow-y', y + 'px');
        }
      });
    });
  }

  // ====== UTILITY: DEBOUNCE ======
  function debounce(fn, wait) {
    var timeout;
    return function () {
      var context = this, args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(function () { fn.apply(context, args); }, wait);
    };
  }

  // ====== FALLBACK CONTENT ======
  function loadFallbackContent() {
    var data = getFallbackData();
    renderFeatures(data.features);
    renderSports(data.sports);
    renderCasino(data.casino);
    renderPromotions(data.promotions);
    renderTestimonials(data.testimonials);
    renderFAQ(data.faq);
    initAnimations();
  }

  function getFallbackData() {
    return {
      features: [
        { icon: "fas fa-bolt", title: "Instant Withdrawals", desc: "Get your winnings within 30 minutes. No delays, no excuses.", bgColor: "rgba(245,158,11,0.1)", iconColor: "#f59e0b" },
        { icon: "fas fa-shield-halved", title: "100% Secure", desc: "Advanced encryption protects every transaction and your data.", bgColor: "rgba(16,185,129,0.1)", iconColor: "#10b981" },
        { icon: "fas fa-headset", title: "24/7 Support", desc: "Expert assistance available round the clock via WhatsApp & phone.", bgColor: "rgba(59,130,246,0.1)", iconColor: "#3b82f6" },
        { icon: "fas fa-percent", title: "No Hidden Charges", desc: "Zero GST on deposits. Transparent pricing with no rolling requirements.", bgColor: "rgba(139,92,246,0.1)", iconColor: "#8b5cf6" }
      ],
      sports: [
        { icon: "fas fa-cricket-bat-ball", title: "Cricket", desc: "IPL, ICC World Cup, T20 leagues, Tests & ODIs with live in-play betting.", bgColor: "rgba(245,158,11,0.1)", iconColor: "#f59e0b", image: "images/Cricket.png" },
        { icon: "fas fa-futbol", title: "Football", desc: "Premier League, Champions League, ISL, La Liga & global tournaments.", bgColor: "rgba(16,185,129,0.1)", iconColor: "#10b981", image: "images/Football.png" },
        { icon: "fas fa-table-tennis-paddle-ball", title: "Tennis", desc: "Grand Slams, ATP & WTA events with real-time odds and markets.", bgColor: "rgba(59,130,246,0.1)", iconColor: "#3b82f6", image: "images/Tennis.png" },
        { icon: "fas fa-basketball", title: "Basketball", desc: "NBA, EuroLeague & international games with competitive odds.", bgColor: "rgba(239,68,68,0.1)", iconColor: "#ef4444", image: "images/Basketball.png" },
        { icon: "fas fa-horse", title: "Horse Racing", desc: "Live global and Indian race betting with instant settlement.", bgColor: "rgba(139,92,246,0.1)", iconColor: "#8b5cf6", image: "images/Horse%20Racing.png" },
        { icon: "fas fa-people-group", title: "Kabaddi", desc: "PKL matches, World Cup & national leagues with special markets.", bgColor: "rgba(6,182,212,0.1)", iconColor: "#06b6d4", image: "images/Kabaddi.png" }
      ],
      casino: [
        { icon: "fas fa-dice", title: "Roulette", bgColor: "rgba(239,68,68,0.1)", iconColor: "#ef4444", badge: "Popular", badgeColor: "#ef4444", image: "images/Roulette.png" },
        { icon: "fas fa-clone", title: "Blackjack", bgColor: "rgba(16,185,129,0.1)", iconColor: "#10b981", badge: null, image: "images/Blackjack.png" },
        { icon: "fas fa-gem", title: "Baccarat", bgColor: "rgba(139,92,246,0.1)", iconColor: "#8b5cf6", badge: null, image: "images/Baccarat.png" },
        { icon: "fas fa-circle-dot", title: "Slots", bgColor: "rgba(245,158,11,0.1)", iconColor: "#f59e0b", badge: "Hot", badgeColor: "#f59e0b", image: "images/Slots.png" },
        { icon: "fas fa-layer-group", title: "Teen Patti", bgColor: "rgba(6,182,212,0.1)", iconColor: "#06b6d4", badge: null, image: "images/Teen%20Patti.png" },
        { icon: "fas fa-chess", title: "Poker", bgColor: "rgba(59,130,246,0.1)", iconColor: "#3b82f6", badge: "New", badgeColor: "#3b82f6", image: "images/Poker.png" },
        { icon: "fas fa-plane-departure", title: "Aviator", bgColor: "rgba(239,68,68,0.1)", iconColor: "#ef4444", badge: "Trending", badgeColor: "#ef4444", image: "images/Aviator.png" },
        { icon: "fas fa-video", title: "Live Dealers", bgColor: "rgba(16,185,129,0.1)", iconColor: "#10b981", badge: "Live", badgeColor: "#10b981", image: "images/Live%20Dealers.png" }
      ],
      promotions: [
        { icon: "fas fa-gift", title: "Welcome Bonus", desc: "Get a 5% joining bonus on your first registration. Start your journey with extra balance to explore all games.", tag: "New Users", color: "#f59e0b", bgColor: "rgba(245,158,11,0.1)", image: "images/Welcome%20Bonus.png" },
        { icon: "fas fa-money-bill-trend-up", title: "3% on Every Deposit", desc: "Earn 3% bonus on every deposit you make. The more you play, the more you earn in rewards.", tag: "All Users", color: "#10b981", bgColor: "rgba(16,185,129,0.1)", image: "images/Deposit%20Bonus.png" },
        { icon: "fas fa-users", title: "Refer & Earn ₹300", desc: "Invite your friends and earn ₹300 for every successful referral. Unlimited referrals, unlimited earnings.", tag: "Referral", color: "#3b82f6", bgColor: "rgba(59,130,246,0.1)", image: "images/Refer%20%26%20Earn.png" },
        { icon: "fas fa-trophy", title: "IPL 2026 Special", desc: "Exclusive IPL betting markets with enhanced odds, cashback offers, and daily contest entries.", tag: "Limited Time", color: "#ef4444", bgColor: "rgba(239,68,68,0.1)", image: "images/IPL%20Special.png" },
        { icon: "fas fa-coins", title: "Weekly Cashback", desc: "Get weekly cashback on your total betting volume. Active players earn more with our loyalty program.", tag: "Weekly", color: "#8b5cf6", bgColor: "rgba(139,92,246,0.1)", image: "images/Weekly%20Cashback.png" },
        { icon: "fas fa-crown", title: "VIP Program", desc: "Join our exclusive VIP club for priority support, higher limits, personal account manager, and premium bonuses.", tag: "Premium", color: "#06b6d4", bgColor: "rgba(6,182,212,0.1)", image: "images/VIP%20Program.png" }
      ],
      testimonials: [
        { text: "BetElite is hands down the best platform I've used. Withdrawals are lightning fast — I got my money in just 20 minutes! The customer support is incredibly responsive too.", name: "Rohit M.", location: "Mumbai", initials: "RM", avatarBg: "linear-gradient(135deg, #f59e0b, #f97316)" },
        { text: "I've been betting on cricket for years, and no other platform comes close to BetElite. The odds are great, the interface is smooth, and the bonuses keep coming. Highly recommended!", name: "Ayesha K.", location: "Delhi", initials: "AK", avatarBg: "linear-gradient(135deg, #8b5cf6, #6366f1)" },
        { text: "What sets BetElite apart is their transparency. No hidden charges, no rolling requirements. Everything is straightforward and honest. Plus, the live casino games are excellent.", name: "Vikram R.", location: "Jaipur", initials: "VR", avatarBg: "linear-gradient(135deg, #10b981, #059669)" },
        { text: "The IPL betting experience on BetElite is unmatched. Live in-play markets, instant deposits, and the 3% bonus on every deposit really adds up. Five stars from me!", name: "Priya S.", location: "Bengaluru", initials: "PS", avatarBg: "linear-gradient(135deg, #3b82f6, #2563eb)" },
        { text: "I switched to BetElite after a friend recommended it, and I haven't looked back. The 24/7 WhatsApp support is a game-changer — they resolve issues within minutes.", name: "Arjun D.", location: "Hyderabad", initials: "AD", avatarBg: "linear-gradient(135deg, #ef4444, #dc2626)" }
      ],
      faq: [
        { question: "How do I register on BetElite?", answer: "Registration is quick and easy. Simply click the 'Get Your ID' button, fill in your name, WhatsApp number, and email, and our team will contact you within 5 minutes to set up your account." },
        { question: "What sports can I bet on?", answer: "BetElite offers betting on cricket (IPL, T20, ODI, Tests), football (Premier League, Champions League, ISL), tennis (Grand Slams, ATP), basketball (NBA), horse racing, kabaddi (PKL), and more." },
        { question: "How fast are withdrawals?", answer: "Withdrawals are processed within 30 minutes, 24 hours a day, 7 days a week. We support direct bank transfers, UPI, and other popular payment methods." },
        { question: "What payment methods are accepted?", answer: "We accept UPI (GPay, PhonePe, Paytm, BharatPe), net banking, IMPS, NEFT, RTGS, and all major debit/credit cards. Deposits are credited instantly." },
        { question: "Is BetElite safe and trustworthy?", answer: "Yes. BetElite uses advanced SSL encryption to protect all transactions and user data. We have over 1,50,000 active users and a 4.8-star rating, making us one of India's most trusted betting platforms." },
        { question: "Are there any hidden charges or GST?", answer: "No. BetElite does not charge any hidden fees, GST, or rolling requirements on deposits or withdrawals. What you deposit is what you play with." },
        { question: "What bonuses does BetElite offer?", answer: "We offer a 5% joining bonus on first registration, 3% on every deposit, ₹300 referral bonus, weekly cashback, IPL specials, and a VIP program with exclusive perks." },
        { question: "Can I use BetElite on my mobile phone?", answer: "Absolutely! BetElite is fully optimized for mobile devices. You can access all features, place bets, and manage your account directly from your mobile browser." },
        { question: "What if I need help?", answer: "Our customer support team is available 24/7 via WhatsApp, Telegram, phone, and email. Most queries are resolved within minutes." },
        { question: "Is there an age requirement?", answer: "Yes, users must be 18 years of age or older to register and use BetElite. We promote responsible gambling and encourage users to play within their means." }
      ]
    };
  }

  // ====== INIT ======
  createParticles();
  loadContent();
  initCardGlow();

})();
