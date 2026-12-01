(function () {
  // Passes real campaign parameters (UTM and click ids) from the landing URL on
  // to checkout links on app.life-story.ai, so the app can attribute the sale.
  // The address bar is left untouched: inventing a utm_source here used to make
  // analytics report these visits as "Unassigned". Values are kept in
  // sessionStorage so they survive navigation between pages of the site.
  var KEYS = ['gclid', 'ttclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var STORAGE_KEY = 'life-story:attribution';
  var params = new URLSearchParams(window.location.search);
  var values = {};

  try {
    values = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (error) {
    values = {};
  }

  var fromUrl = {};
  KEYS.forEach(function (key) {
    var value = params.get(key);
    if (value) fromUrl[key] = value;
  });

  // A new landing with its own parameters replaces the previous attribution.
  if (Object.keys(fromUrl).length) {
    values = fromUrl;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (error) {}
  }

  if (!Object.keys(values).length) return;

  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    try {
      var url = new URL(href, window.location.origin);
      if (url.hostname !== 'app.life-story.ai') return;
      Object.keys(values).forEach(function (key) {
        url.searchParams.set(key, values[key]);
      });
      link.setAttribute('href', url.toString());
    } catch (error) {}
  });
})();
