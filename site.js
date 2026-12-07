(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  // Share / copy link (no server, no forms)
  var status = document.querySelector('.copy-status');
  function say(msg) { if (status) status.textContent = msg; }
  function copyUrl() {
    var url = window.location.href.split('#')[0];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(url).then(function () { say('Link copied.'); }, function () { say(url); });
    }
    say(url);
    return Promise.resolve();
  }
  var share = document.querySelector('[data-share]');
  if (share) {
    share.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: document.title, url: window.location.href.split('#')[0] }).catch(function () {});
      } else {
        copyUrl();
      }
    });
  }
  var copy = document.querySelector('[data-copy-link]');
  if (copy) copy.addEventListener('click', copyUrl);
})();
