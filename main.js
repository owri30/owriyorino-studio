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
