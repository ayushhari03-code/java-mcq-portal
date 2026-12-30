(() => {
  "use strict";

  const PORTAL_PASSWORD = "ayushhari@2003";
  const ADMIN_PASSWORD = "admin@ayushhari2003";
  const STORAGE_ATTEMPTS_KEY = "nta_java_attempts_v1";
  const STORAGE_PRACTICALS_KEY = "nta_java_practiced_v1";
  const STORAGE_SCHEDULES_KEY = "nta_java_schedules_v1";
  const MAX_EXAM_SECONDS = 10800; // 3 hours

  // ==================== DOM ELEMENTS ====================
  const views = {
    auth: document.getElementById("auth-view"),
    setup: document.getElementById("setup-view"),
    instructions: document.getElementById("instructions-view"),
    exam: document.getElementById("exam-view"),
    result: document.getElementById("result-view"),
    practicals: document.getElementById("practicals-view"),
    practicalExam: document.getElementById("practical-exam-view"),
    practicalResult: document.getElementById("practical-result-view"),
    scheduledExam: document.getElementById("scheduled-exam-view"),
    admin: document.getElementById("admin-view")
  };

  // Auth Gate
  const portalAuthForm = document.getElementById("portal-auth-form");
  const portalPasswordInput = document.getElementById("portal-password");
  const portalAuthError = document.getElementById("portal-auth-error");
  const openAdminLoginFromGate = document.getElementById("open-admin-login-from-gate");
  const lockPortalBtn = document.getElementById("lock-portal-btn");

  // Navigation
  const navPracticalsBtn = document.getElementById("nav-practicals-btn");
  const navAdminBtn = document.getElementById("nav-admin-btn");
  const backFromPracticalsBtn = document.getElementById("back-from-practicals-btn");

  // Setup controls
  const setupForm = document.getElementById("setup-form");
  const candidateNameInput = document.getElementById("candidate-name");
  const syllabusSelect = document.getElementById("syllabus-select");
  const topicSelect = document.getElementById("topic-select");
  const questionCountSelect = document.getElementById("question-count");
  const timerModeSelect = document.getElementById("timer-mode");
  const overallDurationGroup = document.getElementById("overall-duration-group");
  const overallDurationSelect = document.getElementById("overall-duration");
  const perQDurationGroup = document.getElementById("per-q-duration-group");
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

  // Admin Login & Import Modals
  const adminLoginModal = document.getElementById("admin-login-modal");
  const closeAdminLoginBtn = document.getElementById("close-admin-login-btn");
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminPasswordInput = document.getElementById("admin-password-input");
  const adminLoginError = document.getElementById("admin-login-error");
  const importModal = document.getElementById("import-modal");
  const closeImportBtn = document.getElementById("close-import-btn");
  const importFileInput = document.getElementById("import-file-input");
  const importCodeInput = document.getElementById("import-code-input");
  const confirmImportBtn = document.getElementById("confirm-import-btn");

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
  const touchupBannerEl = document.getElementById("touchup-banner");
  const topicBreakdownEl = document.getElementById("topic-breakdown");
  const reviewFiltersEl = document.getElementById("review-filters");
  const reviewListEl = document.getElementById("review-list");
  const downloadResultBtn = document.getElementById("download-result-btn");
  const copyResultCodeBtn = document.getElementById("copy-result-code-btn");
  const retakeSameBtn = document.getElementById("retake-same-btn");
  const newTestBtn = document.getElementById("new-test-btn");

  // Practicals view
  const pracSyllabusFilter = document.getElementById("prac-syllabus-filter");
  const pracTopicFilter = document.getElementById("prac-topic-filter");
  const pracSearchInput = document.getElementById("prac-search");
  const pracProgressPill = document.getElementById("prac-progress-pill");
  const practicalsListEl = document.getElementById("practicals-list");

  // Admin view
  const adminImportBtn = document.getElementById("admin-import-btn");
  const adminExportCsvBtn = document.getElementById("admin-export-csv-btn");
  const adminClearBtn = document.getElementById("admin-clear-btn");
  const adminExitBtn = document.getElementById("admin-exit-btn");
  const admTotalAttempts = document.getElementById("adm-total-attempts");
  const admUniqueStudents = document.getElementById("adm-unique-students");
  const admAvgScore = document.getElementById("adm-avg-score");
  const admTopScore = document.getElementById("adm-top-score");
  const admTopStudent = document.getElementById("adm-top-student");
  const admWeakTopic = document.getElementById("adm-weak-topic");
  const admTopicRadar = document.getElementById("adm-topic-radar");
  const admStudentsTbody = document.getElementById("adm-students-tbody");

  // ==================== EXAM STATE ====================
  let config = null;
  let examQuestions = [];
  let states = [];
  let currentIndex = 0;
  let activeSection = "all";
  let overallSecondsLeft = 0;
  let totalExamSeconds = 0;
  let timerInterval = null;
  let examFinished = false;
  let lastAttemptRecord = null;
  let isPortalUnlocked = sessionStorage.getItem("nta_portal_unlocked") === "1";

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
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function getStoredAttempts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_ATTEMPTS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveStoredAttempt(record) {
    const list = getStoredAttempts();
    if (!list.some(item => item.id === record.id)) {
      list.unshift(record);
      localStorage.setItem(STORAGE_ATTEMPTS_KEY, JSON.stringify(list));
    }
  }

  // ==================== PASSWORD GATE ====================
  const urlParams = new URLSearchParams(window.location.search);
  const scheduledParam = urlParams.get("exam");
  let activeSchedule = null;
  if (scheduledParam) {
    try {
      activeSchedule = JSON.parse(decodeURIComponent(escape(atob(scheduledParam))));
    } catch {
      activeSchedule = null;
    }
  }

  function routeAfterUnlock() {
    if (activeSchedule) {
      openScheduledWaitingRoom(activeSchedule);
    } else {
      showView("setup");
    }
  }

  if (isPortalUnlocked) {
    routeAfterUnlock();
  } else {
    showView("auth");
  }

  portalAuthForm.addEventListener("submit", e => {
    e.preventDefault();
    if (portalPasswordInput.value === PORTAL_PASSWORD) {
      isPortalUnlocked = true;
      sessionStorage.setItem("nta_portal_unlocked", "1");
      portalAuthError.classList.add("hidden");
      portalPasswordInput.value = "";
      routeAfterUnlock();
    } else {
      portalAuthError.classList.remove("hidden");
    }
  });

  lockPortalBtn.addEventListener("click", () => {
    isPortalUnlocked = false;
    sessionStorage.removeItem("nta_portal_unlocked");
    showView("auth");
  });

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

  timerModeSelect.addEventListener("change", () => {
    if (timerModeSelect.value === "per-question") {
      overallDurationGroup.classList.add("hidden");
      perQDurationGroup.classList.remove("hidden");
    } else {
      overallDurationGroup.classList.remove("hidden");
      perQDurationGroup.classList.add("hidden");
    }
  });

  setupForm.addEventListener("submit", e => {
    e.preventDefault();
    const candidateName = candidateNameInput.value.trim();
    if (!candidateName) {
      alert("Please enter your Candidate Name.");
      return;
    }

    const syllabus = syllabusSelect.value;
    const topic = topicSelect.value;
    const requestedCount = parseInt(questionCountSelect.value, 10);
    const timerMode = timerModeSelect.value;
    const secPerQuestion = parseInt(timeLimitSelect.value, 10);
    const overallDuration = Math.min(MAX_EXAM_SECONDS, parseInt(overallDurationSelect.value, 10));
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

    totalExamSeconds =
      timerMode === "per-question"
        ? Math.min(MAX_EXAM_SECONDS, selectedQuestions.length * secPerQuestion)
        : overallDuration;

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

    instTotalQ.textContent = examQuestions.length;
    instTotalTime.textContent = formatTime(totalExamSeconds);
    instMarking.textContent = `+${marksRight} / ${marksWrong}`;
    instTimerNote.textContent =
      timerMode === "per-question"
        ? `Per-Question Timed Mode is ON (${secPerQuestion}s per question, capped at 3 hours max). When a question's timer expires, the portal automatically advances to the next question.`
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
      btn.style.opacity =
        activeSection !== "all" && examQuestions[idx].syllabus !== activeSection ? "0.35" : "1";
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

  document.addEventListener("keydown", e => {
    if (!views.exam.classList.contains("active") || examFinished) return;
    if (!submitModal.classList.contains("hidden") || !infoModal.classList.contains("hidden")) return;

    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const k = e.key.toLowerCase();
    if (k in keyMap) {
      states[currentIndex].draftOption = keyMap[k];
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
      if (overallSecondsLeft <= 0) finishExam();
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
      if (st.qRemaining <= 10) questionTimerBox.classList.add("timer-danger");
      else if (st.qRemaining <= 20) questionTimerBox.classList.add("timer-warning");
    } else {
      questionTimerEl.textContent = formatTime(st.timeSpent);
    }
  }

  // ==================== MODALS ====================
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
        <li><strong>Marking Scheme:</strong> +${config.marksRight} for correct, ${config.marksWrong} for wrong.</li>
        <li><strong>Evaluated Responses:</strong> Both <em>Answered</em> (Green) and <em>Answered &amp; Marked for Review</em> (Purple with Green dot) are evaluated.</li>
        <li><strong>Shortcuts:</strong> Press <code>1-4</code> or <code>A-D</code> to pick an option, and <code>Enter</code> for Save &amp; Next.</li>
      </ul>`;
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
      if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, correct: 0 };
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

    const weakTopics = Object.entries(topicStats)
      .filter(([, d]) => Math.round((d.correct / d.total) * 100) < 60)
      .map(([t]) => t);

    lastAttemptRecord = {
      id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      candidateName: config.candidateName,
      timestamp: new Date().toISOString(),
      syllabus: config.syllabus,
      totalQuestions: examQuestions.length,
      score: totalScore,
      maxScore,
      percentage,
      accuracy,
      correct,
      wrong,
      unattempted,
      timeTakenSec: timeTaken,
      warnings: proctorWarnings,
      topicStats,
      weakTopics
    };
    saveStoredAttempt(lastAttemptRecord);
    if (isProctoringActive) {
      stopStudentProctoring("SUBMITTED", lastAttemptRecord);
    } else if (proctorBC) {
      proctorBC.postMessage({
        type: "SUBMITTED",
        studentId: `local_${Date.now()}`,
        candidateName: lastAttemptRecord.candidateName,
        attempt: lastAttemptRecord,
        timestamp: new Date().toLocaleTimeString()
      });
    }

    resultSubtitle.textContent = `Candidate: ${config.candidateName} • ${examQuestions.length} Questions`;
    resScore.textContent = `${totalScore} / ${maxScore}`;
    resPercentage.textContent = `${percentage}% Score`;
    resCorrect.textContent = correct;
    resAccuracy.textContent = `Accuracy: ${accuracy}%`;
    resWrong.textContent = wrong;
    resNegative.textContent = `Negative: ${wrong * config.marksWrong}`;
    resUnattempted.textContent = unattempted;
    resTimeTaken.textContent = `Time: ${formatTime(timeTaken)}`;

    touchupBannerEl.innerHTML = weakTopics.length
      ? `<strong>Recommended Touch-Up Topics (&lt;60%):</strong> ${weakTopics.map(t => `<span class="touchup-chip">${escapeHtml(t)}</span>`).join("")}`
      : `<span class="touchup-chip touchup-ok">Great job! All attempted topics are 60% or above.</span>`;

    topicBreakdownEl.innerHTML = Object.entries(topicStats)
      .map(([topic, data]) => {
        const pct = Math.round((data.correct / data.total) * 100);
        const barColor = pct < 60 ? "var(--st-not-answered)" : "var(--nta-blue)";
        return `
          <div class="topic-stat-item">
            <div class="topic-stat-top">
              <span>${escapeHtml(topic)}</span>
              <span>${data.correct}/${data.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%; background:${barColor};"></div>
            </div>
          </div>`;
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
          </div>`;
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

  downloadResultBtn.addEventListener("click", () => {
    if (!lastAttemptRecord) return;
    const blob = new Blob([JSON.stringify(lastAttemptRecord, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lastAttemptRecord.candidateName.replace(/\s+/g, "_")}_java_result.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  copyResultCodeBtn.addEventListener("click", async () => {
    if (!lastAttemptRecord) return;
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(lastAttemptRecord))));
    try {
      await navigator.clipboard.writeText(code);
      copyResultCodeBtn.textContent = "Copied!";
      setTimeout(() => (copyResultCodeBtn.textContent = "Copy Result Code"), 2000);
    } catch {
      prompt("Copy your Result Code below:", code);
    }
  });

  retakeSameBtn.addEventListener("click", () => {
    if (config.shuffle) examQuestions = shuffleArray(examQuestions);
    startExam();
  });

  newTestBtn.addEventListener("click", () => showView("setup"));

  // ==================== JAVA PRACTICALS & PROGRAMS ====================
  function getPracticedIds() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_PRACTICALS_KEY) || "[]"));
    } catch {
      return new Set();
    }
  }

  function populatePracticalTopics() {
    const syl = pracSyllabusFilter.value;
    const items = syl === "all" ? PRACTICAL_PROGRAMS : PRACTICAL_PROGRAMS.filter(p => p.syllabus === syl);
    const topics = [...new Set(items.map(p => p.topic))].sort();
    pracTopicFilter.innerHTML = `<option value="all">All Topics (${items.length})</option>`;
    topics.forEach(t => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      pracTopicFilter.appendChild(opt);
    });
  }

  function renderPracticals() {
    const syl = pracSyllabusFilter.value;
    const topic = pracTopicFilter.value;
    const query = pracSearchInput.value.trim().toLowerCase();
    const practicedSet = getPracticedIds();

    pracProgressPill.textContent = `${practicedSet.size} / ${PRACTICAL_PROGRAMS.length} Practiced`;

    const filtered = PRACTICAL_PROGRAMS.filter(p => {
      const matchSyl = syl === "all" || p.syllabus === syl;
      const matchTopic = topic === "all" || p.topic === topic;
      const matchSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.aim.toLowerCase().includes(query) ||
        p.topic.toLowerCase().includes(query);
      return matchSyl && matchTopic && matchSearch;
    });

    if (filtered.length === 0) {
      practicalsListEl.innerHTML = `<p class="muted">No practical programs match your filter.</p>`;
      return;
    }

    practicalsListEl.innerHTML = "";
    filtered.forEach(p => {
      const isDone = practicedSet.has(p.id);
      const card = document.createElement("div");
      card.className = `practical-card ${isDone ? "practiced" : ""}`;
      card.innerHTML = `
        <div class="practical-head">
          <div>
            <div class="practical-title">${escapeHtml(p.title)}</div>
            <div style="margin-top:4px; display:flex; gap:6px;">
              <span class="q-tag">${p.syllabus === "icse" ? "ICSE" : "Kerala SCERT"}</span>
              <span class="q-tag q-tag-topic">${escapeHtml(p.topic)}</span>
            </div>
          </div>
          <div class="practical-actions">
            <label class="checkbox-label" style="font-size:0.84rem;">
              <input type="checkbox" class="prac-done-chk" data-id="${p.id}" ${isDone ? "checked" : ""} />
              <span>Practiced</span>
            </label>
            <button type="button" class="btn btn-outline btn-sm copy-prac-btn">Copy Java Code</button>
          </div>
        </div>
        <p class="practical-aim"><strong>Aim:</strong> ${escapeHtml(p.aim)}</p>
        <pre class="code-wrap"><code>${escapeHtml(p.code)}</code></pre>
        <div class="practical-io-grid">
          <div class="practical-io-box">
            <strong>Sample Input</strong>
            <pre>${escapeHtml(p.sampleInput)}</pre>
          </div>
          <div class="practical-io-box">
            <strong>Sample Output</strong>
            <pre>${escapeHtml(p.sampleOutput)}</pre>
          </div>
        </div>
        <div class="review-explanation" style="margin-top:10px;">
          <strong>Viva / Key Concept:</strong> ${escapeHtml(p.viva)}
        </div>
      `;

      card.querySelector(".copy-prac-btn").addEventListener("click", async e => {
        const btn = e.currentTarget;
        try {
          await navigator.clipboard.writeText(p.code);
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy Java Code"), 1800);
        } catch {
          alert("Copy failed. Please select and copy manually.");
        }
      });

      card.querySelector(".prac-done-chk").addEventListener("change", e => {
        const set = getPracticedIds();
        if (e.target.checked) set.add(p.id);
        else set.delete(p.id);
        localStorage.setItem(STORAGE_PRACTICALS_KEY, JSON.stringify([...set]));
        renderPracticals();
      });

      practicalsListEl.appendChild(card);
    });
  }

  navPracticalsBtn.addEventListener("click", () => {
    populatePracticalTopics();
    renderPracticals();
    showView("practicals");
  });
  backFromPracticalsBtn.addEventListener("click", () => showView("setup"));
  pracSyllabusFilter.addEventListener("change", () => {
    populatePracticalTopics();
    renderPracticals();
  });
  pracTopicFilter.addEventListener("change", renderPracticals);
  pracSearchInput.addEventListener("input", renderPracticals);

  // ==================== ADMIN EVALUATION DASHBOARD ====================
  function openAdminLogin() {
    adminPasswordInput.value = "";
    adminLoginError.classList.add("hidden");
    adminLoginModal.classList.remove("hidden");
  }

  navAdminBtn.addEventListener("click", openAdminLogin);
  openAdminLoginFromGate.addEventListener("click", openAdminLogin);
  closeAdminLoginBtn.addEventListener("click", () => adminLoginModal.classList.add("hidden"));

  adminLoginForm.addEventListener("submit", e => {
    e.preventDefault();
    if (adminPasswordInput.value === ADMIN_PASSWORD) {
      adminLoginModal.classList.add("hidden");
      renderAdminDashboard();
      showView("admin");
      startAdminProctorMonitor();
    } else {
      adminLoginError.classList.remove("hidden");
    }
  });

  adminExitBtn.addEventListener("click", () => {
    showView(isPortalUnlocked ? "setup" : "auth");
  });

  function renderAdminDashboard() {
    renderScheduledLinksTable();
    const attempts = getStoredAttempts();
    admTotalAttempts.textContent = attempts.length;

    const uniqueNames = new Set(attempts.map(a => a.candidateName.trim().toLowerCase()));
    admUniqueStudents.textContent = `${uniqueNames.size} Unique Student${uniqueNames.size === 1 ? "" : "s"}`;

    if (attempts.length === 0) {
      admAvgScore.textContent = "0%";
      admTopScore.textContent = "0%";
      admTopStudent.textContent = "No attempts yet";
      admWeakTopic.textContent = "—";
      admTopicRadar.innerHTML = `<p class="muted">No student attempts recorded yet. Students can take an exam or you can click "Import Student Result".</p>`;
      admStudentsTbody.innerHTML = `<tr><td colspan="8" class="muted" style="text-align:center;">No records found.</td></tr>`;
      return;
    }

    const avgPct = Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length);
    const best = attempts.reduce((top, a) => (a.percentage > top.percentage ? a : top), attempts[0]);
    admAvgScore.textContent = `${avgPct}%`;
    admTopScore.textContent = `${best.percentage}%`;
    admTopStudent.textContent = `${best.candidateName} (${best.score}/${best.maxScore})`;

    // Aggregate class-wide topic stats & track which students struggled per topic
    const classTopics = {};
    attempts.forEach(a => {
      Object.entries(a.topicStats || {}).forEach(([topic, data]) => {
        if (!classTopics[topic]) classTopics[topic] = { total: 0, correct: 0, weakStudents: [] };
        classTopics[topic].total += data.total;
        classTopics[topic].correct += data.correct;
        const stuTopicPct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 100;
        if (stuTopicPct < 60 && !classTopics[topic].weakStudents.includes(a.candidateName)) {
          classTopics[topic].weakStudents.push(a.candidateName);
        }
      });
    });

    const sortedTopics = Object.entries(classTopics)
      .map(([topic, d]) => ({
        topic,
        total: d.total,
        correct: d.correct,
        pct: Math.round((d.correct / d.total) * 100),
        weakStudents: d.weakStudents
      }))
      .sort((a, b) => a.pct - b.pct);

    admWeakTopic.textContent = sortedTopics.length ? `${sortedTopics[0].topic} (${sortedTopics[0].pct}%)` : "—";

    admTopicRadar.innerHTML = sortedTopics
      .map(t => {
        const barColor = t.pct < 60 ? "var(--st-not-answered)" : "var(--st-answered)";
        const priorityTag =
          t.pct < 40
            ? `<span class="touchup-chip">Critical Focus</span>`
            : t.pct < 60
            ? `<span class="touchup-chip">Needs Touch-Up</span>`
            : `<span class="touchup-chip touchup-ok">Strong</span>`;
        const stuNote =
          t.weakStudents.length > 0
            ? `<div class="muted" style="font-size:0.78rem; margin-top:6px;">Focus Students: ${escapeHtml(t.weakStudents.join(", "))}</div>`
            : "";
        return `
          <div class="topic-stat-item">
            <div class="topic-stat-top">
              <span>${escapeHtml(t.topic)} ${priorityTag}</span>
              <span>${t.correct}/${t.total} (${t.pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${t.pct}%; background:${barColor};"></div>
            </div>
            ${stuNote}
          </div>`;
      })
      .join("");

    admStudentsTbody.innerHTML = "";
    attempts.forEach(a => {
      const dt = new Date(a.timestamp).toLocaleString();
      const weakHtml =
        a.weakTopics && a.weakTopics.length
          ? a.weakTopics.map(t => `<span class="touchup-chip">${escapeHtml(t)}</span>`).join("")
          : `<span class="touchup-chip touchup-ok">All Clear (&ge;60%)</span>`;

      const tr = document.createElement("tr");
      const warnCount = a.warnings || 0;
      const warnBadge = warnCount > 0 ? `<span class="touchup-chip">⚠ ${warnCount} Alerts</span>` : "";
      tr.innerHTML = `
        <td><strong>${escapeHtml(a.candidateName)}</strong> ${warnBadge}</td>
        <td>${escapeHtml(dt)}</td>
        <td>${escapeHtml(String(a.syllabus).toUpperCase())}</td>
        <td><strong>${a.score}/${a.maxScore}</strong> (${a.percentage}%)</td>
        <td>${a.accuracy}%</td>
        <td>${formatTime(a.timeTakenSec)}</td>
        <td>${weakHtml}</td>
        <td><button class="btn btn-outline btn-sm view-stu-btn">View Report</button></td>
      `;
      tr.querySelector(".view-stu-btn").addEventListener("click", () => showStudentDetailModal(a));
      admStudentsTbody.appendChild(tr);
    });
  }

  function showStudentDetailModal(attempt) {
    infoModalTitle.textContent = `Student Report — ${attempt.candidateName}`;
    const topicRows = Object.entries(attempt.topicStats || {})
      .map(([t, d]) => {
        const pct = Math.round((d.correct / d.total) * 100);
        const badge = pct < 60 ? `<span class="touchup-chip">Needs Touch-Up</span>` : `<span class="touchup-chip touchup-ok">Good</span>`;
        return `<tr><td>${escapeHtml(t)}</td><td>${d.correct} / ${d.total}</td><td>${pct}%</td><td>${badge}</td></tr>`;
      })
      .join("");

    infoModalBody.innerHTML = `
      <p style="margin-bottom:10px;">
        <strong>Score:</strong> ${attempt.score}/${attempt.maxScore} (${attempt.percentage}%) |
        <strong>Accuracy:</strong> ${attempt.accuracy}% |
        <strong>Time Taken:</strong> ${formatTime(attempt.timeTakenSec)}
      </p>
      <table class="admin-table">
        <thead><tr><th>Topic</th><th>Correct</th><th>Score %</th><th>Status</th></tr></thead>
        <tbody>${topicRows}</tbody>
      </table>
    `;
    infoModal.classList.remove("hidden");
  }

  adminImportBtn.addEventListener("click", () => {
    importFileInput.value = "";
    importCodeInput.value = "";
    importModal.classList.remove("hidden");
  });
  closeImportBtn.addEventListener("click", () => importModal.classList.add("hidden"));

  confirmImportBtn.addEventListener("click", async () => {
    try {
      let jsonStr = "";
      if (importFileInput.files.length > 0) {
        jsonStr = await importFileInput.files[0].text();
      } else if (importCodeInput.value.trim()) {
        jsonStr = decodeURIComponent(escape(atob(importCodeInput.value.trim())));
      } else {
        alert("Please select a .json file or paste a Result Code.");
        return;
      }
      const record = JSON.parse(jsonStr);
      if (!record.candidateName || typeof record.score !== "number") {
        throw new Error("Invalid format");
      }
      saveStoredAttempt(record);
      importModal.classList.add("hidden");
      renderAdminDashboard();
    } catch {
      alert("Could not import result. Please verify the JSON file or Result Code.");
    }
  });

  adminExportCsvBtn.addEventListener("click", () => {
    const attempts = getStoredAttempts();
    if (attempts.length === 0) {
      alert("No records to export.");
      return;
    }
    const headers = ["Candidate", "Date", "Syllabus", "Score", "MaxScore", "Percentage", "Accuracy", "TimeSec", "TouchUpTopics"];
    const rows = attempts.map(a => [
      `"${a.candidateName.replace(/"/g, '""')}"`,
      `"${a.timestamp}"`,
      a.syllabus,
      a.score,
      a.maxScore,
      a.percentage,
      a.accuracy,
      a.timeTakenSec,
      `"${(a.weakTopics || []).join("; ")}"`
    ]);
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "student_exam_results.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  adminClearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all stored student exam attempts on this browser?")) {
      localStorage.removeItem(STORAGE_ATTEMPTS_KEY);
      renderAdminDashboard();
    }
  });

  // ==================== PORTAL MODE TABS & TIMED PRACTICAL EXAM ====================
  const modeTabMcq = document.getElementById("mode-tab-mcq");
  const modeTabPracExam = document.getElementById("mode-tab-practical-exam");
  const modeTabPracticals = document.getElementById("mode-tab-practicals");
  const mcqSetupPane = document.getElementById("mcq-setup-pane");
  const pracExamSetupPane = document.getElementById("practical-exam-setup-pane");

  modeTabMcq.addEventListener("click", () => {
    modeTabMcq.classList.add("active");
    modeTabPracExam.classList.remove("active");
    mcqSetupPane.classList.remove("hidden");
    pracExamSetupPane.classList.add("hidden");
  });

  modeTabPracExam.addEventListener("click", () => {
    modeTabPracExam.classList.add("active");
    modeTabMcq.classList.remove("active");
    pracExamSetupPane.classList.remove("hidden");
    mcqSetupPane.classList.add("hidden");
  });

  modeTabPracticals.addEventListener("click", () => {
    populatePracticalTopics();
    renderPracticals();
    showView("practicals");
  });

  const pracExamSetupForm = document.getElementById("practical-exam-setup-form");
  const pracCandidateNameInput = document.getElementById("prac-candidate-name");
  const pracExamSyllabusSelect = document.getElementById("prac-exam-syllabus");
  const pracExamCountSelect = document.getElementById("prac-exam-count");
  const pracExamDurationSelect = document.getElementById("prac-exam-duration");

  const pracExamBannerTitle = document.getElementById("prac-exam-banner-title");
  const pracExamBannerSub = document.getElementById("prac-exam-banner-sub");
  const pracTimerBox = document.getElementById("prac-timer-box");
  const pracOverallTimerEl = document.getElementById("prac-overall-timer");
  const pracSubmitExamBtn = document.getElementById("prac-submit-exam-btn");
  const pracExamTabsEl = document.getElementById("prac-exam-tabs");
  const peSyllabusTag = document.getElementById("pe-syllabus-tag");
  const peTopicTag = document.getElementById("pe-topic-tag");
  const peTitle = document.getElementById("pe-title");
  const peAim = document.getElementById("pe-aim");
  const peSampleIn = document.getElementById("pe-sample-in");
  const peSampleOut = document.getElementById("pe-sample-out");
  const peCodeEditor = document.getElementById("pe-code-editor");
  const peInsertTemplateBtn = document.getElementById("pe-insert-template-btn");
  const peSaveNextBtn = document.getElementById("pe-save-next-btn");

  const pracResSubtitle = document.getElementById("prac-res-subtitle");
  const peResScore = document.getElementById("pe-res-score");
  const peResPrograms = document.getElementById("pe-res-programs");
  const peResTime = document.getElementById("pe-res-time");
  const peResList = document.getElementById("pe-res-list");
  const pracResBackBtn = document.getElementById("prac-res-back-btn");

  let pracExamProblems = [];
  let pracAnswers = [];
  let pracCurrentIdx = 0;
  let pracTotalSec = 0;
  let pracSecLeft = 0;
  let pracTimerInt = null;
  let pracCandidate = "Student";
  let pracSyllabus = "all";

  peCodeEditor.addEventListener("keydown", e => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = peCodeEditor.selectionStart;
      const end = peCodeEditor.selectionEnd;
      peCodeEditor.value = peCodeEditor.value.substring(0, start) + "    " + peCodeEditor.value.substring(end);
      peCodeEditor.selectionStart = peCodeEditor.selectionEnd = start + 4;
    }
  });

  peInsertTemplateBtn.addEventListener("click", () => {
    peCodeEditor.value = `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your logic here\n        \n    }\n}\n`;
  });

  pracExamSetupForm.addEventListener("submit", e => {
    e.preventDefault();
    pracCandidate = pracCandidateNameInput.value.trim() || "Student";
    pracSyllabus = pracExamSyllabusSelect.value;
    const count = parseInt(pracExamCountSelect.value, 10);
    pracTotalSec = Math.min(MAX_EXAM_SECONDS, parseInt(pracExamDurationSelect.value, 10));
    pracSecLeft = pracTotalSec;

    let pool = PRACTICAL_PROGRAMS.filter(p => pracSyllabus === "all" || p.syllabus === pracSyllabus);
    pool = shuffleArray(pool);
    pracExamProblems = pool.slice(0, Math.min(count, pool.length));
    pracAnswers = pracExamProblems.map(() => "");
    pracCurrentIdx = 0;

    pracExamBannerTitle.textContent = `Java Practical Exam (${pracExamProblems.length} Programs)`;
    pracExamBannerSub.textContent = `Candidate: ${pracCandidate}`;

    renderPracExamTabs();
    loadPracProblem(0);
    startPracTimer();
    showView("practicalExam");
  });

  function renderPracExamTabs() {
    pracExamTabsEl.innerHTML = "";
    pracExamProblems.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `section-tab ${idx === pracCurrentIdx ? "active" : ""}`;
      btn.textContent = `Program ${idx + 1}`;
      btn.addEventListener("click", () => {
        pracAnswers[pracCurrentIdx] = peCodeEditor.value;
        loadPracProblem(idx);
      });
      pracExamTabsEl.appendChild(btn);
    });
  }

  function loadPracProblem(idx) {
    pracCurrentIdx = idx;
    const p = pracExamProblems[idx];
    peSyllabusTag.textContent = p.syllabus === "icse" ? "ICSE" : "Kerala SCERT";
    peTopicTag.textContent = p.topic;
    peTitle.textContent = p.title;
    peAim.textContent = p.aim;
    peSampleIn.textContent = p.sampleInput;
    peSampleOut.textContent = p.sampleOutput;
    peCodeEditor.value = pracAnswers[idx] || "";
    peSaveNextBtn.textContent = idx < pracExamProblems.length - 1 ? "Save & Next Program →" : "Save Code";
    renderPracExamTabs();
  }

  peSaveNextBtn.addEventListener("click", () => {
    pracAnswers[pracCurrentIdx] = peCodeEditor.value;
    if (pracCurrentIdx < pracExamProblems.length - 1) {
      loadPracProblem(pracCurrentIdx + 1);
    }
  });

  function startPracTimer() {
    clearInterval(pracTimerInt);
    updatePracTimerDisplay();
    pracTimerInt = setInterval(() => {
      pracSecLeft--;
      updatePracTimerDisplay();
      if (pracSecLeft <= 0) {
        finishPracticalExam();
      }
    }, 1000);
  }

  function updatePracTimerDisplay() {
    pracOverallTimerEl.textContent = formatTime(pracSecLeft);
    pracTimerBox.classList.remove("timer-warning", "timer-danger");
    if (pracSecLeft <= 60) pracTimerBox.classList.add("timer-danger");
    else if (pracSecLeft <= 300) pracTimerBox.classList.add("timer-warning");
  }

  pracSubmitExamBtn.addEventListener("click", () => {
    pracAnswers[pracCurrentIdx] = peCodeEditor.value;
    if (confirm("Submit your Java Practical Exam now?")) {
      finishPracticalExam();
    }
  });

  function evaluateJavaCode(code) {
    const c = (code || "").trim();
    if (!c) return { score: 0, checks: ["No code submitted"] };
    let pts = 0;
    const checks = [];
    if (/class\s+\w+/.test(c)) { pts += 25; checks.push("Class structure (+25%)"); }
    if (/main\s*\(/.test(c)) { pts += 25; checks.push("main() method (+25%)"); }
    if (/System\.out\.print/.test(c)) { pts += 25; checks.push("Output statement (+25%)"); }
    if (/(for|while|if|switch|try)\s*\(/.test(c) || c.length > 120) { pts += 25; checks.push("Control/Logic implementation (+25%)"); }
    return { score: pts, checks };
  }

  function finishPracticalExam() {
    clearInterval(pracTimerInt);
    pracAnswers[pracCurrentIdx] = peCodeEditor.value;
    const timeTaken = pracTotalSec - Math.max(0, pracSecLeft);

    let totalPct = 0;
    let attemptedCount = 0;
    const topicStats = {};

    peResList.innerHTML = "";
    pracExamProblems.forEach((p, idx) => {
      const userCode = pracAnswers[idx] || "";
      if (userCode.trim()) attemptedCount++;
      const evalRes = evaluateJavaCode(userCode);
      totalPct += evalRes.score;

      if (!topicStats[p.topic]) topicStats[p.topic] = { total: 0, correct: 0 };
      topicStats[p.topic].total++;
      if (evalRes.score >= 75) topicStats[p.topic].correct++;

      const card = document.createElement("div");
      card.className = "practical-card";
      card.innerHTML = `
        <div class="practical-head">
          <div class="practical-title">${escapeHtml(p.title)} — Readiness: ${evalRes.score}%</div>
          <span class="q-tag">${p.syllabus.toUpperCase()} • ${escapeHtml(p.topic)}</span>
        </div>
        <p class="practical-aim">${escapeHtml(p.aim)}</p>
        <div class="practical-io-grid">
          <div class="practical-io-box">
            <strong>Your Submitted Java Code</strong>
            <pre class="code-wrap" style="margin-top:6px;"><code>${escapeHtml(userCode || "// (Not Attempted)")}</code></pre>
          </div>
          <div class="practical-io-box">
            <strong>Official Reference Solution</strong>
            <pre class="code-wrap" style="margin-top:6px;"><code>${escapeHtml(p.code)}</code></pre>
          </div>
        </div>
        <div class="review-explanation" style="margin-top:10px;">
          <strong>Checks Passed:</strong> ${escapeHtml(evalRes.checks.join(", "))} | <strong>Expected Output:</strong> ${escapeHtml(p.sampleOutput)}
        </div>
      `;
      peResList.appendChild(card);
    });

    const avgPct = pracExamProblems.length ? Math.round(totalPct / pracExamProblems.length) : 0;
    const weakTopics = Object.entries(topicStats)
      .filter(([, d]) => Math.round((d.correct / d.total) * 100) < 60)
      .map(([t]) => t);

    const pracRecord = {
      id: `prac_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      candidateName: `${pracCandidate} [Practical]`,
      timestamp: new Date().toISOString(),
      syllabus: pracSyllabus,
      totalQuestions: pracExamProblems.length,
      score: avgPct,
      maxScore: 100,
      percentage: avgPct,
      accuracy: avgPct,
      correct: attemptedCount,
      wrong: pracExamProblems.length - attemptedCount,
      unattempted: pracExamProblems.length - attemptedCount,
      timeTakenSec: timeTaken,
      warnings: proctorWarnings,
      topicStats,
      weakTopics
    };
    saveStoredAttempt(pracRecord);
    if (isProctoringActive) {
      stopStudentProctoring("SUBMITTED", pracRecord);
    } else if (proctorBC) {
      proctorBC.postMessage({
        type: "SUBMITTED",
        studentId: `local_${Date.now()}`,
        candidateName: pracRecord.candidateName,
        attempt: pracRecord,
        timestamp: new Date().toLocaleTimeString()
      });
    }

    pracResSubtitle.textContent = `Candidate: ${pracCandidate} • ${pracExamProblems.length} Programs`;
    peResScore.textContent = `${avgPct}%`;
    peResPrograms.textContent = `${attemptedCount} / ${pracExamProblems.length} Attempted`;
    peResTime.textContent = formatTime(timeTaken);

    showView("practicalResult");
  }

  pracResBackBtn.addEventListener("click", () => showView("setup"));

  // ==================== ADMIN SCHEDULED EXAM & STUDENT WAITING ROOM ====================
  const schedForm = document.getElementById("admin-schedule-form");
  const schedTitleInput = document.getElementById("sched-title");
  const schedTypeSelect = document.getElementById("sched-type");
  const schedSyllabusSelect = document.getElementById("sched-syllabus");
  const schedCountSelect = document.getElementById("sched-count");
  const schedStartInput = document.getElementById("sched-start");
  const schedDurationSelect = document.getElementById("sched-duration");
  const schedMarkingSelect = document.getElementById("sched-marking");
  const schedTopicsGrid = document.getElementById("sched-topics-grid");
  const schedLinkBox = document.getElementById("sched-link-box");
  const schedGeneratedUrl = document.getElementById("sched-generated-url");
  const copySchedLinkBtn = document.getElementById("copy-sched-link-btn");
  const admSchedTbody = document.getElementById("adm-sched-tbody");
  const importSchedUrlInput = document.getElementById("import-sched-url-input");
  const importSchedUrlBtn = document.getElementById("import-sched-url-btn");

  importSchedUrlBtn.addEventListener("click", () => {
    const raw = importSchedUrlInput.value.trim();
    if (!raw) return;
    try {
      const u = new URL(raw);
      const param = u.searchParams.get("exam");
      if (!param) throw new Error("Missing exam param");
      const decoded = JSON.parse(decodeURIComponent(escape(atob(param))));
      saveStoredSchedule({
        id: `sch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ...decoded,
        url: raw
      });
      importSchedUrlInput.value = "";
      renderScheduledLinksTable();
    } catch {
      alert("Invalid scheduled exam link. Please paste the full ?exam=... URL.");
    }
  });

  function getStoredSchedules() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_SCHEDULES_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveStoredSchedule(entry) {
    const list = getStoredSchedules();
    list.unshift(entry);
    localStorage.setItem(STORAGE_SCHEDULES_KEY, JSON.stringify(list));
  }

  let editingScheduleId = null;

  function toLocalInputValue(isoStr) {
    const d = new Date(isoStr);
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderScheduledLinksTable() {
    const list = getStoredSchedules();
    if (list.length === 0) {
      admSchedTbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;">No scheduled exams created yet.</td></tr>`;
      return;
    }

    admSchedTbody.innerHTML = "";
    list.forEach(item => {
      const startMs = new Date(item.startIso).getTime();
      const isLive = Date.now() >= startMs;
      const statusBadge = isLive
        ? `<span class="touchup-chip touchup-ok">Live / Started</span>`
        : `<span class="touchup-chip" style="background:#eff6ff; color:#1d4ed8; border-color:#bfdbfe;">Upcoming</span>`;
      const topicsStr = item.topics && item.topics.length ? item.topics.join(", ") : "All Topics";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td>${item.type === "practical" ? "Practical" : "MCQ"} (${escapeHtml(String(item.syllabus).toUpperCase())})</td>
        <td>${escapeHtml(new Date(startMs).toLocaleString())}</td>
        <td>${formatTime(item.duration)}</td>
        <td style="max-width:200px;">${escapeHtml(topicsStr)}</td>
        <td>${statusBadge}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="btn btn-outline btn-sm edit-row-sched">Edit</button>
          <button type="button" class="btn btn-outline btn-sm copy-row-link">Copy Link</button>
          <a href="${escapeHtml(item.url)}" target="_blank" class="btn btn-outline btn-sm" style="text-decoration:none;">Open</a>
          <button type="button" class="btn btn-outline btn-sm del-row-sched" style="color:var(--st-not-answered);">Delete</button>
        </td>
      `;

      tr.querySelector(".edit-row-sched").addEventListener("click", () => {
        editingScheduleId = item.id;
        schedTitleInput.value = item.title;
        schedTypeSelect.value = item.type || "mcq";
        schedSyllabusSelect.value = item.syllabus || "all";
        populateSchedTopics();
        const topicSet = new Set(item.topics || []);
        schedTopicsGrid.querySelectorAll("input[type='checkbox']").forEach(chk => {
          chk.checked = topicSet.has(chk.value);
        });
        schedCountSelect.value = String(item.count || 30);
        schedStartInput.value = toLocalInputValue(item.startIso);
        schedDurationSelect.value = String(item.duration || 3600);
        schedMarkingSelect.value = item.marking || "board";
        schedForm.querySelector("button[type='submit']").textContent = "Update Scheduled Exam & Link";
        schedForm.scrollIntoView({ behavior: "smooth", block: "center" });
      });

      tr.querySelector(".copy-row-link").addEventListener("click", async e => {
        const btn = e.currentTarget;
        try {
          await navigator.clipboard.writeText(item.url);
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy Link"), 1800);
        } catch {
          prompt("Copy exam link:", item.url);
        }
      });

      tr.querySelector(".del-row-sched").addEventListener("click", () => {
        const updated = getStoredSchedules().filter(s => s.id !== item.id);
        localStorage.setItem(STORAGE_SCHEDULES_KEY, JSON.stringify(updated));
        renderScheduledLinksTable();
      });

      admSchedTbody.appendChild(tr);
    });
  }

  const schedViewTitle = document.getElementById("sched-view-title");
  const schedViewMeta = document.getElementById("sched-view-meta");
  const schedHomeBtn = document.getElementById("sched-home-btn");
  const schedStartDisplay = document.getElementById("sched-start-display");
  const schedCountdownDisplay = document.getElementById("sched-countdown-display");
  const schedDetailsSummary = document.getElementById("sched-details-summary");
  const schedStudentForm = document.getElementById("sched-student-form");
  const schedStuName = document.getElementById("sched-stu-name");
  const schedStuRoll = document.getElementById("sched-stu-roll");
  const schedWaitMsg = document.getElementById("sched-wait-msg");
  const schedStartBtn = document.getElementById("sched-start-btn");
  let schedWaitTimer = null;

  function populateSchedTopics() {
    const type = schedTypeSelect.value;
    const syl = schedSyllabusSelect.value;
    const source = type === "practical" ? PRACTICAL_PROGRAMS : QUESTION_BANK;
    const filtered = syl === "all" ? source : source.filter(item => item.syllabus === syl);
    const topics = [...new Set(filtered.map(item => item.topic))].sort();

    schedTopicsGrid.innerHTML = "";
    topics.forEach(t => {
      const label = document.createElement("label");
      label.className = "sched-topic-chk";
      label.innerHTML = `<input type="checkbox" value="${escapeHtml(t)}" /><span>${escapeHtml(t)}</span>`;
      schedTopicsGrid.appendChild(label);
    });
  }

  function initDefaultSchedStart() {
    if (schedStartInput.value) return;
    const d = new Date(Date.now() + 5 * 60000);
    const pad = n => String(n).padStart(2, "0");
    schedStartInput.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  schedTypeSelect.addEventListener("change", populateSchedTopics);
  schedSyllabusSelect.addEventListener("change", populateSchedTopics);
  populateSchedTopics();
  initDefaultSchedStart();

  schedForm.addEventListener("submit", e => {
    e.preventDefault();
    const selectedTopics = [...schedTopicsGrid.querySelectorAll("input:checked")].map(c => c.value);
    const payload = {
      title: schedTitleInput.value.trim() || "Java Scheduled Exam",
      type: schedTypeSelect.value,
      syllabus: schedSyllabusSelect.value,
      topics: selectedTopics,
      count: parseInt(schedCountSelect.value, 10),
      startIso: new Date(schedStartInput.value).toISOString(),
      duration: parseInt(schedDurationSelect.value, 10),
      marking: schedMarkingSelect.value
    };

    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const baseUrl = window.location.origin + window.location.pathname;
    const finalUrl = `${baseUrl}?exam=${encodeURIComponent(encoded)}`;
    schedGeneratedUrl.value = finalUrl;
    schedLinkBox.classList.remove("hidden");

    if (editingScheduleId) {
      const updated = getStoredSchedules().map(s =>
        s.id === editingScheduleId ? { id: s.id, ...payload, url: finalUrl } : s
      );
      localStorage.setItem(STORAGE_SCHEDULES_KEY, JSON.stringify(updated));
      editingScheduleId = null;
      schedForm.querySelector("button[type='submit']").textContent = "Generate Scheduled Exam Link";
    } else {
      saveStoredSchedule({
        id: `sch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ...payload,
        url: finalUrl
      });
    }
    renderScheduledLinksTable();
  });

  copySchedLinkBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(schedGeneratedUrl.value);
      copySchedLinkBtn.textContent = "Copied!";
      setTimeout(() => (copySchedLinkBtn.textContent = "Copy Link"), 2000);
    } catch {
      schedGeneratedUrl.select();
      document.execCommand("copy");
    }
  });

  schedHomeBtn.addEventListener("click", () => {
    clearInterval(schedWaitTimer);
    showView("setup");
  });

  function openScheduledWaitingRoom(sched) {
    clearInterval(schedWaitTimer);
    const startMs = new Date(sched.startIso).getTime();
    const topicText = sched.topics && sched.topics.length ? sched.topics.join(", ") : "All Topics";
    const typeLabel = sched.type === "practical" ? "Java Practical Exam (Lab)" : "MCQ Examination (NTA CBT)";

    schedViewTitle.textContent = sched.title;
    schedViewMeta.textContent = `${typeLabel} • ${sched.syllabus.toUpperCase()}`;
    schedStartDisplay.textContent = new Date(startMs).toLocaleString();
    schedDetailsSummary.innerHTML = `
      <div><strong>Exam Type:</strong> ${escapeHtml(typeLabel)}</div>
      <div><strong>Syllabus:</strong> ${escapeHtml(sched.syllabus.toUpperCase())} | <strong>Questions/Programs:</strong> ${sched.count} | <strong>Duration:</strong> ${formatTime(sched.duration)}</div>
      <div><strong>Selected Topics:</strong> ${escapeHtml(topicText)}</div>
    `;

    function tickSchedule() {
      const diffSec = Math.ceil((startMs - Date.now()) / 1000);
      const camReady = Boolean(studentCameraStream);
      if (diffSec > 0) {
        schedCountdownDisplay.textContent = formatTime(diffSec);
        schedCountdownDisplay.classList.remove("ready");
        schedStartBtn.disabled = true;
        schedStartBtn.textContent = "Locked Until Start Time";
        schedWaitMsg.textContent = "Fill your details & enable camera. Exam unlocks at the scheduled start time.";
      } else if (!camReady) {
        schedCountdownDisplay.textContent = "LIVE NOW";
        schedCountdownDisplay.classList.add("ready");
        schedStartBtn.disabled = true;
        schedStartBtn.textContent = "Enable Camera to Start";
        schedWaitMsg.textContent = "Exam is live! Please enable your camera above to unlock Start.";
      } else {
        schedCountdownDisplay.textContent = "LIVE NOW";
        schedCountdownDisplay.classList.add("ready");
        schedStartBtn.disabled = false;
        schedStartBtn.textContent = "Start Scheduled Exam →";
        schedWaitMsg.textContent = "Camera active & exam is live! Click Start Scheduled Exam.";
      }
    }

    tickSchedule();
    schedWaitTimer = setInterval(tickSchedule, 1000);
    showView("scheduledExam");
  }

  schedStudentForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!activeSchedule) return;
    const startMs = new Date(activeSchedule.startIso).getTime();
    if (Date.now() < startMs) {
      alert("Exam has not started yet. Please wait until the scheduled start time.");
      return;
    }
    if (!studentCameraStream) {
      alert("Please enable your camera before starting the scheduled exam.");
      return;
    }

    clearInterval(schedWaitTimer);
    const fullName = `${schedStuName.value.trim()} (${schedStuRoll.value.trim()})`;
    startStudentProctoring(fullName, activeSchedule.title);
    const syl = activeSchedule.syllabus;
    const topics = activeSchedule.topics || [];

    if (activeSchedule.type === "practical") {
      pracCandidate = fullName;
      pracSyllabus = syl;
      pracTotalSec = Math.min(MAX_EXAM_SECONDS, activeSchedule.duration);
      pracSecLeft = pracTotalSec;
      let pool = PRACTICAL_PROGRAMS.filter(p => {
        const mSyl = syl === "all" || p.syllabus === syl;
        const mTop = topics.length === 0 || topics.includes(p.topic);
        return mSyl && mTop;
      });
      pool = shuffleArray(pool);
      pracExamProblems = pool.slice(0, Math.min(activeSchedule.count, pool.length));
      if (pracExamProblems.length === 0) {
        alert("No practical programs match the scheduled filter.");
        return;
      }
      pracAnswers = pracExamProblems.map(() => "");
      pracCurrentIdx = 0;
      pracExamBannerTitle.textContent = `${activeSchedule.title} (${pracExamProblems.length} Programs)`;
      pracExamBannerSub.textContent = `Candidate: ${pracCandidate}`;
      renderPracExamTabs();
      loadPracProblem(0);
      startPracTimer();
      showView("practicalExam");
    } else {
      let pool = QUESTION_BANK.filter(q => {
        const mSyl = syl === "all" || q.syllabus === syl;
        const mTop = topics.length === 0 || topics.includes(q.topic);
        return mSyl && mTop;
      });
      pool = shuffleArray(pool);
      examQuestions = pool.slice(0, Math.min(activeSchedule.count, pool.length));
      if (examQuestions.length === 0) {
        alert("No MCQ questions match the scheduled filter.");
        return;
      }
      const marksRight = activeSchedule.marking === "nta" ? 4 : 1;
      const marksWrong = activeSchedule.marking === "nta" ? -1 : 0;
      totalExamSeconds = Math.min(MAX_EXAM_SECONDS, activeSchedule.duration);
      config = {
        candidateName: fullName,
        syllabus: syl,
        topic: topics.join(", ") || "all",
        timerMode: "overall",
        secPerQuestion: 60,
        marksRight,
        marksWrong,
        shuffle: true,
        questionCount: examQuestions.length
      };
      startExam();
    }
  });

  // ==================== LIVE PROCTORING (WEBRTC PEERJS + ANTI-CHEAT) ====================
  const PROCTOR_PEER_ID = "ayushhari_nta_proctor_2026";
  const PEER_CONFIG = {
    config: {
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" },
        { urls: "stun:stun2.l.google.com:19302" }
      ]
    }
  };
  const proctorBC = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("nta_proctor_bc") : null;

  const enableStuCamBtn = document.getElementById("enable-stu-cam-btn");
  const stuCamStatus = document.getElementById("stu-cam-status");
  const stuCamPreview = document.getElementById("stu-cam-preview");
  const proctorCamPip = document.getElementById("proctor-cam-pip");
  const proctorPipVideo = document.getElementById("proctor-pip-video");
  const proctorWarnCountEl = document.getElementById("proctor-warn-count");

  const startProctorMonitorBtn = document.getElementById("start-proctor-monitor-btn");
  const proctorStatusText = document.getElementById("proctor-status-text");
  const proctorConnBadge = document.getElementById("proctor-conn-badge");
  const liveStudentsGrid = document.getElementById("live-students-grid");
  const liveAlertsFeed = document.getElementById("live-alerts-feed");

  let studentCameraStream = null;
  let studentPeer = null;
  let studentDataConn = null;
  let studentMediaCall = null;
  let studentRetryTimer = null;
  let isProctoringActive = false;
  let proctorWarnings = 0;
  let proctorStudentId = "";
  let proctorCandidateName = "";
  let proctorExamTitle = "";

  enableStuCamBtn.addEventListener("click", async () => {
    try {
      studentCameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      stuCamPreview.srcObject = studentCameraStream;
      stuCamPreview.play().catch(() => {});
      stuCamStatus.textContent = "Camera Active ✓";
      stuCamStatus.classList.remove("muted");
      stuCamStatus.classList.add("text-green");
      enableStuCamBtn.textContent = "Camera Enabled";
      enableStuCamBtn.disabled = true;
    } catch (err) {
      alert("Camera access is required to attend the scheduled exam. Please allow camera permission.");
    }
  });

  function sendProctorEvent(payload) {
    if (proctorBC) proctorBC.postMessage(payload);
    if (studentDataConn && studentDataConn.open) {
      studentDataConn.send(payload);
    }
  }

  function recordViolation(reason) {
    if (!isProctoringActive) return;
    proctorWarnings++;
    proctorWarnCountEl.textContent = `Warnings: ${proctorWarnings}`;
    sendProctorEvent({
      type: "ALERT",
      studentId: proctorStudentId,
      candidateName: proctorCandidateName,
      reason,
      warnings: proctorWarnings,
      timestamp: new Date().toLocaleTimeString()
    });
  }

  function connectStudentToAdmin() {
    if (!isProctoringActive || !studentPeer || studentPeer.disconnected || studentPeer.destroyed) return;

    if (!studentDataConn || !studentDataConn.open) {
      studentDataConn = studentPeer.connect(PROCTOR_PEER_ID, { reliable: true });
      studentDataConn.on("open", () => {
        studentDataConn.send({
          type: "STARTED",
          studentId: proctorStudentId,
          candidateName: proctorCandidateName,
          examTitle: proctorExamTitle,
          warnings: proctorWarnings,
          timestamp: new Date().toLocaleTimeString()
        });
      });
    }

    if (studentCameraStream && (!studentMediaCall || !studentMediaCall.open)) {
      studentMediaCall = studentPeer.call(PROCTOR_PEER_ID, studentCameraStream, {
        metadata: { studentId: proctorStudentId, candidateName: proctorCandidateName, examTitle: proctorExamTitle }
      });
      studentMediaCall.on("close", () => {
        studentMediaCall = null;
      });
      studentMediaCall.on("error", () => {
        studentMediaCall = null;
      });
    }
  }

  function startStudentProctoring(candidateName, examTitle) {
    isProctoringActive = true;
    proctorWarnings = 0;
    proctorStudentId = `stu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    proctorCandidateName = candidateName;
    proctorExamTitle = examTitle;
    proctorWarnCountEl.textContent = "Warnings: 0";

    if (studentCameraStream) {
      proctorPipVideo.srcObject = studentCameraStream;
      proctorPipVideo.play().catch(() => {});
      proctorCamPip.classList.remove("hidden");
      studentCameraStream.getVideoTracks().forEach(t => {
        t.addEventListener("ended", () => recordViolation("Camera turned off or disconnected"));
      });
    }

    const startPayload = {
      type: "STARTED",
      studentId: proctorStudentId,
      candidateName,
      examTitle,
      timestamp: new Date().toLocaleTimeString()
    };
    if (proctorBC) proctorBC.postMessage(startPayload);

    if (typeof Peer !== "undefined") {
      studentPeer = new Peer(PEER_CONFIG);
      studentPeer.on("open", () => {
        connectStudentToAdmin();
      });
      studentPeer.on("error", () => {
        studentDataConn = null;
        studentMediaCall = null;
      });
      clearInterval(studentRetryTimer);
      studentRetryTimer = setInterval(() => {
        if (isProctoringActive && (!studentDataConn || !studentDataConn.open || !studentMediaCall)) {
          connectStudentToAdmin();
        }
      }, 5000);
    }
  }

  function stopStudentProctoring(statusType, attemptRecord) {
    if (!isProctoringActive) return;
    isProctoringActive = false;
    clearInterval(studentRetryTimer);
    sendProctorEvent({
      type: statusType || "SUBMITTED",
      studentId: proctorStudentId,
      candidateName: proctorCandidateName,
      warnings: proctorWarnings,
      attempt: attemptRecord || null,
      timestamp: new Date().toLocaleTimeString()
    });
    proctorCamPip.classList.add("hidden");
    if (studentCameraStream) {
      studentCameraStream.getTracks().forEach(t => t.stop());
      studentCameraStream = null;
    }
    setTimeout(() => {
      if (studentPeer) {
        studentPeer.destroy();
        studentPeer = null;
      }
    }, 800);
  }

  // Anti-cheat listeners
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) recordViolation("Switched / opened another browser tab");
  });
  window.addEventListener("blur", () => {
    recordViolation("Left exam window / opened another application");
  });
  document.addEventListener("contextmenu", e => {
    if (isProctoringActive) {
      e.preventDefault();
      recordViolation("Attempted right-click menu");
    }
  });
  document.addEventListener("copy", e => {
    if (isProctoringActive) {
      e.preventDefault();
      recordViolation("Attempted to copy exam content");
    }
  });
  window.addEventListener("beforeunload", () => {
    if (isProctoringActive) {
      sendProctorEvent({
        type: "ALERT",
        studentId: proctorStudentId,
        candidateName: proctorCandidateName,
        reason: "Closed or refreshed the exam tab",
        warnings: proctorWarnings + 1,
        timestamp: new Date().toLocaleTimeString()
      });
    }
  });

  // Admin Live Proctor Monitor
  let adminPeer = null;
  const liveStudentsMap = new Map();

  function playAlertBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 180);
    } catch {}
  }

  function ensureStudentCard(studentId, candidateName, examTitle) {
    if (!liveStudentsMap.has(studentId)) {
      if (liveStudentsMap.size === 0) liveStudentsGrid.innerHTML = "";
      const card = document.createElement("div");
      card.className = "live-student-card";
      card.innerHTML = `
        <video class="live-student-video" autoplay muted playsinline></video>
        <div class="live-student-meta">
          <div><strong>${escapeHtml(candidateName || "Student")}</strong></div>
          <div class="muted" style="font-size:0.76rem;">${escapeHtml(examTitle || "Scheduled Exam")}</div>
          <div style="margin-top:4px; display:flex; justify-content:space-between;">
            <span class="touchup-chip touchup-ok live-st-badge">Attending Now</span>
            <span class="live-st-warns text-red" style="font-size:0.78rem;">Warnings: 0</span>
          </div>
        </div>
      `;
      liveStudentsGrid.appendChild(card);
      liveStudentsMap.set(studentId, { card, video: card.querySelector("video"), badge: card.querySelector(".live-st-badge"), warns: card.querySelector(".live-st-warns") });
    }
    return liveStudentsMap.get(studentId);
  }

  function handleAdminProctorMessage(msg) {
    if (!msg || !msg.studentId) return;
    const entry = ensureStudentCard(msg.studentId, msg.candidateName, msg.examTitle);
    if (msg.type === "ALERT") {
      entry.card.classList.add("has-alert");
      entry.warns.textContent = `Warnings: ${msg.warnings}`;
      entry.badge.textContent = "Alert!";
      entry.badge.className = "touchup-chip live-st-badge";
      playAlertBeep();
      if (liveAlertsFeed.querySelector(".muted")) liveAlertsFeed.innerHTML = "";
      const row = document.createElement("div");
      row.className = "live-alert-row";
      row.innerHTML = `<strong>[${escapeHtml(msg.timestamp)}] ${escapeHtml(msg.candidateName)}:</strong> ${escapeHtml(msg.reason)} (Total Warnings: ${msg.warnings})`;
      liveAlertsFeed.prepend(row);
    } else if (msg.type === "SUBMITTED") {
      entry.badge.textContent = msg.attempt
        ? `Submitted (${msg.attempt.score}/${msg.attempt.maxScore})`
        : "Submitted";
      entry.badge.className = "touchup-chip touchup-ok live-st-badge";
      entry.card.classList.remove("has-alert");
      if (msg.attempt) {
        saveStoredAttempt(msg.attempt);
        if (views.admin.classList.contains("active")) {
          renderAdminDashboard();
        }
      }
    }
  }

  if (proctorBC) {
    proctorBC.onmessage = e => handleAdminProctorMessage(e.data);
  }

  function startAdminProctorMonitor() {
    if (adminPeer && !adminPeer.destroyed) return;
    if (typeof Peer === "undefined") {
      proctorStatusText.textContent = "PeerJS failed to load. Local same-browser monitoring is active.";
      return;
    }
    proctorStatusText.textContent = "Connecting to live proctoring network...";
    adminPeer = new Peer(PROCTOR_PEER_ID, PEER_CONFIG);

    adminPeer.on("open", () => {
      proctorConnBadge.textContent = "LIVE ONLINE";
      proctorConnBadge.className = "touchup-chip touchup-ok";
      proctorStatusText.textContent = "Live Monitor Active — Students starting or attending scheduled exams will appear here.";
      startProctorMonitorBtn.disabled = true;
      startProctorMonitorBtn.textContent = "Monitor Running";
    });

    adminPeer.on("connection", conn => {
      conn.on("data", data => handleAdminProctorMessage(data));
    });

    adminPeer.on("call", call => {
      call.answer();
      const meta = call.metadata || {};
      call.on("stream", remoteStream => {
        const entry = ensureStudentCard(meta.studentId || call.peer, meta.candidateName || "Student", meta.examTitle || "Scheduled Exam");
        entry.video.srcObject = remoteStream;
        entry.video.play().catch(() => {});
      });
    });

    adminPeer.on("error", err => {
      proctorStatusText.textContent = `Monitor status: ${err.type}. (If another Admin tab is already open, close it and refresh.)`;
    });
  }

  startProctorMonitorBtn.addEventListener("click", startAdminProctorMonitor);
})();
