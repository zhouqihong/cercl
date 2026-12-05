/* 中文教育研究中心 · 交互脚本（无依赖） */
(function () {
  'use strict';

  var isMobile = function () { return window.innerWidth <= 820; };

  /* 移动端导航 */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        /* 移动端点击父项只展开下拉，不关闭整个导航 */
        if (isMobile() && link.classList.contains('nav-parent')) return;
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '打开导航菜单');
      });
    });
  }

  /* 下拉菜单：桌面端 hover 由 CSS 处理；移动端点击父项展开 */
  var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.has-dropdown'));

  function closeDropdowns(except) {
    dropdowns.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('is-expanded');
      var parent = li.querySelector('.nav-parent');
      if (parent) parent.setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach(function (li) {
    var parent = li.querySelector('.nav-parent');
    if (!parent) return;

    parent.addEventListener('click', function (e) {
      if (!isMobile()) return;           /* 桌面端保持正常跳转 */
      e.preventDefault();
      var open = !li.classList.contains('is-expanded');
      closeDropdowns(li);
      li.classList.toggle('is-expanded', open);
      parent.setAttribute('aria-expanded', String(open));
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-dropdown')) closeDropdowns();
  });

  /* 页头滚动阴影 + 阅读进度条 */
  var header = document.getElementById('siteHeader');
  var progressBar = document.getElementById('scrollProgress');
  var onScroll = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    if (progressBar) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      progressBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* 成果与活动选项卡 */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.tab-panel'));

  function activateTab(target) {
    var matched = null;
    tabs.forEach(function (t) {
      var active = t.getAttribute('data-tab') === target;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
      if (active) matched = t;
    });
    panels.forEach(function (panel) {
      var active = panel.id === 'panel-' + target;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    return matched;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab.getAttribute('data-tab'));
    });
  });

  /* 下拉菜单中的“成果与活动”子项：直接切换对应选项卡 */
  document.querySelectorAll('.dropdown-menu a[data-tab]').forEach(function (link) {
    link.addEventListener('click', function () {
      activateTab(link.getAttribute('data-tab'));
      document.querySelectorAll('.dropdown-menu a').forEach(function (a) {
        a.classList.toggle('is-current', a === link);
      });
      closeDropdowns();
    });
  });

  /* 滚动显现 */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ============================================================
     中心新闻：读取 news/news-list.js 数据源并渲染
     （归档页 news/index.html 复用同一份数据）
     ============================================================ */
  var newsData = window.CERCL_NEWS || [];
  var newsListEl = document.getElementById('newsList');
  var newsTabsEl = document.getElementById('newsTabs');
  var newsEmptyEl = document.getElementById('newsEmpty');

  if (newsListEl && newsData.length) {
    var catColor = window.CERCL_NEWS_CATS || {};
    var newsSorted = newsData.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
    });
    var newsCat = '全部';

    /* 分类标签 */
    var newsCats = ['全部'];
    newsSorted.forEach(function (n) { if (newsCats.indexOf(n.cat) < 0) newsCats.push(n.cat); });

    newsCats.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'news-tab' + (c === '全部' ? ' is-active' : '');
      b.setAttribute('data-cat', c);
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', c === '全部' ? 'true' : 'false');
      b.textContent = c;
      newsTabsEl.appendChild(b);
    });

    function renderNews() {
      var items = newsSorted.filter(function (n) {
        return newsCat === '全部' || n.cat === newsCat;
      });

      newsListEl.innerHTML = '';
      items.forEach(function (n) {
        var d = n.date.split('-');
        var a = document.createElement('article');
        a.className = 'news-item reveal is-visible';
        a.innerHTML =
          '<div class="news-date">' +
            '<b>' + d[1] + '.' + d[2] + '</b>' +
            '<span>' + d[0] + '</span>' +
          '</div>' +
          '<div class="news-content">' +
            '<span class="news-tag ' + (catColor[n.cat] || '') + '">' + n.cat + '</span>' +
            '<h3><a href="' + n.url + '">' + n.title + '</a></h3>' +
            '<p>' + n.brief + '</p>' +
            '<a class="news-more-link" href="' + n.url + '">阅读全文 →</a>' +
          '</div>';
        newsListEl.appendChild(a);
      });

      if (newsEmptyEl) newsEmptyEl.hidden = items.length > 0;
    }

    newsTabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.news-tab');
      if (!btn) return;
      newsCat = btn.getAttribute('data-cat');
      newsTabsEl.querySelectorAll('.news-tab').forEach(function (b) {
        var on = (b === btn);
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderNews();
    });

    renderNews();
  }

  /* ============================================================
     图片放大弹层
     ============================================================ */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');
  var lastFocused = null;

  function openLightbox(src, caption, alt) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('.gallery-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var img = trigger.querySelector('img');
      openLightbox(
        trigger.getAttribute('data-src'),
        trigger.getAttribute('data-caption'),
        img ? img.alt : ''
      );
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDropdowns();
    }
  });
})();
