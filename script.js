// Theme toggle
(function() {
  var toggle = document.getElementById('theme-toggle');
  var root = document.documentElement;

  var saved = localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  }

  toggle.addEventListener('click', function() {
    var current = root.getAttribute('data-theme');
    var isDark;

    if (current === 'dark') {
      isDark = true;
    } else if (current === 'light') {
      isDark = false;
    } else {
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    var next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();

// Contact form
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  var name = document.getElementById('cf-name').value;
  var email = document.getElementById('cf-email').value;
  var msg = document.getElementById('cf-msg').value;
  var mailto = 'mailto:khushii0711@gmail.com?subject=Portfolio%20Contact%20from%20' +
    encodeURIComponent(name) + '&body=' + encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + msg);
  window.open(mailto, '_blank');
  this.reset();
});
