var savedColor = localStorage.getItem('siteColor');
if (savedColor) {
  document.documentElement.style.setProperty('--brand', savedColor);
  document.documentElement.style.setProperty('--orange-1', savedColor);
  document.documentElement.style.setProperty('--orange-2', savedColor);
}
(function () {
  function init() {
    // ===== ۱. دکمه بازگشت به بالا =====
    if (!document.getElementById('backToTop')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'backToTop';
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', 'بازگشت به بالا');
      btn.innerText = '↑ بازگشت به بالا';
      document.body.appendChild(btn);

      function checkScroll() {
        if (window.scrollY > 200) btn.classList.add('show');
        else btn.classList.remove('show');
      }
      window.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();

      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ===== ۲. هدر یکدست =====
    var header = document.querySelector('.top-bar');
    if (header) {
      header.innerHTML =
        '<button type="button" class="icon-btn" id="menuBtn" aria-label="منو">☰</button>' +
        '<a href="index.html" class="brand-title">طراحی سایت آریامهر<span class="dot">•</span></a>' +
        '<div class="header-controls">' +
          '<button type="button" id="themeBtn" class="icon-btn" aria-label="تغییر رنگ">' +
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">' +
              '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2.5-1 2.5-2.3 0-.7-.3-1.3-.7-1.8-.4-.5-.3-1.2.3-1.6.5-.3 1-.5 1.7-.5h1.2c2.3 0 4-1.8 4-4C20.9 6.8 16.9 3 12 3z"></path>' +
              '<circle cx="7.5" cy="10.5" r="1"></circle>' +
              '<circle cx="10.5" cy="7.5" r="1"></circle>' +
              '<circle cx="14.5" cy="7.5" r="1"></circle>' +
            '</svg>' +
          '</button>' +
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">' +
              '<circle cx="12" cy="12" r="10"></circle>' +
              '<path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"></path>' +
            '</svg>' +
          '</button>'
        '</div>';
    }

    // ===== ۳. منوی کشویی =====
    var drawer = document.getElementById('sideDrawer');
    var backdrop = document.getElementById('menuBackdrop');

    function setMenuState(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      drawer.style.setProperty('display', open ? 'flex' : 'none', 'important');
      if (backdrop) backdrop.hidden = !open;
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('#menuBtn')) {
        e.preventDefault();
        setMenuState(!(drawer && drawer.classList.contains('is-open')));
        return;
      }
      if (e.target.closest('#menuClose') || (backdrop && e.target === backdrop)) {
        e.preventDefault();
        setMenuState(false);
      }
    });

    // ===== ۴. نوار پایین =====
    var bottomNav = document.querySelector('nav.bottom-nav');
    if (!bottomNav) {
      bottomNav = document.createElement('nav');
      bottomNav.className = 'bottom-nav';
      document.body.appendChild(bottomNav);
    }

    bottomNav.innerHTML =
      '<a href="index.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 10v10h14V10"></path></svg>' +
      '<span>صفحه اصلی</span></a>' +
      '<a href="packages.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>' +
      '<span>پکیج‌ها</span></a>' +
      '<a href="process.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>' +
      '<span>مراحل کار</span></a>' +
      '<a href="about.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' +
      '<span>درباره ما</span></a>' +
      '<a href="contact.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"></path></svg>' +
      '<span>تماس</span></a>';

    var page = location.pathname.split('/').pop() || 'index.html';
    bottomNav.querySelectorAll('.nav-item').forEach(function (item) {
      var href = item.getAttribute('href') || '';
      if (href === page) {
        item.classList.add('active', 'is-active');
        item.setAttribute('aria-current', 'page');
      } else {
        item.classList.remove('active', 'is-active');
        item.removeAttribute('aria-current');
      }
    });

    // ===== ۵. توابع رنگ =====
    function hexToRgba(hex, alpha) {
      hex = hex.replace('#', '');
      if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      var r = parseInt(hex.substring(0, 2), 16);
      var g = parseInt(hex.substring(2, 4), 16);
      var b = parseInt(hex.substring(4, 6), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }

    function applyBottomNavColors() {
      var nav = document.querySelector('nav.bottom-nav');
      if (!nav) return;
      var brand =
        getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() ||
        localStorage.getItem('siteColor') ||
        '#ff5100';

        var isDark = document.body.classList.contains('dark-mode');

  nav.style.setProperty(
    'background',
    isDark ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.45)',
    'important'
  );
  nav.style.setProperty('background-image', 'none', 'important');
  nav.style.setProperty(
    'border',
    isDark ? '1px solid rgba(255,255,255,0.18)' : '1px solid rgba(255,255,255,0.6)',
    'important'
  );
  nav.style.setProperty(
    'box-shadow',
    isDark ? '0 10px 28px rgba(0,0,0,0.45)' : '0 10px 30px rgba(15,23,42,0.14)',
    'important'
  );

      nav.querySelectorAll('.nav-item').forEach(function (item) {
        var isActive =
          item.classList.contains('active') ||
          item.classList.contains('is-active') ||
          item.getAttribute('aria-current') === 'page';

        item.style.setProperty('background-image', 'none', 'important');
        item.style.setProperty('box-shadow', 'none', 'important');
        item.style.setProperty('background', isActive ? hexToRgba(brand, 0.14) : 'transparent', 'important');
        item.style.setProperty('color', isActive ? brand : '#ffffff', '#4b5563', 'important');

        var span = item.querySelector('span');
        if (span) span.style.setProperty('color', isActive ? brand : '#ffffff', '#4b5563', 'important');

        item.querySelectorAll('svg, svg *').forEach(function (node) {
          node.style.setProperty('stroke', isActive ? brand : '#ffffff', '#4b5563', 'important');

        });
      });
      window.applyBottomNavColors = applyBottomNavColors;
    }

    function setBrandColor(color) {
      document.documentElement.style.setProperty('--brand', color);
      document.documentElement.style.setProperty('--orange-1', color);
      document.documentElement.style.setProperty('--orange-2', color);

      var r = parseInt(color.slice(1, 3), 16);
      var g = parseInt(color.slice(3, 5), 16);
      var b = parseInt(color.slice(5, 7), 16);
      document.documentElement.style.setProperty('--brand-soft', 'rgba(' + r + ',' + g + ',' + b + ',0.14)');
      document.documentElement.style.setProperty('--brand-border', 'rgba(' + r + ',' + g + ',' + b + ',0.3)');

      localStorage.setItem('siteColor', color);

      applyBottomNavColors();
    }

    setBrandColor(localStorage.getItem('siteColor') || '#ff5100');

    // ===== ۶. منوی رنگ =====
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn && !document.getElementById('colorPalette')) {
      var palette = document.createElement('div');
      palette.className = 'color-palette';
      palette.id = 'colorPalette';
        palette.innerHTML =
  '<button data-color="#ff5100" style="background:#ff5100"></button>' +
  '<button data-color="#2563eb" style="background:#2563eb"></button>' +
  '<button data-color="#16a34a" style="background:#16a34a"></button>' +
  '<button data-color="#7c3aed" style="background:#7c3aed"></button>' +
  '<button data-color="#db2777" style="background:#db2777"></button>' +
  '<button data-color="#f59e0b" style="background:#f59e0b"></button>' +
  '<button type="button" id="darkBtn" class="palette-dark-btn" aria-label="تم شب">🌙</button>';
      document.body.appendChild(palette);

      themeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        palette.classList.toggle('is-open');
      });

      palette.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          setBrandColor(b.getAttribute('data-color'));
          palette.classList.remove('is-open');
        });
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('#colorPalette') && !e.target.closest('#themeBtn')) {
          palette.classList.remove('is-open');
        }
      });
    }

    // ===== ۷. سیستم ترجمه =====
    var translations = {
      fa: {
        home: 'صفحه اصلی', packages: 'پکیج‌ها', process: 'مراحل کار', about: 'درباره ما', contact: 'تماس',
        brand: 'طراحی سایت آریامهر',
        slide1H: 'سایت موبایل‌محور، سریع و جذاب',
        slide1P: 'طراحی اختصاصی برای معرفی خدمات و جذب مشتری واقعی',
        slide1B: 'مشاهده پکیج‌ها',
        slide2H: 'تحویل سریع، از 20 میلیون تومان',
        slide2P: 'سایت سبک با دکمه‌های مستقیم تماس و پیام‌رسان',
        slide2B: 'مشاوره رایگان',
        slide3H: 'طراحی چندصفحه‌ای با پنل مدیریت',
        slide3P: 'مناسب کسب‌وکارهایی که می‌خواهند خودشان محتوا را مدیریت کنند',
        slide3B: 'مشاهده خدمات',
        contactTitle: 'ارتباط مستقیم و مشاوره فوری',
        callDirect: 'پیام دهید', eitaa: 'ایتا', telegram: 'تلگرام', rubika: 'روبیکا',
        callBtn: 'پیام دهید', seePackages: 'مشاهده پکیج‌ها',
        footerCta: 'ثبت سفارش و مشاوره رایگان',
        backHome: '‹ بازگشت',
        backTop: '↑ بازگشت به بالا'
      },
      en: {
        home: 'Home', packages: 'Packages', process: 'Process', about: 'About Us', contact: 'Contact',
        brand: 'Aryamehr Web Design',
        slide1H: 'Fast, Mobile-First & Attractive Website',
        slide1P: 'Custom design to present your services and attract real customers',
        slide1B: 'View Packages',
        slide2H: 'Fast Delivery, from 10M Tomans',
        slide2P: 'Light website with direct call & messaging buttons',
        slide2B: 'Free Consultation',
        slide3H: 'Multi-page Design with Admin Panel',
        slide3P: 'For businesses that want to manage their own content',
        slide3B: 'View Services',
        contactTitle: 'Direct Contact & Fast Consultation',
        callDirect: 'Direct Call', eitaa: 'Eitaa', telegram: 'Telegram', rubika: 'Rubika',
        callBtn: 'Call Now', seePackages: 'View Packages',
        footerCta: 'Order & Free Consultation',
        backHome: '‹ Back',
        backTop: '↑ Back to Top'
      }
    };

    // دیکشنری صفحات فرعی
    function applySubPage(l) {
      var pageName = location.pathname.split('/').pop() || 'index.html';
      var data = subDict[pageName] && subDict[pageName][l];
      if (!data) return;

      var h1 = document.querySelector('.hero-card h1');
      var heroP = document.querySelector('.hero-card p');
      if (h1 && data.h1) h1.textContent = data.h1;
      if (heroP && data.p) heroP.textContent = data.p;

      if (data.h2) {
        var heads = document.querySelectorAll('.article-body h2, .about-card h2, .business-card h2');
        data.h2.forEach(function (txt, i) { if (heads[i]) heads[i].textContent = txt; });
      }

      if (data.ps) {
        var paras = document.querySelectorAll('.article-body p, .about-card p');
        data.ps.forEach(function (txt, i) { if (paras[i]) paras[i].textContent = txt; });
      }

      if (data.list) {
        var lis = document.querySelectorAll('.guide-list li');
        data.list.forEach(function (txt, i) { if (lis[i]) lis[i].textContent = txt; });
      }

      if (data.quick) {
        var qh3 = document.querySelector('.quick-call-card h3');
        if (qh3) qh3.textContent = data.quick;
      }

      if (data.formTitle) {
        var ft = document.querySelector('.business-card h2');
        if (ft) ft.textContent = data.formTitle;
      }

      if (data.formDesc) {
        var fd = document.querySelector('.business-card p');
        if (fd) fd.textContent = data.formDesc;
      }

      if (data.placeholders) {
        var inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
        data.placeholders.forEach(function (ph, i) { if (inputs[i]) inputs[i].placeholder = ph; });
      }

      if (data.options) {
        var select = document.querySelector('.contact-form select');
        if (select) {
          var opts = select.querySelectorAll('option');
          data.options.forEach(function (txt, i) { if (opts[i]) opts[i].textContent = txt; });
        }
      }

      if (data.submit) {
        var submit = document.querySelector('.contact-form button[type="submit"]');
        if (submit) submit.textContent = data.submit;
      }

      if (data.sectionTitle) {
        var allH2 = document.querySelectorAll('.business-card h2');
        if (allH2[0]) allH2[0].textContent = data.sectionTitle;
        var allP = document.querySelectorAll('.business-card p');
        if (allP[0]) allP[0].textContent = data.sectionDesc;
      }

      if (data.badges) {
        var badges = document.querySelectorAll('.pkg-badge');
        data.badges.forEach(function (txt, i) { if (badges[i]) badges[i].textContent = txt; });
      }
      if (data.titles) {
        var titles = document.querySelectorAll('.pkg-card h3');
        data.titles.forEach(function (txt, i) { if (titles[i]) titles[i].textContent = txt; });
      }
      if (data.descs) {
        var descs = document.querySelectorAll('.pkg-desc');
        data.descs.forEach(function (txt, i) { if (descs[i]) descs[i].textContent = txt; });
      }
      if (data.prices) {
        var prices = document.querySelectorAll('.pkg-price');
        data.prices.forEach(function (txt, i) { if (prices[i]) prices[i].textContent = txt; });
      }
      if (data.btn) {
        document.querySelectorAll('.pkg-card .btn-orange').forEach(function (b) { b.textContent = data.btn; });
      }
    }

    var lang = localStorage.getItem('siteLang') || 'fa';

    function applyLanguage(l) {
      var t = translations[l] || translations.fa;

      document.documentElement.lang = l;
      document.documentElement.dir = (l === 'fa') ? 'rtl' : 'ltr';
      document.body.classList.toggle('lang-en', l === 'en');

      document.querySelectorAll('.brand-title').forEach(function (el) {
        el.innerHTML = t.brand + '<span class="dot">•</span>';
      });

      document.querySelectorAll('nav.bottom-nav .nav-item').forEach(function (item) {
        var href = item.getAttribute('href') || '';
        var span = item.querySelector('span');
        if (!span) return;
        if (href.indexOf('index') !== -1) span.textContent = t.home;
        if (href.indexOf('packages') !== -1) span.textContent = t.packages;
        if (href.indexOf('process') !== -1) span.textContent = t.process;
        if (href.indexOf('about') !== -1) span.textContent = t.about;
        if (href.indexOf('contact') !== -1) span.textContent = t.contact;
      });

      var s1 = document.querySelector('.slide-1');
      if (s1) {
        var h = s1.querySelector('h2'); if (h) h.textContent = t.slide1H;
        var p = s1.querySelector('p'); if (p) p.textContent = t.slide1P;
        var b = s1.querySelector('.slide-btn'); if (b) b.textContent = t.slide1B;
      }
      var s2 = document.querySelector('.slide-2');
      if (s2) {
        var h2 = s2.querySelector('h2'); if (h2) h2.textContent = t.slide2H;
        var p2 = s2.querySelector('p'); if (p2) p2.textContent = t.slide2P;
        var b2 = s2.querySelector('.slide-btn'); if (b2) b2.textContent = t.slide2B;
      }
      var s3 = document.querySelector('.slide-3');
      if (s3) {
        var h3 = s3.querySelector('h2'); if (h3) h3.textContent = t.slide3H;
        var p3 = s3.querySelector('p'); if (p3) p3.textContent = t.slide3P;
        var b3 = s3.querySelector('.slide-btn'); if (b3) b3.textContent = t.slide3B;
      }

      var cb = document.getElementById('contact-box');
      if (cb) {
        var h = cb.querySelector('h3'); if (h) h.textContent = t.contactTitle;
        cb.querySelectorAll('a.btn-orange').forEach(function (a) {
          var txt = a.textContent.trim();
          if (txt.indexOf('تماس') !== -1 || txt.indexOf('Direct Call') !== -1) a.textContent = t.callDirect;
          if (txt.indexOf('ایتا') !== -1 || txt.indexOf('Eitaa') !== -1) a.textContent = t.eitaa;
          if (txt.indexOf('تلگرام') !== -1 || txt.indexOf('Telegram') !== -1) a.textContent = t.telegram;
          if (txt.indexOf('روبیکا') !== -1 || txt.indexOf('Rubika') !== -1) a.textContent = t.rubika;
        });
      }

      var callBtn = document.querySelector('.btn-call');
      if (callBtn) callBtn.textContent = t.callBtn;
      var seePackages = document.querySelector('.brand-btns .btn-link');
      if (seePackages) seePackages.textContent = t.seePackages;

      var fcta = document.querySelector('.footer-cta');
      if (fcta) fcta.textContent = t.footerCta;

      var backBtn = document.querySelector('.back-home-btn');
      if (backBtn) backBtn.textContent = t.backHome;

      var backTop = document.getElementById('backToTop');
      if (backTop) backTop.innerText = t.backTop;

      applySubPage(l);
    }

    applyLanguage(lang);

    // ===== ۸. اتصال دکمه زبان =====
    var langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        lang = (lang === 'fa') ? 'en' : 'fa';
        localStorage.setItem('siteLang', lang);
        applyLanguage(lang);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
// غیرفعال کردن موقت دکمه زبان
(function () {
  var langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.style.display = 'none';
    langBtn.disabled = true;
  }
  localStorage.setItem('siteLang', 'fa');
  document.documentElement.lang = 'fa';
  document.documentElement.dir = 'rtl';
  // ===== اسکرول خودکار پکیج‌ها =====
function initPackagesAutoScroll() {
  var box = document.getElementById('packagesScroll') || document.querySelector('.packages-scroll');
  if (!box) return;

  // اگر اسکرول‌پذیر نیست، ارتفاعش را محدود کن تا اسکرول ایجاد شود
  if (box.scrollHeight <= box.clientHeight) {
    box.style.setProperty('max-height', '240px', 'important');
    box.style.setProperty('overflow-y', 'auto', 'important');
  }

  var direction = 1;
  var pausedUntil = 0;
  var lastTime = 0;

  function loop(time) {
    if (!lastTime) lastTime = time;
    var delta = time - lastTime;
    lastTime = time;

    if (Date.now() > pausedUntil) {
      var maxScroll = box.scrollHeight - box.clientHeight;
      if (maxScroll > 2) {
        var move = (25 * delta) / 1000;
        box.scrollTop += direction * move;

        if (box.scrollTop >= maxScroll - 1) {
          box.scrollTop = maxScroll;
          direction = -1;
        } else if (box.scrollTop <= 1) {
          box.scrollTop = 0;
          direction = 1;
        }
      }
    }
    requestAnimationFrame(loop);
  }

  ['wheel', 'touchstart', 'touchmove', 'mousedown'].forEach(function (ev) {
    box.addEventListener(ev, function () {
      pausedUntil = Date.now() + 3000;
    }, { passive: true });
  });

  requestAnimationFrame(loop);
}

initPackagesAutoScroll();

(function () {
  function applyTheme(mode) {
    if (mode === 'dark') document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    var btn = document.getElementById('darkBtn');
    if (btn) btn.textContent = (mode === 'dark') ? '☀️' : '🌙';

    var savedColor = localStorage.getItem('siteColor') || '#ff5100';
    document.documentElement.style.setProperty('--brand', savedColor);
    document.documentElement.style.setProperty('--orange-1', savedColor);
    document.documentElement.style.setProperty('--orange-2', savedColor);

    var r = parseInt(savedColor.slice(1, 3), 16);
    var g = parseInt(savedColor.slice(3, 5), 16);
    var b = parseInt(savedColor.slice(5, 7), 16);
    document.documentElement.style.setProperty('--brand-soft', 'rgba(' + r + ',' + g + ',' + b + ',0.14)');
    document.documentElement.style.setProperty('--brand-border', 'rgba(' + r + ',' + g + ',' + b + ',0.3)');
    document.documentElement.style.setProperty('--brand-shadow', 'rgba(' + r + ',' + g + ',' + b + ',0.4)');
    if (window.applyBottomNavColors) {
      window.applyBottomNavColors();
  }
  }
  // حالت پیش‌فرض همیشه روز است (اگر چیزی ذخیره نشده باشد)
  var savedTheme = localStorage.getItem('siteTheme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#darkBtn')) return;
    e.preventDefault();
    var next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('siteTheme', next);
    applyTheme(next);
  });
})();
})();
// ===== چت آنلاین Crisp =====
(function () {
  window.$crisp = window.$crisp || [];
  window.CRISP_WEBSITE_ID = "134be0e8-016b-4ea1-abee-fb26b48d7b60";
  var s = document.createElement("script");
  s.src = "https://client.crisp.chat/l.js";
  s.async = 1;
  document.getElementsByTagName("head")[0].appendChild(s);
})();
// ===== بالاتر بردن آیکون Crisp =====
(function () {
  function liftCrispButton() {
    // حالت ۱: اگر آیکون مستقیم در DOM سایت است
    var btn = document.querySelector('#crisp-chatbox > div > a') ||
              document.querySelector('.crisp-client .cc-unoo') ||
              document.querySelector('.crisp-client a[href*="crisp"]');
    if (btn) {
      btn.style.setProperty('bottom', '96px', 'important');
      btn.style.setProperty('right', '16px', 'important');
    }

    // حالت ۲: اگر داخل iframe است، ارتفاع iframe را کم/جابه‌جا کن
    var frame = document.querySelector('#crisp-chatbox iframe');
    if (frame) {
      frame.style.setProperty('bottom', '96px', 'important');
    }
  }

  // اجرا در لود اولیه و هر بار که عناصر تغییر کردند
  liftCrispButton();
  var observer = new MutationObserver(function () {
    liftCrispButton();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  setTimeout(liftCrispButton, 1000);
  setTimeout(liftCrispButton, 3000);
})();