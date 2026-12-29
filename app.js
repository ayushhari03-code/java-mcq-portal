(() => {
  "use strict";

  // ==================== DOM ELEMENTS ====================
  const views = {
    setup: document.getElementById("setup-view"),
    instructions: document.getElementById("instructions-view"),
    exam: document.getElementById("exam-view"),
    result: document.getElementById("result-view")
  };

  // Setup controls
  const setupForm = document.getElementById("setup-form");
  const candidateNameInput = document.getElementById("candidate-name");
  const syllabusSelect = document.getElementById("syllabus-select");
  const topicSelect = document.getElementById("topic-select");
  const questionCountSelect = document.getElementById("question-count");
  const timerModeSelect = document.getElementById("timer-mode");
  const timeLimitSelect = document.getElementById("time-limit");
  const markingSelect = document.getElementById("marking-scheme");
  const shuffleSelect = document.getElementById("shuffle-toggle");

  // Instructions controls
  const instTotalQ = document.getElementById("inst-total-q");
  const instTotalTime = document.getElementById("inst-total-time");
  const instMarking = document.getElementById("inst-marking");
  const instTimerNote = document.getElementById("inst-timer-note");
  const agreeCheckbox = document.getElementById("agree-checkbox");
  const startExamBtn = document.getElementById("start-exam-btn");
  const backToSetupBtn = document.getElementById("back-to-setup-btn");

  // Exam header & timers
  const examBannerTitle = document.getElementById("exam-banner-title");
  const examBannerSub = document.getElementById("exam-banner-sub");
  const overallTimerBox = document.getElementById("overall-timer-box");
  const overallTimerEl = document.getElementById("overall-timer");
  const questionTimerBox = document.getElementById("question-timer-box");
  const qTimerLabel = document.getElementById("q-timer-label");
  const questionTimerEl = document.getElementById("question-timer");
  const openQPaperBtn = document.getElementById("open-qpaper-btn");
  const openInstModalBtn = document.getElementById("open-inst-modal-btn");

  // Exam question panel
  const sectionTabsEl = document.getElementById("section-tabs");
  const qCurrentNumEl = document.getElementById("q-current-num");
  const qSyllabusTagEl = document.getElementById("q-syllabus-tag");
  const qTopicTagEl = document.getElementById("q-topic-tag");
  const qMarkingBadgeEl = document.getElementById("q-marking-badge");
  const questionTextEl = document.getElementById("question-text");
  const questionCodeWrap = document.getElementById("question-code-wrap");
  const questionCodeEl = document.getElementById("question-code");
  const optionsContainer = document.getElementById("options-container");

  // Action buttons
  const saveNextBtn = document.getElementById("save-next-btn");
  const clearBtn = document.getElementById("clear-btn");
  const saveMarkBtn = document.getElementById("save-mark-btn");
  const markNextBtn = document.getElementById("mark-next-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitExamBtn = document.getElementById("submit-exam-btn");

  // Palette
  const candidateAvatarEl = document.getElementById("candidate-avatar");
  const paletteCandidateNameEl = document.getElementById("palette-candidate-name");
  const paletteSyllabusLabelEl = document.getElementById("palette-syllabus-label");
  const paletteGridEl = document.getElementById("palette-grid");
  const countAnsweredEl = document.getElementById("count-answered");
  const countNotAnsweredEl = document.getElementById("count-not-answered");
  const countNotVisitedEl = document.getElementById("count-not-visited");
  const countMarkedEl = document.getElementById("count-marked");
  const countAnsMarkedEl = document.getElementById("count-answered-marked");

  // Modals
  const submitModal = document.getElementById("submit-modal");
  const cancelSubmitBtn = document.getElementById("cancel-submit-btn");
  const confirmSubmitBtn = document.getElementById("confirm-submit-btn");
  const infoModal = document.getElementById("info-modal");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalBody = document.getElementById("info-modal-body");
  const closeInfoModalBtn = document.getElementById("close-info-modal-btn");

  // Result view
  const resultSubtitle = document.getElementById("result-subtitle");
  const resScore = document.getElementById("res-score");
  const resPercentage = document.getElementById("res-percentage");
  const resCorrect = document.getElementById("res-correct");
  const resAccuracy = document.getElementById("res-accuracy");
  const resWrong = document.getElementById("res-wrong");
  const resNegative = document.getElementById("res-negative");
  const resUnattempted = document.getElementById("res-unattempted");
  const resTimeTaken = document.getElementById("res-time-taken");
  const topicBreakdownEl = document.getElementById("topic-breakdown");
  const reviewFiltersEl = document.getElementById("review-filters");
  const reviewListEl = document.getElementById("review-list");
  const retakeSameBtn = document.getElementById("retake-same-btn");
  const newTestBtn = document.getElementById("new-test-btn");

  // ==================== EXAM STATE ====================
  let config = null;
  let examQuestions = [];
  let states = []; // { status, savedOption, draftOption, timeSpent, qRemaining }
  let currentIndex = 0;
  let activeSection = "all";
  let overallSecondsLeft = 0;
  let totalExamSeconds = 0;
  let timerInterval = null;
  let examFinished = false;

  // ==================== HELPERS ====================
  function showView(name) {
    Object.values(views).forEach(v => v.classList.remove("active"));
    views[name].classList.add("active");
    window.scrollTo(0, 0);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    const pad = n => String(n).padStart(2, "0");
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ==================== SETUP & TOPIC FILTER ====================
  function populateTopics() {
    const syl = syllabusSelect.value;
    const filtered = syl === "all"
      ? QUESTION_BANK
      : QUESTION_BANK.filter(q => q.syllabus === syl);
    const topics = [...new Set(filtered.map(q => q.topic))].sort();

    topicSelect.innerHTML = `<option value="all">All Topics (${filtered.length} Qs)</option>`;
    topics.forEach(topic => {
      const count = filtered.filter(q => q.topic === topic).length;
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = `${topic} (${count})`;
      topicSelect.appendChild(opt);
    });
  }

  syllabusSelect.addEventListener("change", populateTopics);
  populateTopics();

  setupForm.addEventListener("submit", e => {
    e.preventDefault();
    const candidateName = candidateNameInput.value.trim() || "Student";
    const syllabus = syllabusSelect.value;
    const topic = topicSelect.value;
    const requestedCount = parseInt(questionCountSelect.value, 10);
    const timerMode = timerModeSelect.value;
    const secPerQuestion = parseInt(timeLimitSelect.value, 10);
    const marking = markingSelect.value;
    const shuffle = shuffleSelect.value === "yes";

    let pool = QUESTION_BANK.filter(q => {
      const matchSyl = syllabus === "all" || q.syllabus === syllabus;
      const matchTopic = topic === "all" || q.topic === topic;
      return matchSyl && matchTopic;
    });

    if (shuffle) {
      pool = shuffleArray(pool);
    }

    const selectedQuestions = pool.slice(0, Math.min(requestedCount, pool.length));
    if (selectedQuestions.length === 0) {
      alert("No questions match the selected filter.");
      return;
    }

    const marksRight = marking === "nta" ? 4 : 1;
    const marksWrong = marking === "nta" ? -1 : 0;

    config = {
      candidateName,
      syllabus,
      topic,
      timerMode,
      secPerQuestion,
      marksRight,
      marksWrong,
      shuffle,
      questionCount: selectedQuestions.length
    };

    examQuestions = selectedQuestions;
    totalExamSeconds = examQuestions.length * secPerQuestion;

    // Populate instructions view
    instTotalQ.textContent = examQuestions.length;
    instTotalTime.textContent = formatTime(totalExamSeconds);
    instMarking.textContent = `+${marksRight} / ${marksWrong}`;
    instTimerNote.textContent =
      timerMode === "per-question"
        ? `Per-Question Timed Mode is ON (${secPerQuestion}s per question). When a question's timer expires, the portal automatically advances to the next question.`
        : "When the overall exam timer reaches zero, the examination will end by itself and your responses will be submitted automatically.";

    agreeCheckbox.checked = false;
    startExamBtn.disabled = true;
    showView("instructions");
  });

  backToSetupBtn.addEventListener("click", () => showView("setup"));
  agreeCheckbox.addEventListener("change", () => {
    startExamBtn.disabled = !agreeCheckbox.checked;
  });

  // ==================== START & RENDER EXAM ====================
  startExamBtn.addEventListener("click", startExam);

  function startExam() {
    examFinished = false;
    currentIndex = 0;
    activeSection = "all";
    overallSecondsLeft = totalExamSeconds;

    states = examQuestions.map(() => ({
      status: "not-visited",
      savedOption: null,
      draftOption: null,
      timeSpent: 0,
      qRemaining: config.secPerQuestion
    }));

    // Header & Palette setup
    const sylLabel =
      config.syllabus === "all"
        ? "ICSE & Kerala Combined"
        : config.syllabus === "icse"
        ? "ICSE Computer Applications"
        : "Kerala SCERT Java";

    examBannerTitle.textContent = `Java Mock Test — ${sylLabel}`;
    examBannerSub.textContent = `Candidate: ${config.candidateName}`;
    paletteCandidateNameEl.textContent = config.candidateName;
    paletteSyllabusLabelEl.textContent = sylLabel;
    candidateAvatarEl.textContent = config.candidateName.charAt(0).toUpperCase();
    qMarkingBadgeEl.textContent = `Marks: +${config.marksRight} | Negative: ${config.marksWrong}`;

    qTimerLabel.textContent = config.timerMode === "per-question" ? "Q. Time Left" : "Q. Time";

    buildSectionTabs();
    buildPalette();
    visitQuestion(0);
    startTimers();
    showView("exam");
  }

  function buildSectionTabs() {
    const hasIcse = examQuestions.some(q => q.syllabus === "icse");
    const hasKerala = examQuestions.some(q => q.syllabus === "kerala");
    const tabs = [{ key: "all", label: `All (${examQuestions.length})` }];
    if (hasIcse) {
      tabs.push({ key: "icse", label: `ICSE Java (${examQuestions.filter(q => q.syllabus === "icse").length})` });
    }
    if (hasKerala) {
      tabs.push({ key: "kerala", label: `Kerala Java (${examQuestions.filter(q => q.syllabus === "kerala").length})` });
    }

    sectionTabsEl.innerHTML = "";
    tabs.forEach(t => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `section-tab ${t.key === activeSection ? "active" : ""}`;
      btn.textContent = t.label;
      btn.addEventListener("click", () => {
        activeSection = t.key;
        document.querySelectorAll(".section-tab").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        // Jump to first question in that section if current isn't in it
        if (activeSection !== "all" && examQuestions[currentIndex].syllabus !== activeSection) {
          const firstIdx = examQuestions.findIndex(q => q.syllabus === activeSection);
          if (firstIdx !== -1) visitQuestion(firstIdx);
        }
        renderPalette();
      });
      sectionTabsEl.appendChild(btn);
    });
  }

  function buildPalette() {
    paletteGridEl.innerHTML = "";
    examQuestions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-badge palette-btn status-not-visited";
      btn.textContent = idx + 1;
      btn.addEventListener("click", () => visitQuestion(idx));
      paletteGridEl.appendChild(btn);
    });
  }

  function visitQuestion(index) {
    currentIndex = index;
    const st = states[index];
    if (st.status === "not-visited") {
      st.status = "not-answered";
    }
    st.draftOption = st.savedOption;
    renderCurrentQuestion();
    renderPalette();
    updateTimerDisplays();
  }

  function renderCurrentQuestion() {
    const q = examQuestions[currentIndex];
    const st = states[currentIndex];

    qCurrentNumEl.textContent = currentIndex + 1;
    qSyllabusTagEl.textContent = q.syllabus === "icse" ? "ICSE" : "Kerala SCERT";
    qTopicTagEl.textContent = q.topic;
    questionTextEl.textContent = q.question;

    if (q.code) {
      questionCodeWrap.classList.remove("hidden");
      questionCodeEl.textContent = q.code;
    } else {
      questionCodeWrap.classList.add("hidden");
      questionCodeEl.textContent = "";
    }

    const keys = ["A", "B", "C", "D"];
    optionsContainer.innerHTML = "";
    q.options.forEach((optText, optIdx) => {
      const label = document.createElement("label");
      label.className = `option-item ${st.draftOption === optIdx ? "selected" : ""}`;

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "mcq-option";
      radio.value = optIdx;
      radio.checked = st.draftOption === optIdx;
      radio.addEventListener("change", () => {
        st.draftOption = optIdx;
        document.querySelectorAll(".option-item").forEach(el => el.classList.remove("selected"));
        label.classList.add("selected");
      });

      const keySpan = document.createElement("span");
      keySpan.className = "option-label-key";
      keySpan.textContent = `(${keys[optIdx]})`;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optText;

      label.appendChild(radio);
      label.appendChild(keySpan);
      label.appendChild(textSpan);
      optionsContainer.appendChild(label);
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === examQuestions.length - 1;
  }

  function renderPalette() {
    const counts = {
      answered: 0,
      "not-answered": 0,
      "not-visited": 0,
      marked: 0,
      "answered-marked": 0
    };

    const buttons = paletteGridEl.querySelectorAll(".palette-btn");
    states.forEach((st, idx) => {
      counts[st.status]++;
      const btn = buttons[idx];
      btn.className = `q-badge palette-btn status-${st.status} ${idx === currentIndex ? "current-q" : ""}`;
      if (activeSection !== "all" && examQuestions[idx].syllabus !== activeSection) {
        btn.style.opacity = "0.35";
      } else {
        btn.style.opacity = "1";
      }
    });

    countAnsweredEl.textContent = counts.answered;
    countNotAnsweredEl.textContent = counts["not-answered"];
    countNotVisitedEl.textContent = counts["not-visited"];
    countMarkedEl.textContent = counts.marked;
    countAnsMarkedEl.textContent = counts["answered-marked"];
  }

  // ==================== NTA ACTION BUTTONS ====================
  function moveNextOrStay() {
    if (currentIndex < examQuestions.length - 1) {
      visitQuestion(currentIndex + 1);
    } else {
      renderPalette();
    }
  }

  saveNextBtn.addEventListener("click", () => {
    const st = states[currentIndex];
    if (st.draftOption !== null) {
      st.savedOption = st.draftOption;
      st.status = "answered";
    } else {
      st.savedOption = null;
      st.status = "not-answered";
    }
    moveNextOrStay();
  });

  clearBtn.addEventListener("click", () => {
    const st = states[currentIndex];
    st.draftOption = null;
    st.savedOption = null;
    st.status = "not-answered";
    renderCurrentQuestion();
    renderPalette();
  });

  saveMarkBtn.addEventListener("click", () => {
    const st = states[currentIndex];
    if (st.draftOption !== null) {
      st.savedOption = st.draftOption;
      st.status = "answered-marked";
    } else {
      st.savedOption = null;
      st.status = "marked";
    }
    renderPalette();
  });

  markNextBtn.addEventListener("click", () => {
    const st = states[currentIndex];
    if (st.draftOption !== null) {
      st.savedOption = st.draftOption;
      st.status = "answered-marked";
    } else {
      st.savedOption = null;
      st.status = "marked";
    }
    moveNextOrStay();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) visitQuestion(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < examQuestions.length - 1) visitQuestion(currentIndex + 1);
  });

  // Keyboard shortcuts during exam
  document.addEventListener("keydown", e => {
    if (!views.exam.classList.contains("active") || examFinished) return;
    if (!submitModal.classList.contains("hidden") || !infoModal.classList.contains("hidden")) return;

    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const k = e.key.toLowerCase();
    if (k in keyMap) {
      const idx = keyMap[k];
      states[currentIndex].draftOption = idx;
      renderCurrentQuestion();
    } else if (e.key === "Enter") {
      e.preventDefault();
      saveNextBtn.click();
    }
  });

  // ==================== TIMERS ====================
  function startTimers() {
    clearInterval(timerInterval);
    updateTimerDisplays();

    timerInterval = setInterval(() => {
      if (examFinished) return;

      overallSecondsLeft--;
      const st = states[currentIndex];
      st.timeSpent++;

      if (config.timerMode === "per-question") {
        st.qRemaining--;
        if (st.qRemaining <= 0) {
          // Auto-save draft if selected, then advance
          if (st.draftOption !== null) {
            st.savedOption = st.draftOption;
            st.status = st.status === "answered-marked" ? "answered-marked" : "answered";
          }
          if (currentIndex < examQuestions.length - 1) {
            visitQuestion(currentIndex + 1);
          } else {
            finishExam();
            return;
          }
        }
      }

      updateTimerDisplays();

      if (overallSecondsLeft <= 0) {
        finishExam();
      }
    }, 1000);
  }

  function updateTimerDisplays() {
    overallTimerEl.textContent = formatTime(overallSecondsLeft);
    overallTimerBox.classList.remove("timer-warning", "timer-danger");
    if (overallSecondsLeft <= 60) {
      overallTimerBox.classList.add("timer-danger");
    } else if (overallSecondsLeft <= Math.max(120, totalExamSeconds * 0.2)) {
      overallTimerBox.classList.add("timer-warning");
    }

    const st = states[currentIndex];
    if (config.timerMode === "per-question") {
      questionTimerEl.textContent = formatTime(st.qRemaining);
      questionTimerBox.classList.remove("timer-warning", "timer-danger");
      if (st.qRemaining <= 10) {
        questionTimerBox.classList.add("timer-danger");
      } else if (st.qRemaining <= 20) {
        questionTimerBox.classList.add("timer-warning");
      }
    } else {
      questionTimerEl.textContent = formatTime(st.timeSpent);
    }
  }

  // ==================== MODALS (QUESTION PAPER, INSTRUCTIONS, SUBMIT) ====================
  openQPaperBtn.addEventListener("click", () => {
    infoModalTitle.textContent = "Complete Question Paper";
    infoModalBody.innerHTML = examQuestions
      .map(
        (q, i) => `
      <div style="padding:12px 0; border-bottom:1px solid #e2e8f0;">
        <strong>Q${i + 1}. [${q.syllabus.toUpperCase()} • ${escapeHtml(q.topic)}]</strong>
        <p style="margin:4px 0;">${escapeHtml(q.question)}</p>
        ${q.code ? `<pre class="code-wrap" style="margin:6px 0;"><code>${escapeHtml(q.code)}</code></pre>` : ""}
      </div>`
      )
      .join("");
    infoModal.classList.remove("hidden");
  });

  openInstModalBtn.addEventListener("click", () => {
    infoModalTitle.textContent = "Examination Instructions";
    infoModalBody.innerHTML = `
      <ul style="padding-left:20px; display:flex; flex-direction:column; gap:8px;">
        <li><strong>Marking Scheme:</strong> +${config.marksRight} for correct answer, ${config.marksWrong} for wrong answer.</li>
        <li><strong>Evaluated Responses:</strong> Both <em>Answered</em> (Green) and <em>Answered &amp; Marked for Review</em> (Purple with Green dot) are evaluated.</li>
        <li><strong>Navigation:</strong> Use the Question Palette on the right or the Back/Next buttons.</li>
        <li><strong>Shortcuts:</strong> Press <code>1-4</code> or <code>A-D</code> to pick an option, and <code>Enter</code> for Save &amp; Next.</li>
      </ul>
    `;
    infoModal.classList.remove("hidden");
  });

  closeInfoModalBtn.addEventListener("click", () => infoModal.classList.add("hidden"));

  submitExamBtn.addEventListener("click", () => {
    const counts = { answered: 0, "not-answered": 0, "not-visited": 0, marked: 0, "answered-marked": 0 };
    states.forEach(s => counts[s.status]++);

    document.getElementById("mod-total").textContent = examQuestions.length;
    document.getElementById("mod-answered").textContent = counts.answered;
    document.getElementById("mod-not-answered").textContent = counts["not-answered"];
    document.getElementById("mod-marked").textContent = counts.marked;
    document.getElementById("mod-ans-marked").textContent = counts["answered-marked"];
    document.getElementById("mod-not-visited").textContent = counts["not-visited"];

    submitModal.classList.remove("hidden");
  });

  cancelSubmitBtn.addEventListener("click", () => submitModal.classList.add("hidden"));
  confirmSubmitBtn.addEventListener("click", () => {
    submitModal.classList.add("hidden");
    finishExam();
  });

  // ==================== RESULT & REVIEW ====================
  function finishExam() {
    examFinished = true;
    clearInterval(timerInterval);
    renderResults();
    showView("result");
  }

  function renderResults() {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const topicStats = {};

    examQuestions.forEach((q, idx) => {
      const st = states[idx];
      if (!topicStats[q.topic]) {
        topicStats[q.topic] = { total: 0, correct: 0 };
      }
      topicStats[q.topic].total++;

      if (st.savedOption === null) {
        unattempted++;
      } else if (st.savedOption === q.answer) {
        correct++;
        topicStats[q.topic].correct++;
      } else {
        wrong++;
      }
    });

    const maxScore = examQuestions.length * config.marksRight;
    const totalScore = correct * config.marksRight + wrong * config.marksWrong;
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const percentage = maxScore > 0 ? Math.round((Math.max(0, totalScore) / maxScore) * 100) : 0;
    const timeTaken = totalExamSeconds - Math.max(0, overallSecondsLeft);

    resultSubtitle.textContent = `Candidate: ${config.candidateName} • ${examQuestions.length} Questions`;
    resScore.textContent = `${totalScore} / ${maxScore}`;
    resPercentage.textContent = `${percentage}% Score`;
    resCorrect.textContent = correct;
    resAccuracy.textContent = `Accuracy: ${accuracy}%`;
    resWrong.textContent = wrong;
    resNegative.textContent = `Negative: ${wrong * config.marksWrong}`;
    resUnattempted.textContent = unattempted;
    resTimeTaken.textContent = `Time: ${formatTime(timeTaken)}`;

    // Topic breakdown
    topicBreakdownEl.innerHTML = Object.entries(topicStats)
      .map(([topic, data]) => {
        const pct = Math.round((data.correct / data.total) * 100);
        return `
          <div class="topic-stat-item">
            <div class="topic-stat-top">
              <span>${escapeHtml(topic)}</span>
              <span>${data.correct}/${data.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    renderReviewList("all");
  }

  function renderReviewList(filter) {
    const keys = ["A", "B", "C", "D"];
    const items = examQuestions
      .map((q, idx) => ({ q, idx, st: states[idx] }))
      .filter(({ q, st }) => {
        if (filter === "correct") return st.savedOption === q.answer;
        if (filter === "wrong") return st.savedOption !== null && st.savedOption !== q.answer;
        if (filter === "unattempted") return st.savedOption === null;
        return true;
      });

    if (items.length === 0) {
      reviewListEl.innerHTML = `<p class="muted">No questions in this category.</p>`;
      return;
    }

    reviewListEl.innerHTML = items
      .map(({ q, idx, st }) => {
        const isCorrect = st.savedOption === q.answer;
        const isUnattempted = st.savedOption === null;
        const statusClass = isUnattempted ? "" : isCorrect ? "rev-correct" : "rev-wrong";
        const statusBadge = isUnattempted
          ? `<span class="text-muted">Unattempted</span>`
          : isCorrect
          ? `<span class="text-green">Correct (+${config.marksRight})</span>`
          : `<span class="text-red">Incorrect (${config.marksWrong})</span>`;

        const yourAns = isUnattempted
          ? "Not Answered"
          : `(${keys[st.savedOption]}) ${escapeHtml(q.options[st.savedOption])}`;
        const correctAns = `(${keys[q.answer]}) ${escapeHtml(q.options[q.answer])}`;

        return `
          <div class="review-item ${statusClass}">
            <div class="review-item-head">
              <div>
                <strong>Q${idx + 1}.</strong>
                <span class="q-tag">${q.syllabus === "icse" ? "ICSE" : "Kerala"}</span>
                <span class="q-tag q-tag-topic">${escapeHtml(q.topic)}</span>
              </div>
              <div>${statusBadge} • <span class="muted">Time: ${formatTime(st.timeSpent)}</span></div>
            </div>
            <p style="margin-bottom:8px; font-weight:500;">${escapeHtml(q.question)}</p>
            ${q.code ? `<pre class="code-wrap" style="margin-bottom:10px;"><code>${escapeHtml(q.code)}</code></pre>` : ""}
            <div style="font-size:0.9rem; display:flex; flex-direction:column; gap:4px;">
              <div><strong>Your Answer:</strong> ${yourAns}</div>
              <div><strong>Correct Answer:</strong> <span class="text-green">${correctAns}</span></div>
            </div>
            <div class="review-explanation">
              <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
            </div>
          </div>
        `;
      })
      .join("");
  }

  reviewFiltersEl.addEventListener("click", e => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    reviewFiltersEl.querySelectorAll(".filter-chip").forEach(el => el.classList.remove("active"));
    btn.classList.add("active");
    renderReviewList(btn.dataset.filter);
  });

  retakeSameBtn.addEventListener("click", () => {
    if (config.shuffle) {
      examQuestions = shuffleArray(examQuestions);
    }
    startExam();
  });

  newTestBtn.addEventListener("click", () => showView("setup"));
})();
