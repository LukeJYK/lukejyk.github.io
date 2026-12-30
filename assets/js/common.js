document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav menu: open and close the collapsed navbar.
  var toggler = document.querySelector('.navbar-toggler');
  var menu = document.getElementById('navbarNav');
  if (toggler && menu) {
    toggler.addEventListener('click', function () {
      var open = menu.classList.toggle('show');
      toggler.classList.toggle('collapsed', !open);
      toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Light/dark mode. The inline script in <head> sets the starting theme
  // (saved choice, else the system setting) before the page paints.
  var root = document.documentElement;
  var themeButton = document.getElementById('light-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeButton) {
      var label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeButton.setAttribute('aria-label', label);
      themeButton.setAttribute('title', label);
    }
  }

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // BibTeX: each "bib" button shows the entry below it and copies it.
  document.querySelectorAll('.bib-button').forEach(function (button) {
    var entry = button.closest('.pub-body') && button.closest('.pub-body').querySelector('pre.bibtex');
    if (!entry) return;
    button.addEventListener('click', function () {
      var opening = entry.hidden;
      entry.hidden = !opening;
      button.setAttribute('aria-expanded', opening ? 'true' : 'false');
      if (!opening || !navigator.clipboard) return;
      navigator.clipboard.writeText(entry.textContent).then(function () {
        button.textContent = 'copied \u2713';
        button.classList.add('copied');
        setTimeout(function () {
          button.textContent = 'bib';
          button.classList.remove('copied');
        }, 1500);
      }, function () { /* Copy blocked: the entry is still shown to copy by hand. */ });
    });
  });

  // Email: the page shows "name [at] domain" to deter scrapers; the copy
  // button puts the real address on the clipboard. If copying is blocked,
  // it shows the real address instead so it can be selected by hand.
  var copyEmail = document.querySelector('.copy-email');
  if (copyEmail) {
    copyEmail.addEventListener('click', function () {
      var address = copyEmail.getAttribute('data-user') + '@' + copyEmail.getAttribute('data-domain');
      var showAddress = function () {
        var text = document.querySelector('.email-text');
        if (text) text.textContent = address;
      };
      if (!navigator.clipboard) { showAddress(); return; }
      navigator.clipboard.writeText(address).then(function () {
        copyEmail.textContent = 'copied \u2713';
        copyEmail.classList.add('copied');
        setTimeout(function () {
          copyEmail.textContent = 'copy';
          copyEmail.classList.remove('copied');
        }, 1500);
      }, showAddress);
    });
  }

  // Follow the system setting until the visitor picks a theme themselves.
  if (window.matchMedia) {
    var query = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var saved = savedTheme();
      if (saved !== 'dark' && saved !== 'light') applyTheme(e.matches ? 'dark' : 'light');
    };
    if (query.addEventListener) query.addEventListener('change', onChange);
    else if (query.addListener) query.addListener(onChange);
  }
});
