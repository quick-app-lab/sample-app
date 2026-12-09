(function () {
  'use strict';

  // ハンバーガーメニュー
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  // 営業中かどうかの表示（日本時間で判定）
  var status = document.getElementById('hours-status');
  function updateStatus() {
    var jst = new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 60000);
    var day = jst.getDay(); // 0=日
    var minutes = jst.getHours() * 60 + jst.getMinutes();
    var open = null, close = null;
    if (day >= 2 && day <= 5) { open = 9 * 60; close = 18 * 60; }
    else if (day === 0 || day === 6) { open = 8 * 60; close = 19 * 60; }
    var isOpen = open !== null && minutes >= open && minutes < close;
    var label;
    if (isOpen) label = 'ただいま営業中です';
    else if (day === 1) label = '本日は定休日です';
    else label = 'ただいま営業時間外です';
    status.innerHTML = '<span class="badge ' + (isOpen ? 'open' : 'closed') + '">' + label + '</span>';
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  // スクロールでふわっと表示
  var targets = document.querySelectorAll('.section-title, .menu-card, .about-visual, .hours-table, .map-box');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { el.classList.add('fade'); io.observe(el); });
  }

  // 予約ボタン（追従）をヒーローを過ぎたら表示
  var floating = document.querySelector('.floating-call');
  var hero = document.querySelector('.hero');
  var reserve = document.getElementById('reserve');
  function updateFloating() {
    var pastHero = hero.getBoundingClientRect().bottom < 0;
    var atReserve = reserve.getBoundingClientRect().top < window.innerHeight;
    floating.classList.toggle('show', pastHero && !atReserve);
  }
  window.addEventListener('scroll', updateFloating, { passive: true });
  updateFloating();

  // コピーライトの年
  document.getElementById('year').textContent = new Date().getFullYear();
})();
