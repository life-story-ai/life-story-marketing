(function () {
  document.querySelectorAll('.js-language-picker').forEach((picker) => {
    const trigger = picker.querySelector('.js-language-trigger');
    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      picker.classList.toggle('open');
    });
    picker.addEventListener('click', (event) => event.stopPropagation());
  });

  // The home page opens in the chosen language next time (HomeLanguageRedirect.astro).
  document.querySelectorAll('.js-language-picker a[hreflang], .drawerLanguages a[hreflang]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        window.localStorage.setItem('life-story:language', link.hreflang.slice(0, 2));
      } catch (error) {}
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.js-language-picker.open').forEach((picker) => picker.classList.remove('open'));
  });
})();
