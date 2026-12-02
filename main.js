// 言語の きりかえ（日本語 ⇔ English）。えらんだ 言語は ブラウザに おぼえる。
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("studio-lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "ja").toLowerCase().indexOf("ja") === 0 ? "ja" : "en");
  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
  }
  apply(lang);
  document.querySelector(".lang-toggle").addEventListener("click", function () {
    lang = lang === "ja" ? "en" : "ja";
    apply(lang);
    try { localStorage.setItem("studio-lang", lang); } catch (e) {}
  });

  // ひらいた ときは いつも いちばん 上から。
  // ・ブラウザが 前に 見ていた 位置へ もどすのを とめる
  // ・URL に #sns などが のこって いたら けして、上へ
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
    window.addEventListener("load", function () { window.scrollTo(0, 0); });
  }

  // のれん（ページ内の リンク）は URL に # を のこさず、なめらかに うごく
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#" || href.length < 2) return; // メールの リンク などは そのまま
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });

  // メールアドレスは ここで 組み立てる（ページの 文字から 自動で 集められにくく する）
  var user = "senjumonogatari", host = "gmail.com";
  var a = document.getElementById("mail-link");
  if (a) { a.href = "mailto:" + user + "@" + host; a.textContent = user + "@" + host; }

  // 画面写真を クリックで 大きく
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.innerHTML = "<img alt=''>";
  document.body.appendChild(box);
  document.querySelectorAll(".shots img").forEach(function (img) {
    img.addEventListener("click", function () {
      box.querySelector("img").src = img.src;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", function () { box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("open"); });
})();
