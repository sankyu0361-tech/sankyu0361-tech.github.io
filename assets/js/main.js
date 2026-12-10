(function () {
  'use strict';

  // トップのスライドショー（5秒ごとに自動で横に流れる・指でスワイプも可）
  var slider = document.querySelector('.hero-slider');
  if (slider) {
    var track = slider.querySelector('.hero-track');
    var slides = track.querySelectorAll('.hero-slide');
    var dotsBox = slider.querySelector('.hero-dots');
    var count = slides.length, index = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 最後→最初も同じ向きに流れるよう、最初の写真のコピーを末尾に置く
    var clone = slides[0].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
    var dots = [];
    for (var d = 0; d < count; d++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', (d + 1) + '枚目の写真');
      b.addEventListener('click', (function (n) { return function () { go(n); restart(); }; })(d));
      dotsBox.appendChild(b);
      dots.push(b);
    }
    var render = function () {
      track.style.transform = 'translateX(' + (-100 * index) + '%)';
      var real = index % count;
      dots.forEach(function (el, n) { el.setAttribute('aria-selected', n === real ? 'true' : 'false'); });
    };
    var go = function (n) {
      if (n < 0) {
        track.classList.add('no-anim'); index = count; render();
        void track.offsetWidth; track.classList.remove('no-anim');
        n = count - 1;
      }
      index = n; render();
    };
    track.addEventListener('transitionend', function () {
      if (index >= count) { track.classList.add('no-anim'); index = 0; render(); void track.offsetWidth; track.classList.remove('no-anim'); }
    });
    var next = function () { go(index + 1); };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var restart = function () { stop(); if (!reduce) timer = setInterval(next, 5000); };
    // スワイプ
    var startX = null;
    track.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX; startX = null;
      if (Math.abs(dx) > 40) { go(dx < 0 ? index + 1 : index - 1); }
      restart();
    });
    // 画面が見えていないときは止める
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else restart(); });
    render();
    restart();
  }

  // スマホメニュー
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('global-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  // 日付入力：今日より前を選べないようにする
  var t = new Date();
  var today = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  document.querySelectorAll('.js-min-today').forEach(function (el) { el.min = today; });

  // 予約フォーム：漁業体験を選んだら「1週間前まで」「2〜6名」に切り替え
  var plan = document.getElementById('r-plan');
  if (plan) {
    var dates = [document.getElementById('r-date'), document.getElementById('r-date2')];
    var adult = document.getElementById('r-adult');
    var note = document.querySelector('.js-exp-note');
    var week = new Date(); week.setDate(week.getDate() + 7);
    var weekStr = week.getFullYear() + '-' + String(week.getMonth() + 1).padStart(2, '0') + '-' + String(week.getDate()).padStart(2, '0');
    var slot = document.getElementById('r-slot');
    var slotField = document.querySelector('.js-slot-field');
    var slotNote = document.querySelector('.js-slot-note');
    var applyPlan = function () {
      var opt = plan.options[plan.selectedIndex];
      var exp = !!(opt && opt.getAttribute('data-experience'));
      if (slot) {
        var slots = (opt && opt.getAttribute('data-slots')) || '';
        var prices = ((opt && opt.getAttribute('data-prices')) || '').split('|');
        var keys = ['am_share', 'am_charter', 'pm_share', 'pm_charter'];
        slotField.hidden = exp;
        slot.required = !exp;
        slot.options[0].textContent = opt && opt.value ? '選択してください' : '先に釣り方を選んでください';
        for (var j = 1; j < slot.options.length; j++) {
          var o = slot.options[j], k = o.getAttribute('data-slot'), idx = keys.indexOf(k);
          var ok = slots.indexOf(k) !== -1;
          o.disabled = !ok;
          o.textContent = o.value.replace('仕立', '仕立（貸切）') + (ok && prices[idx] ? '　' + prices[idx].replace('（）', '') : (opt && opt.value && !exp ? '　（設定なし）' : ''));
          if (!ok && o.selected) slot.selectedIndex = 0;
        }
        if (exp) slot.selectedIndex = 0;
        if (slotNote) {
          var sel = slot.options[slot.selectedIndex];
          var isShareAm = sel && sel.getAttribute('data-slot') === 'am_share';
          slotNote.hidden = !isShareAm;
          slotNote.textContent = '午前便は基本的に仕立船での出船です。予約乗合は前日まで乗船者を募集しますが、ご希望に添えない場合もあります。';
        }
      }
      dates.forEach(function (d) { if (d) d.min = exp ? weekStr : today; });
      adult.min = exp ? 2 : 1; adult.max = exp ? 6 : 8;
      if (exp && Number(adult.value) < 2) adult.value = 2;
      if (note) note.hidden = !exp;
    };
    if (/[?&]plan=experience/.test(location.search)) {
      for (var i = 0; i < plan.options.length; i++) { if (plan.options[i].getAttribute('data-experience')) plan.selectedIndex = i; }
    }
    plan.addEventListener('change', applyPlan);
    if (slot) slot.addEventListener('change', applyPlan);
    applyPlan();
  }

  // フォーム送信（ページ遷移せずに送信結果を表示）
  document.querySelectorAll('.js-form').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.action.indexOf('xxxxxxxx') !== -1 || form.action.indexOf('yyyyyyyy') !== -1) {
        status.textContent = '※フォームの送信先が未設定です（_config.yml の forms を設定してください）';
        status.className = 'form-status is-error';
        return;
      }
      button.disabled = true;
      status.textContent = '送信中です…';
      status.className = 'form-status';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('send failed');
        form.reset();
        status.textContent = '送信しました。船長から確認のご連絡をいたしますので、しばらくお待ちください。';
        status.className = 'form-status is-ok';
      }).catch(function () {
        status.textContent = '送信できませんでした。お手数ですがお電話でご連絡ください。';
        status.className = 'form-status is-error';
      }).finally(function () {
        button.disabled = false;
      });
    });
  });
})();
