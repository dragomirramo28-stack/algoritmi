// ==========================================================
// AlgoLab — Teste Grilă Oficiale pe Cursuri (Curs 1 – Curs 6)
// ==========================================================

window.QuizView = (function () {
  let state = {
    courseFilter: 'Toate',
    questions: [],
    currentIdx: 0,
    selectedOpt: null,
    sessionCorrect: 0,
    finished: false
  };

  function start(courseFilter = 'Toate') {
    state.courseFilter = courseFilter;
    const pool = courseFilter === 'Toate'
      ? [...window.QUIZ_QUESTIONS]
      : window.QUIZ_QUESTIONS.filter(q => q.course === courseFilter);

    // Păstrăm toate întrebările cursului ales (sau 12 amestecate pentru simulare completă)
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    state.questions = courseFilter === 'Toate' ? pool.slice(0, 12) : pool;
    state.currentIdx = 0;
    state.selectedOpt = null;
    state.sessionCorrect = 0;
    state.finished = false;
    render();
  }

  function selectOption(idx) {
    if (state.selectedOpt !== null) return;
    state.selectedOpt = idx;
    const q = state.questions[state.currentIdx];
    if (idx === q.correct) {
      state.sessionCorrect++;
      window.App.recordQuizCorrect(q.id);
    }
    render();
  }

  function nextQuestion() {
    if (state.currentIdx < state.questions.length - 1) {
      state.currentIdx++;
      state.selectedOpt = null;
    } else {
      state.finished = true;
    }
    render();
  }

  function render() {
    const container = document.getElementById('view-quiz');
    const filters = ['Toate', 'Curs 1', 'Curs 2', 'Curs 3', 'Curs 4', 'Curs 5', 'Curs 6', 'Curs 7', 'Curs 8'];

    const filterBar = `
      <div class="viz-toolbar" style="justify-content:space-between;">
        <div class="viz-toolbar-group">
          <span style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Test grilă:</span>
          ${filters.map(f => `
            <button class="btn btn-sm ${f === state.courseFilter ? 'btn-primary' : ''}" data-cfilter="${f}">${f === 'Toate' ? 'Simulare (12)' : f}</button>
          `).join('')}
        </div>
        <button class="btn btn-sm" id="qRestartBtn">🔄 Reîncepe</button>
      </div>
    `;

    if (state.finished) {
      const pct = Math.round((state.sessionCorrect / state.questions.length) * 100);
      const grade = Math.max(1, Math.min(10, Math.round((state.sessionCorrect / state.questions.length) * 10)));
      container.innerHTML = `
        ${filterBar}
        <div class="quiz-container card" style="text-align:center;padding:36px 24px;">
          <div style="font-size:2.8rem;margin-bottom:8px;">${pct >= 80 ? '🏆' : pct >= 50 ? '💪' : '📖'}</div>
          <h2 style="margin:0 0 8px;">Test finalizat (${state.courseFilter})!</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;">
            Răspunsuri corecte: <strong>${state.sessionCorrect} / ${state.questions.length}</strong> (${pct}%) — Nota estimată: <strong>${grade} / 10</strong>
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="qAgainBtn">Refă testul</button>
            <button class="btn" id="qGoLessonsBtn">Înapoi la lecții</button>
          </div>
        </div>
      `;
      bindCommon();
      document.getElementById('qAgainBtn').addEventListener('click', () => start(state.courseFilter));
      document.getElementById('qGoLessonsBtn').addEventListener('click', () => window.App.navigate('lessons'));
      return;
    }

    const q = state.questions[state.currentIdx];
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      ${filterBar}
      <div class="quiz-container card">
        <div class="card-header">
          <span class="badge badge-primary">${q.course} — Întrebare oficială din curs</span>
          <span class="step-counter">Întrebarea ${state.currentIdx + 1} / ${state.questions.length} • Scor: ${state.sessionCorrect}</span>
        </div>

        <h3 style="margin:6px 0 18px;font-size:1.1rem;line-height:1.45;">${q.question}</h3>

        <div>
          ${q.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (state.selectedOpt !== null) {
              if (idx === q.correct) cls += ' correct';
              else if (idx === state.selectedOpt) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-opt="${idx}" ${state.selectedOpt !== null ? 'disabled' : ''}>
                <span class="quiz-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${state.selectedOpt !== null ? `
          <div class="quiz-explanation">
            <div style="font-weight:700;margin-bottom:4px;color:${state.selectedOpt === q.correct ? 'var(--success)' : 'var(--danger)'};">
              ${state.selectedOpt === q.correct ? '✅ Corect!' : '❌ Incorect!'}
            </div>
            <div>${q.explanation}</div>
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" id="qNextBtn">
              ${state.currentIdx < state.questions.length - 1 ? 'Întrebarea următoare →' : 'Vezi rezultatul →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    bindCommon();
    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });
    const nextBtn = document.getElementById('qNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
  }

  function bindCommon() {
    document.querySelectorAll('#view-quiz [data-cfilter]').forEach(btn => {
      btn.addEventListener('click', () => start(btn.dataset.cfilter));
    });
    const r = document.getElementById('qRestartBtn');
    if (r) r.addEventListener('click', () => start(state.courseFilter));
  }

  return { init: (filter) => start(filter || state.courseFilter) };
})();
