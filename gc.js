// Click tracking for GoatCounter. Page views are counted by count.js itself.
// Each tracked click shows up in the GoatCounter dashboard as an event named
// "<site>/<link>", e.g. "tech/cv" or "biz/whatsapp", with where on the page it was clicked as the title.
(function () {
  var site = location.pathname.indexOf('/business/') === 0 ? 'biz' : 'tech';

  function label(a) {
    var href = a.getAttribute('href') || '';
    if (a.dataset.track) return a.dataset.track;
    if (href.indexOf('mailto:') === 0) return 'email';
    if (href.indexOf('tel:') === 0) return 'phone';
    if (href.indexOf('wa.me') !== -1) return 'whatsapp';
    if (href.indexOf('linkedin.com') !== -1) return 'linkedin';
    if (href.indexOf('github.com/YehiaSalem03/') !== -1) return 'github-' + href.split('/').filter(Boolean).pop().toLowerCase();
    if (href.indexOf('github.com') !== -1) return 'github';
    if (/\.pdf($|\?)/i.test(href)) return a.hasAttribute('download') ? 'cv-download' : 'cv-open';
    if (href.indexOf('youtube.com') !== -1 || href.indexOf('youtu.be') !== -1) return 'youtube';
    if (href.indexOf('drive.google.com') !== -1) return 'google-drive';
    if (href.indexOf('rcm-batch-speedup') !== -1) return 'case-study';
    if (href.indexOf('samples/') !== -1) return 'sample-' + href.split('/').pop().replace('.html', '');
    if (href.indexOf('yehiasalem03.github.io') !== -1) return href.indexOf('/business') !== -1 ? 'business-site' : 'technical-site';
    return null; // in-page anchors and anything else aren't tracked
  }

  function where(a) {
    var el = a;
    while (el && el !== document.body) {
      if (el.id) return el.id;
      var tag = el.tagName.toLowerCase();
      if (tag === 'nav' || tag === 'footer' || tag === 'header') return tag;
      el = el.parentElement;
    }
    return 'page';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var name = label(a);
    if (!name || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: site + '/' + name, title: where(a), event: true });
  });
})();
