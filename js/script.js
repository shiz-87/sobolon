// ハンバーガーアイコンを押した時の動き
document
  .querySelector("#js-drawer-icon")
  .addEventListener("click", function (e) {
    document.querySelector("#js-drawer-icon").classList.toggle("is-checked");
    document.querySelector("#js-drawer-content").classList.toggle("is-checked");
  });

// スムーススクロール
document
  .querySelectorAll('#js-drawer-content a[href^="#"]')
  .forEach(function (link) {
    link.addEventListener("click", function (e) {
      document.querySelector("#js-drawer-icon").classList.remove("is-checked");
      document
        .querySelector("#js-drawer-content")
        .classList.remove("is-checked");
    });
  });
