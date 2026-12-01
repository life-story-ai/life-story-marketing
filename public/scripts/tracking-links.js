(function () {
  // Passes the visit's source on to checkout links on app.life-story.ai, so
  // the app can attribute the sale. The address bar is never touched:
  // rewriting it with an invented utm_source made analytics report these
  // visits as "Unassigned".
  //
  // - Real campaign parameters and click ids in the landing URL win, and
  //   replace any earlier attribution of the visit.
  // - Otherwise, on the first page of the visit, the source is the referrer's
  //   host ("Direct" without a referrer, or when it is our own site), sent to
  //   the app as utm_source.
  // Kept in sessionStorage so later pages of the same visit keep it.
  var KEYS = ['gclid', 'ttclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var STORAGE_KEY = 'life-story:attribution';
  var params = new URLSearchParams(window.location.search);

  function read() {
    try {
      return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null');
    } catch (error) {
      return null;
    }
  }

  function save(values) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (error) {}
  }

  function referrerSource() {
    if (!document.referrer) return 'Direct';
    try {
      var host = new URL(document.referrer).hostname;
      return host === 'life-story.ai' || /\.life-story\.ai$/.test(host) ? 'Direct' : host;
    } catch (error) {
      return 'Direct';
    }
  }

  var fromUrl = {};
  KEYS.forEach(function (key) {
    var value = params.get(key);
    if (value) fromUrl[key] = value;
  });

  var values = read();
  if (Object.keys(fromUrl).length) {
    values = fromUrl;
    save(values);
  } else if (!values) {
    values = { utm_source: referrerSource() };
    save(values);
  }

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
