(function () {
  var p = new URLSearchParams(location.search);
  var m = location.pathname.replace(/\/+$/, '').match(/([A-Za-z0-9_-]{11})$/);
  var id = window.VIDEO_ID || p.get('v') || (m && m[1]) || '';
  var t = p.get('t') || '';
  var web = document.getElementById('web');
  var btn = document.getElementById('open');
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) { location.replace('/'); return; }
  var img = document.getElementById('thumb');
  if (img && !img.getAttribute('src')) img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  var q = 'watch?v=' + id + (/^\d+s?$/.test(t) ? '&t=' + t : '');
  var webUrl = 'https://www.youtube.com/' + q;
  web.href = webUrl;
  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var appUrl = webUrl;
  if (android) appUrl = 'intent://www.youtube.com/' + q + '#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=' + encodeURIComponent(webUrl) + ';end';
  else if (ios) appUrl = 'youtube://www.youtube.com/' + q;
  btn.href = appUrl;
  if (!android && !ios) { location.replace(webUrl); return; }
  var left = false;
  document.addEventListener('visibilitychange', function () { if (document.hidden) left = true; });
  window.addEventListener('pagehide', function () { left = true; });
  location.href = appUrl;
  setTimeout(function () { if (!left && !document.hidden) location.replace(webUrl); }, 2500);
})();
