(function () {
  // Passes the visit's source on to checkout links on app.life-story.ai, so
  // the app can attribute the sale. The address bar is never touched:
  // rewriting it with an invented utm_source made analytics report these
  // visits as "Unassigned".
  //
  // - Real campaign parameters and click ids in the landing URL win, and
  //   replace any earlier attribution of the visit.
  // - utm_source, when the URL has none (no parameters at all, or only a
  //   click id such as gclid): the ?ref= value if any, else the referrer's
  //   host, else "Direct". A referrer from our own site (e.g. after a
  //   redirect page, which records the source itself) keeps the source
  //   already recorded for the visit.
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

  function referrerHost() {
    try {
      return document.referrer ? new URL(document.referrer).hostname : '';
    } catch (error) {
      return '';
    }
  }

  function isOwnHost(host) {
    return host === window.location.hostname || host === 'life-story.ai' || /\.life-story\.ai$/.test(host);
  }

  var host = referrerHost();
  // Coming from another page of our own site (including a redirect page).
  var internal = Boolean(host) && isOwnHost(host);

  function fallbackSource(stored, ref) {
    if (ref) return ref;
    if (internal) return (stored && stored.utm_source) || 'Direct';
    return host || 'Direct';
  }

  var fromUrl = {};
  KEYS.forEach(function (key) {
    var value = params.get(key);
    if (value) fromUrl[key] = value;
  });

  var stored = read();
  // Within the visit (internal referrer), ?ref= does not override a source already recorded.
  var ref = params.get('ref') && !(internal && stored && stored.utm_source) ? params.get('ref') : '';
  var values = stored;
  if (Object.keys(fromUrl).length || ref) {
    // Within the visit, URL values are merged over the stored ones (a later
    // ?gclid= alone keeps utm_medium/utm_campaign); a new landing replaces them.
    values = internal && stored ? Object.assign({}, stored, fromUrl) : fromUrl;
    if (!values.utm_source) values.utm_source = fallbackSource(stored, ref);
    save(values);
  } else if (!values) {
    values = { utm_source: fallbackSource(null, '') };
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
