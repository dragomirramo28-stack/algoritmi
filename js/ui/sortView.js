// ==========================================================
// AlgoLab — Vizualizator Interactiv Sortări (Curs 6)
// ==========================================================

window.SortView = (function () {
  let state = {
    algoId: 'insertion',
    baseArray: [8, 5, 9, 8, 1], // Exemplul EXACT din Curs 6 (pag. 12, 18, 20, 25, 27, 33)!
    steps: [],
    stepIdx: 0,
    playing: false,
    timer: null,
    speedMs: 650
  };

  function init(algoOverride) {
    if (algoOverride && window.SORT_ALGOS[algoOverride]) state.algoId = algoOverride;
    stop();
    recompute();
    render();
  }

  function stop() {
    state.playing = false;
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  function recompute() {
    state.steps = window.SortEngine.generate(state.algoId, state.baseArray);
    state.stepIdx = 0;
  }

  function togglePlay() {
    if (state.playing) { stop(); renderStepOnly(); return; }
    if (state.stepIdx >= state.steps.length - 1) state.stepIdx = 0;
    state.playing = true;
    renderStepOnly();
    state.timer = setInterval(() => {
      if (state.stepIdx < state.steps.length - 1) {
        state.stepIdx++;
        renderStepOnly();
      } else {
        stop();
        renderStepOnly();
      }
    }, state.speedMs);
  }

  function stepBy(delta) {
    stop();
    state.stepIdx = Math.max(0, Math.min(state.steps.length - 1, state.stepIdx + delta));
    renderStepOnly();
  }

  function render() {
    const container = document.getElementById('view-sort');
    const info = window.SORT_ALGOS[state.algoId];

    container.innerHTML = `
      <div class="viz-toolbar">
        <div class="viz-toolbar-group">
          <label for="sAlgoSelect" style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Metodă (Curs 6):</label>
          <select id="sAlgoSelect" class="select">
            ${Object.values(window.SORT_ALGOS).map(a => `<option value="${a.id}" ${a.id === state.algoId ? 'selected' : ''}>${a.name}</option>`).join('')}
          </select>
        </div>

        <div class="viz-toolbar-group">
          <label for="sArrayInput" style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Tablou:</label>
          <input id="sArrayInput" class="input" style="width:170px;font-family:var(--font-mono);" value="${state.baseArray.join(', ')}" />
          <button class="btn btn-sm" id="sApplyBtn">Aplică</button>
          <button class="btn btn-sm" data-spreset="8,5,9,8,1">Curs 6 [8,5,9,8',1]</button>
          <button class="btn btn-sm" data-spreset="1,5,8,3,4,2,1,0">Curs 8 MergeSort</button>
          <button class="btn btn-sm" data-spreset="1,2,3,4,5,6">Caz favorabil</button>
          <button class="btn btn-sm" data-spreset="6,5,4,3,2,1">Caz defavorabil</button>
        </div>
      </div>

      <div class="viz-grid">
        <div class="card viz-canvas-card">
          <div class="card-header">
            <h3 class="card-title">${info.name}</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${info.stable ? 'badge-success' : 'badge-danger'}">${info.stable ? '✔ Stabilă' : '✗ Instabilă'}</span>
              <span class="badge ${info.natural ? 'badge-accent' : 'badge-warning'}">${info.natural ? '✔ Naturală' : '✗ Nenaturală'}</span>
            </div>
          </div>

          <div class="metrics-row">
            <div class="metric-box">Comparații T_C(n): <strong id="sCompCount">0</strong></div>
            <div class="metric-box">Mutări T_M(n): <strong id="sSwapCount">0</strong></div>
            <div class="metric-box">Complexitate: <strong>${info.complexity}</strong></div>
          </div>

          <div class="viz-stage sort-stage" id="sortStage"></div>

          <div class="step-explanation" id="sExplanation"></div>

          <div class="playback-bar">
            <div class="playback-btns">
              <button class="btn btn-sm" id="sResetBtn">⏮ Reset</button>
              <button class="btn btn-sm" id="sPrevBtn">◀ Înapoi</button>
              <button class="btn btn-primary btn-sm" id="sPlayBtn">▶ Rulează</button>
              <button class="btn btn-sm" id="sNextBtn">Înainte ▶</button>
              <button class="btn btn-sm" id="sEndBtn">⏭ Final</button>
              <span class="step-counter" id="sStepCounter">1 / 1</span>
            </div>
            <div class="speed-control">
              <span>Viteză:</span>
              <input type="range" id="sSpeedRange" min="150" max="1200" step="50" value="${1350 - state.speedMs}" />
            </div>
          </div>
        </div>

        <div class="inspector-stack">
          <div class="card">
            <h4 class="card-title" style="margin-bottom:8px;">Formule exacte (Curs 6)</h4>
            <div style="font-size:0.84rem;display:flex;flex-direction:column;gap:6px;">
              <div><strong>Comparații:</strong> <code>${info.tcFormula}</code></div>
              <div><strong>Mutări:</strong> <code>${info.tmFormula}</code></div>
              <div style="color:var(--text-muted);margin-top:4px;">${info.note}</div>
            </div>
          </div>

          <div class="card">
            <h4 class="card-title" style="margin-bottom:10px;">Pseudocod din curs (sincronizat)</h4>
            <div class="pseudocode-box" id="sPseudoBox"></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('sAlgoSelect').addEventListener('change', (e) => {
      state.algoId = e.target.value;
      stop();
      recompute();
      render();
    });

    document.getElementById('sApplyBtn').addEventListener('click', () => {
      const parsed = document.getElementById('sArrayInput').value.split(/[\s,]+/).map(Number).filter(n => !Number.isNaN(n) && n >= 0 && n <= 999);
      if (parsed.length < 3 || parsed.length > 14) {
        window.App.toast('Introdu între 3 și 14 numere pozitive.');
        return;
      }
      state.baseArray = parsed;
      stop();
      recompute();
      renderStepOnly();
    });

    container.querySelectorAll('[data-spreset]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.baseArray = btn.dataset.spreset.split(',').map(Number);
        stop();
        recompute();
        render();
      });
    });

    document.getElementById('sResetBtn').addEventListener('click', () => { stop(); state.stepIdx = 0; renderStepOnly(); });
    document.getElementById('sPrevBtn').addEventListener('click', () => stepBy(-1));
    document.getElementById('sNextBtn').addEventListener('click', () => stepBy(1));
    document.getElementById('sEndBtn').addEventListener('click', () => { stop(); state.stepIdx = state.steps.length - 1; renderStepOnly(); });
    document.getElementById('sPlayBtn').addEventListener('click', togglePlay);
    document.getElementById('sSpeedRange').addEventListener('input', (e) => {
      state.speedMs = 1350 - Number(e.target.value);
      if (state.playing) { stop(); togglePlay(); }
    });

    renderStepOnly();
  }

  function renderStepOnly() {
    const step = state.steps[state.stepIdx];
    if (!step) return;
    const info = window.SORT_ALGOS[state.algoId];

    document.getElementById('sStepCounter').textContent = `${state.stepIdx + 1} / ${state.steps.length}`;
    document.getElementById('sPlayBtn').textContent = state.playing ? '⏸ Pauză' : '▶ Rulează';
    document.getElementById('sCompCount').textContent = step.tc;
    document.getElementById('sSwapCount').textContent = step.tm;
    document.getElementById('sExplanation').innerHTML = `<span>💡</span><span>${step.message}</span>`;

    const maxVal = Math.max(...step.items.map(x => x.val), 1);
    document.getElementById('sortStage').innerHTML = step.items.map((item, idx) => {
      const hPct = Math.max(18, Math.round((item.val / maxVal) * 100));
      let cls = 'sort-bar';
      if (step.swapping.includes(idx)) cls += ' swapping';
      else if (step.comparing.includes(idx)) cls += ' comparing';
      else if (step.highlight === idx) cls += ' pivot';
      else if (step.sorted.includes(idx)) cls += ' sorted';
      return `
        <div class="sort-bar-wrap">
          <div class="${cls}" style="height:${hPct}%">${item.label}</div>
          <div class="sort-idx">x[${idx + 1}]</div>
        </div>
      `;
    }).join('');

    document.getElementById('sPseudoBox').innerHTML = info.pseudocode
      .map((line, i) => `<div class="pseudo-line ${i === step.pseudoLine ? 'active' : ''}">${line}</div>`)
      .join('');
  }

  return { init, stop };
})();
