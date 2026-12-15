// プライバシーポリシー・サポートの ページ（2026-12-05）
// ことば：?lang=en / ?lang=ja が あれば それ（App Store の 英語ページから とぶ とき）→ ホームで えらんだ もの → ブラウザの ことば
(function () {
  var root = document.documentElement;
  var q = (location.search.match(/[?&]lang=(ja|en)/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem("studio-lang"); } catch (e) {}
  var lang = q || saved || ((navigator.language || "ja").toLowerCase().indexOf("ja") === 0 ? "ja" : "en");
  function apply(l) { root.setAttribute("data-lang", l); root.setAttribute("lang", l); }
  apply(lang);
  var toggle = document.querySelector(".lang-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    lang = lang === "ja" ? "en" : "ja";
    apply(lang);
    try { localStorage.setItem("studio-lang", lang); } catch (e) {}
  });
  // プライバシーポリシー だけ 10ことば（2026-12-15）。?lang= は ゲームの ことばの 名前（pt_BR・zh_CN）でも よい
  var picker = document.querySelector(".doc-select");
  if (picker) {
    var codes = Array.prototype.map.call(picker.options, function (o) { return o.value; });
    var find = function (v) {
      v = (v || "").replace("_", "-").toLowerCase();
      return codes.filter(function (c) { return c.toLowerCase() === v; })[0]
        || codes.filter(function (c) { return v && c.slice(0, 2).toLowerCase() === v.slice(0, 2); })[0];
    };
    var show = function (c) {
      picker.value = c;
      root.setAttribute("data-doc-lang", c);
      apply(c === "ja" ? "ja" : "en");
      root.setAttribute("lang", c);
    };
    show(find((location.search.match(/[?&]lang=([\w-]+)/) || [])[1]) || find(saved) || find(navigator.language) || "en");
    picker.addEventListener("change", function () {
      show(picker.value);
      try { localStorage.setItem("studio-lang", picker.value === "ja" ? "ja" : "en"); } catch (e) {}
    });
  }
  // メールアドレスは ここで 組み立てる（自動収集よけ）
  var user = "senjumonogatari", host = "gmail.com";
  document.querySelectorAll(".mail-link").forEach(function (a) {
    a.href = "mailto:" + user + "@" + host;
    a.textContent = user + "@" + host;
  });
})();
