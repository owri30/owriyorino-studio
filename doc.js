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
  // メールアドレスは ここで 組み立てる（自動収集よけ）
  var user = "senjumonogatari", host = "gmail.com";
  document.querySelectorAll(".mail-link").forEach(function (a) {
    a.href = "mailto:" + user + "@" + host;
    a.textContent = user + "@" + host;
  });
})();
