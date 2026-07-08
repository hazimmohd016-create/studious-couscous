// Bijak Berperibahasa — Aktiviti Interaktif: Kuiz & Permainan Padanan
// Semua data, logik dan markup dijana sendiri (asli, bebas hak cipta).

(function () {
  "use strict";

  var BANK = [
    { peribahasa: "Bagai aur dengan tebing", maksud: "Hubungan yang saling bantu-membantu dan memerlukan antara satu sama lain." },
    { peribahasa: "Berat sama dipikul, ringan sama dijinjing", maksud: "Bekerjasama dalam apa jua keadaan, baik senang mahupun susah." },
    { peribahasa: "Bulat air kerana pembetung, bulat manusia kerana muafakat", maksud: "Sesuatu perkara menjadi baik kerana ada persetujuan bersama." },
    { peribahasa: "Alah bisa, tegal biasa", maksud: "Sesuatu yang sukar akan menjadi mudah jika sering dilakukan atau dilatih." },
    { peribahasa: "Sedikit-sedikit, lama-lama jadi bukit", maksud: "Usaha kecil yang dilakukan secara berterusan akhirnya menjadi besar hasilnya." },
    { peribahasa: "Ke bukit sama didaki, ke lurah sama dituruni", maksud: "Senasib sepenanggungan; sama-sama menghadapi suka dan duka." },
    { peribahasa: "Ringan tulang", maksud: "Sifat rajin dan tidak segan membantu melakukan kerja." },
    { peribahasa: "Bagai katak di bawah tempurung", maksud: "Seseorang yang berpandangan sempit dan kurang pengetahuan." },
    { peribahasa: "Rajin pangkal pandai", maksud: "Seseorang menjadi pandai kerana ketekunan dan kerajinan berusaha." },
    { peribahasa: "Cakap siang pandang-pandang, cakap malam dengar-dengar", maksud: "Berhati-hati dan berfikir dahulu sebelum bercakap." },
    { peribahasa: "Melentur buluh biarlah dari rebungnya", maksud: "Mendidik anak-anak elok dilakukan sejak kecil lagi." },
    { peribahasa: "Buah tangan tidak dijual, buah fikiran tidak dibeli", maksud: "Pandangan dan pendapat yang baik diberi secara ikhlas, bukan kerana ganjaran." }
  ];

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* ==========================================================================
     KUIZ PELBAGAI PILIHAN
     ========================================================================== */
  var quizPanel = document.getElementById("quiz-panel");

  if (quizPanel) {
    var TOTAL_Q = 8;
    var quizItems = shuffle(BANK).slice(0, TOTAL_Q);
    var qIndex = 0;
    var score = 0;
    var answered = false;

    var elQuestion = document.getElementById("quiz-question");
    var elOptions = document.getElementById("quiz-options");
    var elFeedback = document.getElementById("quiz-feedback");
    var elFill = document.getElementById("quiz-progress-fill");
    var elCurrent = document.getElementById("quiz-current");
    var elTotal = document.getElementById("quiz-total");
    var elNextBtn = document.getElementById("quiz-next-btn");
    var elQuizBody = document.getElementById("quiz-body");
    var elQuizResult = document.getElementById("quiz-result");
    var elScoreBig = document.getElementById("quiz-score-big");
    var elScoreMsg = document.getElementById("quiz-score-msg");
    var elRestartBtn = document.getElementById("quiz-restart-btn");

    elTotal.textContent = TOTAL_Q;

    function buildOptions(correctItem) {
      var distractors = shuffle(BANK.filter(function (b) { return b.peribahasa !== correctItem.peribahasa; })).slice(0, 3);
      var options = shuffle(distractors.concat([correctItem]));
      return options;
    }

    function renderQuestion() {
      answered = false;
      var item = quizItems[qIndex];
      elQuestion.textContent = "“" + item.peribahasa + "”";
      elFeedback.textContent = "";
      elFeedback.className = "quiz-feedback";
      elNextBtn.disabled = true;
      elCurrent.textContent = qIndex + 1;
      elFill.style.width = Math.round((qIndex / TOTAL_Q) * 100) + "%";

      var options = buildOptions(item);
      elOptions.innerHTML = "";

      options.forEach(function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = opt.maksud;
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var isCorrect = opt.maksud === item.maksud;

          Array.prototype.forEach.call(elOptions.children, function (child) {
            child.disabled = true;
            if (child.textContent === item.maksud) {
              child.classList.add("correct");
            } else if (child === btn) {
              child.classList.add("incorrect");
            }
          });

          if (isCorrect) {
            score++;
            elFeedback.textContent = "Betul! Anda faham maksud peribahasa ini. ✓";
            elFeedback.classList.add("show-correct");
          } else {
            elFeedback.textContent = "Belum tepat. Maksud sebenar telah ditanda hijau.";
            elFeedback.classList.add("show-incorrect");
          }
          elNextBtn.disabled = false;
        });
        elOptions.appendChild(btn);
      });
    }

    function showResult() {
      elQuizBody.style.display = "none";
      elQuizResult.style.display = "block";
      elFill.style.width = "100%";
      elScoreBig.textContent = score + " / " + TOTAL_Q;
      var pct = score / TOTAL_Q;
      var msg;
      if (pct === 1) msg = "Cemerlang! Anda menguasai semua peribahasa ini. 🏆";
      else if (pct >= 0.7) msg = "Bagus sekali! Sedikit lagi untuk markah penuh. 👍";
      else if (pct >= 0.4) msg = "Usaha yang baik. Cuba semak semula halaman Kandungan Pembelajaran, ya!";
      else msg = "Jangan risau, teruskan berlatih! Lawati halaman Kandungan Pembelajaran dahulu.";
      elScoreMsg.textContent = msg;
    }

    elNextBtn.addEventListener("click", function () {
      qIndex++;
      if (qIndex >= TOTAL_Q) {
        showResult();
      } else {
        renderQuestion();
      }
    });

    elRestartBtn.addEventListener("click", function () {
      quizItems = shuffle(BANK).slice(0, TOTAL_Q);
      qIndex = 0;
      score = 0;
      elQuizBody.style.display = "block";
      elQuizResult.style.display = "none";
      renderQuestion();
    });

    renderQuestion();
  }

  /* ==========================================================================
     PERMAINAN PADANAN
     ========================================================================== */
  var matchWrap = document.getElementById("match-wrap");

  if (matchWrap) {
    var PAIR_COUNT = 6;
    var pairs = shuffle(BANK).slice(0, PAIR_COUNT);

    var colLeft = document.getElementById("match-col-peribahasa");
    var colRight = document.getElementById("match-col-maksud");
    var statusEl = document.getElementById("match-status");
    var resetBtn = document.getElementById("match-reset-btn");

    var selectedLeft = null;
    var matchedCount = 0;

    function buildMatchGame() {
      matchedCount = 0;
      selectedLeft = null;
      colLeft.innerHTML = "";
      colRight.innerHTML = "";
      statusEl.textContent = "0 / " + PAIR_COUNT + " dipadankan — klik satu peribahasa, kemudian klik maksud yang sepadan.";

      var leftOrder = shuffle(pairs);
      var rightOrder = shuffle(pairs);

      leftOrder.forEach(function (item) {
        var div = document.createElement("div");
        div.className = "match-item";
        div.textContent = item.peribahasa;
        div.dataset.key = item.peribahasa;
        div.addEventListener("click", function () {
          if (div.classList.contains("matched")) return;
          Array.prototype.forEach.call(colLeft.children, function (c) { c.classList.remove("selected"); });
          div.classList.add("selected");
          selectedLeft = div;
        });
        colLeft.appendChild(div);
      });

      rightOrder.forEach(function (item) {
        var div = document.createElement("div");
        div.className = "match-item";
        div.textContent = item.maksud;
        div.dataset.key = item.peribahasa;
        div.addEventListener("click", function () {
          if (div.classList.contains("matched") || !selectedLeft) return;
          if (selectedLeft.dataset.key === div.dataset.key) {
            selectedLeft.classList.add("matched");
            div.classList.add("matched");
            selectedLeft.classList.remove("selected");
            selectedLeft = null;
            matchedCount++;
            statusEl.textContent = matchedCount + " / " + PAIR_COUNT + " dipadankan";
            if (matchedCount === PAIR_COUNT) {
              statusEl.textContent = "🎉 Tahniah! Semua " + PAIR_COUNT + " peribahasa berjaya dipadankan.";
            }
          } else {
            div.classList.add("wrong");
            selectedLeft.classList.add("wrong");
            var badLeft = selectedLeft;
            setTimeout(function () {
              div.classList.remove("wrong");
              badLeft.classList.remove("wrong", "selected");
            }, 400);
            selectedLeft = null;
          }
        });
        colRight.appendChild(div);
      });
    }

    resetBtn.addEventListener("click", function () {
      pairs = shuffle(BANK).slice(0, PAIR_COUNT);
      buildMatchGame();
    });

    buildMatchGame();
  }
})();
