// Mobile nav menu: open and close the collapsed navbar.
document.addEventListener('DOMContentLoaded', function () {
  var toggler = document.querySelector('.navbar-toggler');
  var menu = document.getElementById('navbarNav');
  if (!toggler || !menu) return;

  toggler.addEventListener('click', function () {
    var open = menu.classList.toggle('show');
    toggler.classList.toggle('collapsed', !open);
    toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
