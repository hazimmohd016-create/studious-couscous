// Bijak Berperibahasa — skrip teras (navigasi, sebutan audio, tarikh footer)

document.addEventListener("DOMContentLoaded", function () {
  // ---- Menu mudah alih (hamburger) ----
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Tandakan pautan nav aktif mengikut halaman semasa ----
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // ---- Butang "Dengar Sebutan" (Web Speech API) ----
  var speakButtons = document.querySelectorAll(".speak-btn");
  var speechSupported = "speechSynthesis" in window;

  speakButtons.forEach(function (btn) {
    if (!speechSupported) {
      btn.disabled = true;
      btn.title = "Pelayar ini tidak menyokong sebutan audio";
      return;
    }
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-text") || "";
      if (!text) return;
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ms-MY";
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    });
  });

  // ---- Tahun automatik pada footer ----
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
