/* Opening page: frames the app and keeps this device's login. Holds no app data. */
(function () {
  var APP = 'https://script.google.com/macros/s/AKfycbyP9dK4q0DF9naRburSz_n0xf09eE-g8i8DdFpXvy4M3ticLGcJg4ZbwfQWq7urka7I/exec?w=1';
  var KEYS = ['t400', 't400login', '400theme', '400seen', '400look', '400who'];
  var FROM = /^https:\/\/n-[a-z0-9]+-[a-z0-9]+-script\.googleusercontent\.com$/;
  if (window.top !== window.self) return;
  function get(k) { try { return localStorage.getItem('app400:' + k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null) localStorage.removeItem('app400:' + k); else localStorage.setItem('app400:' + k, v); } catch (e) {} }
  function theme() { document.documentElement.classList.toggle('dark', get('400theme') === 'dark'); }
  theme();
  var f = document.createElement('iframe');
  f.title = '400';
  f.allow = 'clipboard-write; web-share; fullscreen; geolocation';
  /* Answer only a window that sits inside our own frame. */
  function ours(w) {
    try { for (var i = 0; w && i < 6; i++) { if (w === f.contentWindow) return true; if (w === w.parent) return false; w = w.parent; } } catch (e) {}
    return false;
  }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !FROM.test(e.origin) || !ours(e.source)) return;
    if (d.t400 === 'get') {
      var v = {};
      KEYS.forEach(function (k) { var x = get(k); if (x !== null) v[k] = x; });
      e.source.postMessage({ t400: 'all', v: v }, e.origin);
    } else if (d.t400 === 'set' && KEYS.indexOf(d.k) >= 0 && (d.v === null || (typeof d.v === 'string' && d.v.length < 50000))) {
      set(d.k, d.v);
      if (d.k === '400theme') theme();
    }
  });
  f.src = APP;
  document.body.appendChild(f);
})();
