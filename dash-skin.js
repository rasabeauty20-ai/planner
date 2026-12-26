/* Dashboard look for the planner: turns the look on or off, per device.
   It only changes how things look. It never reads or writes the planner's saved data ("rt-state"). */
(function () {
  if (window.__dashSkin) return;
  window.__dashSkin = 1;
  var KEY = "rt-skin";            // "dash" = new look, "classic" = the original look
  var root = document.documentElement;

  function get() {
    try { return localStorage.getItem(KEY) === "classic" ? "classic" : "dash"; } catch (e) { return "dash"; }
  }
  function isDark() {
    var t = root.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  }
  function apply() {
    var on = get() === "dash";
    if (on) root.dataset.skin = "dash"; else delete root.dataset.skin;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) {
      if (!m.dataset.orig) m.dataset.orig = m.content;
      m.content = on ? (isDark() ? "#0D0E12" : "#ECEEF1") : m.dataset.orig;
    }
    var b = document.getElementById("dashSkinBtn");
    if (b) b.textContent = on ? "شكل جديد" : "شكل أصلي";
    study();
  }
  apply(); // before first paint, so the page does not flash the other look

  /* The study section lives in its own frame; give it the same colours while the new look is on. */
  var DF = 'html:root{--p-bg1:#ECEEF1;--p-bg2:#E4E7EC;--p-card:#FFFFFF;--p-card2:#FBFBFD;--p-ln:rgba(20,24,34,.1);--p-ln2:rgba(20,24,34,.2);--p-ink:#15171C;--p-mu:#555B67}' +
    'html[data-pm="dark"]:root{--p-bg1:#0D0E12;--p-bg2:#15171D;--p-card:#1C1E25;--p-card2:#23262F;--p-ln:rgba(255,255,255,.1);--p-ln2:rgba(255,255,255,.2);--p-ink:#F3F4F7;--p-mu:#A6ABB8}' +
    "body,button,input,textarea,select{font-family:'Dash Plex','IBM Plex Sans Arabic','Readex Pro',system-ui,sans-serif!important}";
  function faces() {
    var out = "", base = location.href.replace(/[^/]*$/, "");
    [400, 500, 600, 700].forEach(function (w) {
      out += "@font-face{font-family:'Dash Plex';font-weight:" + w + ";font-display:swap;src:url(" + base + "dash-font-ar-" + w + ".woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC}" +
             "@font-face{font-family:'Dash Plex';font-weight:" + w + ";font-display:swap;src:url(" + base + "dash-font-la-" + w + ".woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}";
    });
    return out;
  }
  function study() {
    var f = document.getElementById("dfFrame");
    if (!f) return;
    var put = function () {
      try {
        var d = f.contentDocument;
        if (!d || !d.head) return;
        var s = d.getElementById("dash-skin-df");
        if (get() === "dash") {
          if (!s) { s = d.createElement("style"); s.id = "dash-skin-df"; d.head.appendChild(s); }
          s.textContent = faces() + DF;
        } else if (s) s.remove();
      } catch (e) {}
    };
    put();
    if (!f.__dashHooked) { f.__dashHooked = 1; f.addEventListener("load", put); }
    setTimeout(put, 300); setTimeout(put, 900);
  }

  function boot() {
    var hr = document.querySelector("header .hr");
    if (hr && !document.getElementById("dashSkinBtn")) {
      var b = document.createElement("button");
      b.id = "dashSkinBtn";
      b.type = "button";
      b.title = "بدّل بين الشكل الجديد والشكل الأصلي";
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        try { localStorage.setItem(KEY, get() === "dash" ? "classic" : "dash"); } catch (x) {}
        apply();
      });
      hr.insertBefore(b, hr.firstChild);
    }
    /* Tell the styles which section is open (the mountain header belongs to "today" only). */
    var nav = document.getElementById("nav");
    var mark = function () {
      var on = nav && nav.querySelector("button.on");
      root.dataset.tab = on ? on.dataset.v : "";
      if (on && nav.scrollWidth > nav.clientWidth + 4) { var r = on.getBoundingClientRect(), n = nav.getBoundingClientRect(); if (r.left < n.left + 8 || r.right > n.right - 8) nav.scrollLeft += (r.left + r.width / 2) - (n.left + n.width / 2); }
      study();
      var m = document.querySelector('meta[name="theme-color"]');
      if (m && get() === "dash") m.content = isDark() ? "#0D0E12" : "#ECEEF1";
    };
    if (nav) { new MutationObserver(mark).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }); mark(); }
    apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
