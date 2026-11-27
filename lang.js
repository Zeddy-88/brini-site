// 주소의 ?lang= (앱이 설정 언어를 넘김) → 저장된 언어 → 기기 언어 순서로 고르고, 버튼으로 바꿀 수 있게
(function () {
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = (param === "en" || param === "ko") ? param
    : saved || ((navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en");
  function apply(l) {
    document.documentElement.setAttribute("data-lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.l === l ? "true" : "false");
    });
  }
  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.dataset.l;
        try { localStorage.setItem("lang", lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();
