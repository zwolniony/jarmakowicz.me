(() => {
  const header = document.querySelector('.top');
  const links = Array.from(document.querySelectorAll('.language-nav a'), (link) => [link, link.getAttribute('href')]);
  function sync() {
    let hash = location.hash;
    try {
      if (!hash || !document.getElementById(decodeURIComponent(hash.slice(1)))) hash = '';
    } catch { hash = ''; }
    for (const [link, route] of links) link.setAttribute('href', route + hash);
  }
  sync();
  window.addEventListener('hashchange', sync);
  window.addEventListener('pageshow', sync);
  if (header && 'ResizeObserver' in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--site-header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    }).observe(header);
  }
})();
