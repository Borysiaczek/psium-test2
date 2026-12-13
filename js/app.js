/* =========================================================
   PSiUM · Test 2 Mastery — Główny Kontroler UI i Nawigacja
   ========================================================= */

(function () {
  const { modules, labs, questions, flashcards, cheatsheet, state, saveState, resetState, computeEstimateGrade } = window.PSIUM;

  const mainEl = document.getElementById('main-content');
  const sidebarModulesEl = document.getElementById('sidebar-modules-list');
  const searchInput = document.getElementById('sidebar-search');
  const searchClearBtn = document.getElementById('sidebar-search-clear');
  const searchResultsEl = document.getElementById('search-results');

  let examSession = null;
  let examTimerId = null;

  // Flashcards session state
  let fcState = {
    filter: 'ALL',
    index: 0,
    flipped: false,
    deck: flashcards.slice()
  };

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  function updateSidebarStats() {
    const mastered = state.masteredModules.length;
    const total = modules.length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const grade = computeEstimateGrade();

    document.getElementById('sidebar-progress-pct').textContent = pct + '%';
    document.getElementById('sidebar-progress-fill').style.width = pct + '%';
    document.getElementById('sidebar-mastered-count').textContent = `${mastered} / ${total} modułów`;
    document.getElementById('sidebar-grade-est').textContent = `Prognoza: ${grade}`;
    document.getElementById('mobile-grade-badge').textContent = `Ocena: ${grade}`;
    document.getElementById('nav-fc-count').textContent = `${state.knownFlashcards.length}/${flashcards.length}`;
  }

  function renderSidebar() {
    document.querySelectorAll('.nav-mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === state.currentView);
    });

    const sectionsOrder = [
      'Dział I · Przygotowywanie danych',
      'Dział II · Metody nadzorowane',
      'Dział III · Metody nienadzorowane'
    ];

    let html = '';
    sectionsOrder.forEach(sec => {
      const mods = modules.filter(m => m.section === sec);
      if (!mods.length) return;
      html += `<div class="nav-section-title">${sec}</div>`;
      mods.forEach(m => {
        const isActive = state.currentView === 'module' && state.currentModuleId === m.id;
        const isMastered = state.masteredModules.includes(m.id);
        html += `
          <button class="nav-module-btn ${isActive ? 'active' : ''}" data-mod-id="${m.id}">
            <span class="mod-num">${m.number}</span>
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.title}</span>
            ${isMastered ? '<span class="mod-status-dot" title="Opanowane">✓</span>' : ''}
          </button>
        `;
      });
    });

    sidebarModulesEl.innerHTML = html;
    sidebarModulesEl.querySelectorAll('[data-mod-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopExamTimer();
        state.currentView = 'module';
        state.currentModuleId = btn.dataset.modId;
        saveState();
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });

    updateSidebarStats();
  }

  /* ---------------------------------------------------------
     VIEW 1: Module Lesson + Lab + Module Mini-Quiz
     --------------------------------------------------------- */
  function renderModuleView() {
    const idx = modules.findIndex(m => m.id === state.currentModuleId);
    const mod = modules[idx >= 0 ? idx : 0];
    const isMastered = state.masteredModules.includes(mod.id);
    const modQuestions = questions.filter(q => q.moduleId === mod.id);

    const prevMod = idx > 0 ? modules[idx - 1] : null;
    const nextMod = idx < modules.length - 1 ? modules[idx + 1] : null;

    mainEl.innerHTML = `
      <div class="module-hero">
        <div class="module-breadcrumbs">
          <span class="badge-section">${mod.section}</span>
          <span class="badge-time">⏱ ${mod.readTime}</span>
          ${isMastered ? '<span class="badge-mastered">✓ Moduł opanowany</span>' : ''}
        </div>
        <h1 class="module-title">${mod.number}. ${mod.title}</h1>
        <p class="module-lead">${mod.lead}</p>
        <div class="toc-pills">
          ${mod.toc.map(t => `<a class="toc-pill" href="#${t.id}">${t.label}</a>`).join('')}
          <a class="toc-pill" href="#mod-quiz-anchor">📝 Mini-quiz (${modQuestions.length})</a>
        </div>
      </div>

      <div id="module-body">${mod.html}</div>

      <section class="quiz-box" id="mod-quiz-anchor">
        <div class="quiz-header">
          <div>
            <span class="lab-badge" style="color:var(--accent-emerald);border-color:rgba(16,185,129,0.35);background:rgba(16,185,129,0.1);">Sprawdzian Modułu ${mod.number}</span>
            <h2 style="margin:6px 0 0;font-size:20px;">Mini-Quiz: Sprawdź, czy umiesz to na 5</h2>
          </div>
          <button id="reset-mod-quiz" class="btn-ghost-sm">Resetuj odpowiedzi</button>
        </div>
        <div id="mod-quiz-questions"></div>
      </section>

      <div class="module-footer-bar">
        <div>
          ${prevMod ? `<button class="btn" id="nav-prev-mod">← ${prevMod.number}. ${prevMod.title}</button>` : ''}
        </div>
        <button class="btn ${isMastered ? 'btn-emerald' : 'btn-primary'}" id="toggle-mastered-btn">
          ${isMastered ? '✓ Oznaczono jako opanowane (Cofnij)' : '✓ Oznacz moduł jako opanowany'}
        </button>
        <div>
          ${nextMod ? `<button class="btn" id="nav-next-mod">${nextMod.number}. ${nextMod.title} →</button>` : '<button class="btn btn-primary" id="go-exam-end">🎯 Przejdź do Symulatora Kolokwium →</button>'}
        </div>
      </div>
    `;

    // Mount interactive lab
    if (mod.labId && labs[mod.labId]) {
      const labSlot = document.getElementById(mod.labId);
      if (labSlot) labs[mod.labId](labSlot);
    }

    // Render mini-quiz
    function renderQuiz() {
      const qWrap = document.getElementById('mod-quiz-questions');
      qWrap.innerHTML = modQuestions.map((q, qi) => {
        const saved = state.answeredQuestions[q.id];
        return `
          <div class="quiz-question">
            <div class="quiz-q-title">${qi + 1}. ${q.q}</div>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => {
                let cls = 'quiz-option';
                if (saved) {
                  if (oi === q.correct) cls += ' correct';
                  else if (oi === saved.selectedIndex) cls += ' wrong';
                }
                return `<button class="${cls}" data-qid="${q.id}" data-oi="${oi}" ${saved ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}) ${opt}</button>`;
              }).join('')}
            </div>
            ${saved ? `<div class="quiz-explanation"><strong>${saved.isCorrect ? '✅ Dobrze!' : '❌ Błąd.'}</strong> ${q.explanation}</div>` : ''}
          </div>
        `;
      }).join('');

      qWrap.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.dataset.qid;
          const oi = parseInt(btn.dataset.oi, 10);
          const qObj = modQuestions.find(x => x.id === qid);
          state.answeredQuestions[qid] = {
            selectedIndex: oi,
            isCorrect: oi === qObj.correct
          };
          saveState();
          updateSidebarStats();
          renderQuiz();
        });
      });
    }
    renderQuiz();

    document.getElementById('reset-mod-quiz').addEventListener('click', () => {
      modQuestions.forEach(q => { delete state.answeredQuestions[q.id]; });
      saveState();
      updateSidebarStats();
      renderQuiz();
    });

    document.getElementById('toggle-mastered-btn').addEventListener('click', () => {
      if (state.masteredModules.includes(mod.id)) {
        state.masteredModules = state.masteredModules.filter(id => id !== mod.id);
      } else {
        state.masteredModules.push(mod.id);
      }
      saveState();
      renderAll();
    });

    if (prevMod) {
      document.getElementById('nav-prev-mod').addEventListener('click', () => {
        state.currentModuleId = prevMod.id;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    if (nextMod) {
      document.getElementById('nav-next-mod').addEventListener('click', () => {
        state.currentModuleId = nextMod.id;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      const goExam = document.getElementById('go-exam-end');
      if (goExam) {
        goExam.addEventListener('click', () => {
          state.currentView = 'exam';
          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }
  }

  /* ---------------------------------------------------------
     VIEW 2: Flashcards
     --------------------------------------------------------- */
  function rebuildFlashcardDeck() {
    const base = fcState.filter === 'ALL'
      ? flashcards.slice()
      : flashcards.filter(f => f.cat.startsWith(fcState.filter));
    fcState.deck = base;
    fcState.index = 0;
    fcState.flipped = false;
  }

  function renderFlashcardsView() {
    if (!fcState.deck.length) rebuildFlashcardDeck();
    const card = fcState.deck[fcState.index];
    const cardKey = card.front;
    const isKnown = state.knownFlashcards.includes(cardKey);

    const cats = ['ALL', 'Dział I', 'Dział II', 'Dział III'];

    mainEl.innerHTML = `
      <div class="module-hero">
        <div class="module-breadcrumbs">
          <span class="badge-section">🗂️ Fiszki aktywnego przypominania</span>
          <span class="badge-time">Opanowane: ${state.knownFlashcards.length} / ${flashcards.length}</span>
        </div>
        <h1 class="module-title">Fiszki Pojęciowe na Test 2</h1>
        <p class="module-lead">Kliknij kartę (lub naciśnij Spację), aby odsłonić odpowiedź. Oznaczaj znane pojęcia i katuj te, które jeszcze sprawiają problem.</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          ${cats.map(c => `<button class="btn ${fcState.filter === c ? 'active' : ''}" data-fcat="${c}">${c === 'ALL' ? 'Wszystkie (' + flashcards.length + ')' : c}</button>`).join('')}
          <button class="btn" id="fc-shuffle">🔀 Tasuj talię</button>
        </div>
      </div>

      <div style="text-align:center;color:var(--text-secondary);font-size:13.5px;">
        Karta <strong>${fcState.index + 1}</strong> z <strong>${fcState.deck.length}</strong>
        ${isKnown ? ' · <span style="color:#34d399;font-weight:600;">✓ Oznaczona jako znana</span>' : ''}
      </div>

      <div class="flashcard-stage">
        <div id="fc-card" class="flashcard ${fcState.flipped ? 'flipped' : ''}">
          <div class="flashcard-face">
            <span class="fc-tag">${card.cat} · Pytanie / Pojęcie</span>
            <div class="fc-front-text">${card.front}</div>
            <span class="fc-hint">Kliknij kartę lub wciśnij Spację, aby obrócić</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="fc-tag">${card.cat} · Odpowiedź</span>
            <div class="fc-back-text">${card.back}</div>
            <span class="fc-hint">Oceń swoją pamięć poniżej</span>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button class="btn" id="fc-prev">← Poprzednia</button>
        <button class="btn btn-rose" id="fc-again">↺ Do powtórki</button>
        <button class="btn btn-emerald" id="fc-know">✓ Umiem to!</button>
        <button class="btn" id="fc-next">Następna →</button>
      </div>
    `;

    document.querySelectorAll('[data-fcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        fcState.filter = btn.dataset.fcat;
        rebuildFlashcardDeck();
        renderFlashcardsView();
      });
    });

    document.getElementById('fc-shuffle').addEventListener('click', () => {
      fcState.deck.sort(() => Math.random() - 0.5);
      fcState.index = 0;
      fcState.flipped = false;
      renderFlashcardsView();
    });

    document.getElementById('fc-card').addEventListener('click', () => {
      fcState.flipped = !fcState.flipped;
      document.getElementById('fc-card').classList.toggle('flipped', fcState.flipped);
    });

    document.getElementById('fc-prev').addEventListener('click', () => {
      fcState.index = (fcState.index - 1 + fcState.deck.length) % fcState.deck.length;
      fcState.flipped = false;
      renderFlashcardsView();
    });

    document.getElementById('fc-next').addEventListener('click', () => {
      fcState.index = (fcState.index + 1) % fcState.deck.length;
      fcState.flipped = false;
      renderFlashcardsView();
    });

    document.getElementById('fc-know').addEventListener('click', () => {
      if (!state.knownFlashcards.includes(cardKey)) {
        state.knownFlashcards.push(cardKey);
        saveState();
        updateSidebarStats();
      }
      fcState.index = (fcState.index + 1) % fcState.deck.length;
      fcState.flipped = false;
      renderFlashcardsView();
    });

    document.getElementById('fc-again').addEventListener('click', () => {
      state.knownFlashcards = state.knownFlashcards.filter(k => k !== cardKey);
      saveState();
      updateSidebarStats();
      fcState.index = (fcState.index + 1) % fcState.deck.length;
      fcState.flipped = false;
      renderFlashcardsView();
    });
  }

  /* ---------------------------------------------------------
     VIEW 3: Exam Simulator
     --------------------------------------------------------- */
  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startExam(count, minutes) {
    stopExamTimer();
    const shuffled = questions.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(count, questions.length));
    examSession = {
      items: shuffled,
      answers: {}, // { qid: optIdx }
      secondsLeft: minutes * 60,
      finished: false
    };
    examTimerId = setInterval(() => {
      if (!examSession || examSession.finished) { stopExamTimer(); return; }
      examSession.secondsLeft--;
      const timerEl = document.getElementById('exam-timer-val');
      if (timerEl) {
        const m = Math.floor(Math.max(0, examSession.secondsLeft) / 60);
        const s = Math.max(0, examSession.secondsLeft) % 60;
        timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
      if (examSession.secondsLeft <= 0) {
        finishExam();
      }
    }, 1000);
    renderExamView();
  }

  function finishExam() {
    if (!examSession || examSession.finished) return;
    stopExamTimer();
    examSession.finished = true;

    let correct = 0;
    examSession.items.forEach(q => {
      const sel = examSession.answers[q.id];
      const isOk = sel === q.correct;
      if (isOk) correct++;
      if (sel !== undefined) {
        state.answeredQuestions[q.id] = { selectedIndex: sel, isCorrect: isOk };
      }
    });

    const pct = Math.round((correct / examSession.items.length) * 100);
    let grade = '2.0';
    if (pct >= 90) grade = '5.0';
    else if (pct >= 80) grade = '4.5';
    else if (pct >= 70) grade = '4.0';
    else if (pct >= 60) grade = '3.5';
    else if (pct >= 50) grade = '3.0';

    state.examHistory.push({
      date: new Date().toLocaleString('pl-PL'),
      scorePct: pct,
      grade,
      total: examSession.items.length,
      correct
    });
    saveState();
    updateSidebarStats();
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderExamView() {
    if (!examSession) {
      const hist = state.examHistory.slice().reverse().slice(0, 5);
      mainEl.innerHTML = `
        <div class="module-hero">
          <div class="module-breadcrumbs"><span class="badge-section">🎯 Symulator Egzaminacyjny</span></div>
          <h1 class="module-title">Symulator Kolokwium — Test 2</h1>
          <p class="module-lead">Przetestuj się pod presją czasu na losowo dobranych pytaniach ze wszystkich 10 modułów. Po zakończeniu dostaniesz ocenę (2.0–5.0), diagnozę słabych działów i pełne wyjaśnienie każdego błędu.</p>
        </div>

        <div class="exam-setup-grid">
          <div class="exam-mode-card">
            <div>
              <span class="lab-badge">Rozgrzewka</span>
              <h3 style="margin-top:8px;">Szybki Test (10 pytań)</h3>
              <p style="font-size:13.5px;color:var(--text-secondary);">8 minut · Idealny na szybką weryfikację formy przed snem lub w autobusie.</p>
            </div>
            <button class="btn btn-primary" id="start-ex-10">Rozpocznij 10 pytań</button>
          </div>
          <div class="exam-mode-card" style="border-color:rgba(99,102,241,0.5);">
            <div>
              <span class="lab-badge" style="color:#fbbf24;border-color:rgba(245,158,11,0.4);background:rgba(245,158,11,0.12);">Rekomendowany</span>
              <h3 style="margin-top:8px;">Pełne Kolokwium (20 pytań)</h3>
              <p style="font-size:13.5px;color:var(--text-secondary);">16 minut · Realistyczna symulacja Testu 2 przekrojowo przez wszystkie 3 działy.</p>
            </div>
            <button class="btn btn-emerald" id="start-ex-20">Rozpocznij Kolokwium (20)</button>
          </div>
          <div class="exam-mode-card">
            <div>
              <span class="lab-badge" style="color:#fb7185;border-color:rgba(244,63,94,0.4);background:rgba(244,63,94,0.1);">Hardcore</span>
              <h3 style="margin-top:8px;">Maraton (${questions.length} pytań)</h3>
              <p style="font-size:13.5px;color:var(--text-secondary);">40 minut · Cała baza pytań od deski do deski dla stuprocentowej pewności na 5.0.</p>
            </div>
            <button class="btn btn-amber" id="start-ex-all">Rozpocznij Maraton</button>
          </div>
        </div>

        ${hist.length ? `
          <section class="lesson-section">
            <h2>Twoje ostatnie podejścia</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Data</th><th>Wynik</th><th>Procent</th><th>Ocena</th></tr></thead>
                <tbody>
                  ${hist.map(h => `<tr><td>${h.date}</td><td>${h.correct} / ${h.total}</td><td>${h.scorePct}%</td><td><strong>${h.grade}</strong></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>
        ` : ''}
      `;

      document.getElementById('start-ex-10').addEventListener('click', () => startExam(10, 8));
      document.getElementById('start-ex-20').addEventListener('click', () => startExam(20, 16));
      document.getElementById('start-ex-all').addEventListener('click', () => startExam(questions.length, 40));
      return;
    }

    if (!examSession.finished) {
      const m = Math.floor(examSession.secondsLeft / 60);
      const s = examSession.secondsLeft % 60;
      const answeredCount = Object.keys(examSession.answers).length;

      mainEl.innerHTML = `
        <div class="exam-topbar">
          <div>
            <strong>Kolokwium w toku</strong> · Odpowiedziano: <span id="ex-ans-cnt">${answeredCount}</span> / ${examSession.items.length}
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            <span class="exam-timer" id="exam-timer-val">${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</span>
            <button class="btn btn-emerald" id="ex-finish-btn">Zakończ i oceń</button>
          </div>
        </div>

        <div id="ex-questions-wrap">
          ${examSession.items.map((q, qi) => `
            <div class="quiz-question">
              <div class="quiz-q-title">${qi + 1}. ${q.q}</div>
              <div class="quiz-options">
                ${q.options.map((opt, oi) => `
                  <button class="quiz-option ${examSession.answers[q.id] === oi ? 'selected' : ''}" data-eqid="${q.id}" data-eoi="${oi}">
                    ${String.fromCharCode(65 + oi)}) ${opt}
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div style="text-align:center;margin-top:20px;">
          <button class="btn btn-emerald" id="ex-finish-btn-bottom" style="padding:11px 26px;font-size:15px;">Oddaj pracę i sprawdź ocenę</button>
        </div>
      `;

      document.querySelectorAll('[data-eqid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qid = btn.dataset.eqid;
          const oi = parseInt(btn.dataset.eoi, 10);
          examSession.answers[qid] = oi;
          // Update local selection styling without scrolling away
          const parent = btn.closest('.quiz-options');
          parent.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          document.getElementById('ex-ans-cnt').textContent = Object.keys(examSession.answers).length;
        });
      });

      document.getElementById('ex-finish-btn').addEventListener('click', finishExam);
      document.getElementById('ex-finish-btn-bottom').addEventListener('click', finishExam);
      return;
    }

    // Finished: show score, module breakdown & full review
    const last = state.examHistory[state.examHistory.length - 1];
    const modBreakdown = {};
    examSession.items.forEach(q => {
      if (!modBreakdown[q.moduleId]) modBreakdown[q.moduleId] = { total: 0, ok: 0 };
      modBreakdown[q.moduleId].total++;
      if (examSession.answers[q.id] === q.correct) modBreakdown[q.moduleId].ok++;
    });

    const gradeColor = parseFloat(last.grade) >= 4.5 ? '#34d399' : (parseFloat(last.grade) >= 3.0 ? '#fbbf24' : '#fb7185');

    mainEl.innerHTML = `
      <div class="result-banner">
        <div style="font-size:13px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;">Wynik symulacji Testu 2</div>
        <div class="result-grade" style="color:${gradeColor}">${last.grade}</div>
        <div style="font-size:18px;font-weight:600;">${last.correct} / ${last.total} poprawnych (${last.scorePct}%)</div>
        <p style="color:var(--text-secondary);margin:8px 0 16px;">
          ${last.scorePct >= 90 ? 'Mistrzostwo! Jesteś w pełni gotowy na 5.0!' :
            last.scorePct >= 70 ? 'Bardzo solidny wynik! Przejrzyj poniższe błędy i dobij do 90%+.' :
            'Warto jeszcze powtórzyć słabsze moduły z listy poniżej i przećwiczyć laboratoria.'}
        </p>
        <button class="btn btn-primary" id="ex-new-btn">↻ Nowe podejście</button>
      </div>

      <section class="lesson-section">
        <h2>Diagnoza wg modułów</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Moduł</th><th>Poprawne</th><th>Skuteczność</th><th>Akcja</th></tr></thead>
            <tbody>
              ${Object.entries(modBreakdown).map(([mid, st]) => {
                const mod = modules.find(m => m.id === mid);
                const p = Math.round((st.ok / st.total) * 100);
                return `<tr>
                  <td>${mod ? mod.number + '. ' + mod.title : mid}</td>
                  <td>${st.ok} / ${st.total}</td>
                  <td style="color:${p >= 75 ? '#34d399' : '#fb7185'};font-weight:700;">${p}%</td>
                  <td><button class="btn" data-jump-mod="${mid}" style="padding:4px 10px;font-size:12px;">Powtórz moduł</button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="quiz-box">
        <h2>Przegląd wszystkich pytań i wyjaśnień</h2>
        ${examSession.items.map((q, qi) => {
          const sel = examSession.answers[q.id];
          const ok = sel === q.correct;
          return `
            <div class="quiz-question">
              <div class="quiz-q-title">${qi + 1}. ${q.q}</div>
              <div class="quiz-options">
                ${q.options.map((opt, oi) => {
                  let cls = 'quiz-option';
                  if (oi === q.correct) cls += ' correct';
                  else if (oi === sel) cls += ' wrong';
                  return `<button class="${cls}" disabled>${String.fromCharCode(65 + oi)}) ${opt}</button>`;
                }).join('')}
              </div>
              <div class="quiz-explanation"><strong>${ok ? '✅ Dobrze!' : (sel === undefined ? '⚪ Brak odpowiedzi.' : '❌ Błędna odpowiedź.')}</strong> ${q.explanation}</div>
            </div>
          `;
        }).join('')}
      </section>
    `;

    document.getElementById('ex-new-btn').addEventListener('click', () => {
      examSession = null;
      renderExamView();
    });

    document.querySelectorAll('[data-jump-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        examSession = null;
        state.currentView = 'module';
        state.currentModuleId = btn.dataset.jumpMod;
        saveState();
        renderAll();
      });
    });
  }

  /* ---------------------------------------------------------
     VIEW 4: Cheatsheet
     --------------------------------------------------------- */
  function renderCheatsheetView() {
    mainEl.innerHTML = cheatsheet;
  }

  /* ---------------------------------------------------------
     Live Search in Sidebar
     --------------------------------------------------------- */
  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    searchClearBtn.hidden = !q;
    if (!q) {
      searchResultsEl.hidden = true;
      return;
    }

    const hits = [];
    modules.forEach(m => {
      const hay = (m.title + ' ' + m.lead + ' ' + (m.keywords || []).join(' ')).toLowerCase();
      if (hay.includes(q)) {
        hits.push({ modId: m.id, title: `${m.number}. ${m.title}`, sub: m.section });
      }
    });

    if (!hits.length) {
      searchResultsEl.innerHTML = `<div style="padding:8px 10px;font-size:12px;color:var(--text-muted);">Brak trafień dla „${q}”</div>`;
    } else {
      searchResultsEl.innerHTML = hits.map(h => `
        <button class="search-result-item" data-smod="${h.modId}">
          <strong>${h.title}</strong>
          <span class="search-result-meta">${h.sub}</span>
        </button>
      `).join('');
      searchResultsEl.querySelectorAll('[data-smod]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopExamTimer();
          state.currentView = 'module';
          state.currentModuleId = btn.dataset.smod;
          saveState();
          searchInput.value = '';
          searchResultsEl.hidden = true;
          searchClearBtn.hidden = true;
          closeMobileSidebar();
          renderAll();
        });
      });
    }
    searchResultsEl.hidden = false;
  }

  function renderAll() {
    renderSidebar();
    if (state.currentView === 'module') renderModuleView();
    else if (state.currentView === 'flashcards') renderFlashcardsView();
    else if (state.currentView === 'exam') renderExamView();
    else if (state.currentView === 'cheatsheet') renderCheatsheetView();
  }

  // Event bindings
  document.querySelectorAll('.nav-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopExamTimer();
      state.currentView = btn.dataset.view;
      if (state.currentView !== 'exam') examSession = null;
      saveState();
      closeMobileSidebar();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('open');
  });
  document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm('Czy na pewno chcesz wyzerować cały swój postęp, quizy i wyniki kolokwiów?')) {
      stopExamTimer();
      examSession = null;
      resetState();
      renderAll();
    }
  });

  searchInput.addEventListener('input', handleSearch);
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    handleSearch();
  });

  // Spacebar shortcut to flip flashcard
  document.addEventListener('keydown', e => {
    if (state.currentView === 'flashcards' && e.code === 'Space' && document.activeElement !== searchInput) {
      e.preventDefault();
      const cardEl = document.getElementById('fc-card');
      if (cardEl) {
        fcState.flipped = !fcState.flipped;
        cardEl.classList.toggle('flipped', fcState.flipped);
      }
    }
  });

  renderAll();
})();
