/* Streambox Kino TV widget — launcher (TV_WIDGET_20261124). ES5.
   The widget itself is only this page: it checks that the site answers and opens its TV mode, so the interface is
   updated on the server and the TV never needs a new package. Back on the TV page returns here to leave. */
(function () {
  "use strict";
  var w = window, d = document, target = String(w.SBX_TARGET || "");
  var origin = target.replace(/^(https?:\/\/[^\/]+).*$/, "$1");
  var status = d.getElementById("status"), buttons = d.getElementById("buttons");
  var open = d.getElementById("open"), quit = d.getElementById("quit"), focused = open, busy = false;
  function say(t) { status.innerHTML = ""; status.appendChild(d.createTextNode(t)); }
  function mark() { open.className = "btn" + (focused === open ? " on" : ""); quit.className = "btn" + (focused === quit ? " on" : ""); }
  function menu(text) { busy = false; say(text); buttons.style.visibility = "visible"; mark(); }
  function leave() {
    try { if (w.tizen && w.tizen.application) { w.tizen.application.getCurrentApplication().exit(); return; } } catch (e) {}
    try { if (w.SBX_ORSAY && w.SBX_ORSAY.sendReturnEvent) { w.SBX_ORSAY.sendReturnEvent(); return; } } catch (e1) {}
    try { w.close(); } catch (e3) {}
  }
  function go() {
    if (busy) return;
    busy = true; buttons.style.visibility = "hidden"; say("Відкриваємо каталог…");
    var img = new Image(), done = false;
    var timer = setTimeout(function () { finish(false); }, 15000);
    function finish(ok) {
      if (done) return; done = true; clearTimeout(timer);
      if (ok) { try { w.name = "sbx-open"; } catch (e) {} w.location.href = target; }
      else menu("Немає зв'язку із сайтом. Перевірте інтернет і дату на телевізорі.");
    }
    img.onload = function () { finish(true); }; img.onerror = function () { finish(false); };
    img.src = origin + "/assets/kino-app-logo.png?t=" + new Date().getTime();
  }
  function returned() { // Back from the TV page
    if (w.name === "sbx-exit") { w.name = ""; leave(); return; }
    w.name = ""; focused = open; menu("");
  }
  d.addEventListener("keydown", function (e) {
    e = e || w.event; var c = e.keyCode || e.which || 0;
    var back = c === 461 || c === 10009 || c === 27 || c === 8 || c === 88, ok = c === 13 || c === 29443, arrow = (c >= 37 && c <= 40) || c === 4 || c === 5 || c === 29460 || c === 29461;
    if (!back && !ok && !arrow) return;
    if (e.preventDefault) e.preventDefault();
    if (busy) return;
    if (back) leave();
    else if (arrow) { focused = focused === open ? quit : open; mark(); }
    else if (focused === quit) leave(); else go();
  }, false);
  open.onclick = function () { focused = open; mark(); go(); };
  quit.onclick = function () { leave(); };
  w.addEventListener("pageshow", function (e) { if (e && e.persisted) returned(); }, false);
  if (w.SBX_ORSAY && w.SBX_ORSAY.sendReadyEvent) { try { w.SBX_ORSAY.sendReadyEvent(); } catch (e) {} }
  if (w.name === "sbx-open" || w.name === "sbx-exit") returned(); else go();
})();
