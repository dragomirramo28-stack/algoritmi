// ==========================================================
// AlgoLab — Controler Principal (Programa Cursurilor 1–6)
// ==========================================================

window.App = (function () {
  const STORAGE_KEY = 'algolab_uab_af_v1';

  let progress = loadProgress();
  let currentView = 'dashboard';
  let currentCourseId = 'curs1';
  let currentCodeTab = 'pseudo';

  const VIEW_META = {
    dashboard: {
      title: 'Tablou de bord — Cursurile 1–8',
      subtitle: 'Algoritmi Fundamentali • Examen scris 50% (+2p teste grilă) • Laborator 50% (Python)'
    },
    lessons: {
      title: 'Lecții structurate (Curs 1 – Curs 8)',
      subtitle: 'Toate definițiile, exemplele, tabelele de costuri, recurențele și codul Pseudocod & Python din cursurile profesoarei'
    },
    lab: {
      title: 'Laborator Interactiv (Cursurile 1–7)',
      subtitle: 'Înmulțirea à la Russe, Euclid, Succesorul, Fanion, Elemente Distincte, Hanoi, Permutări, Putere xⁿ și Traseul A → G'
    },
    sort: {
      title: 'Sortări & Căutare Binară (Curs 6 & Curs 8)',
      subtitle: 'Inserție, Selecție, Bubble Sort (3 variante), MergeSort și Căutare Binară — cu stabilitate (8 vs 8\'), T_C(n) și T_M(n)'
    },
    efficiency: {
      title: 'Eficiență, Θ/O/Ω & Teorema Master (Curs 3–8)',
      subtitle: 'Calculator Teorema Master (k, m, d), comparator T₁(n) vs T₂(n), tabelul la 10⁻⁹ sec/op și structuri fundamentale'
    },
    quiz: {
      title: 'Teste Grilă Oficiale din Cursuri (Curs 1–8)',
      subtitle: 'Toate cele 51 de întrebări grilă din cursurile profesoarei, cu explicații imediate'
    }
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          learnedCourses: Array.isArray(parsed.learnedCourses) ? parsed.learnedCourses : [],
          quizCorrectIds: Array.isArray(parsed.quizCorrectIds) ? parsed.quizCorrectIds : [],
          theme: parsed.theme || 'dark'
        };
      }
    } catch (_) {}
    return { learnedCourses: [], quizCorrectIds: [], theme: 'dark' };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
    updateProgressUI();
  }

  function updateProgressUI() {
    const totalCourses = window.COURSES.length;
    const count = progress.learnedCourses.length;
    const pct = Math.round((count / totalCourses) * 100);
    const totalQ = window.QUIZ_QUESTIONS.length;

    document.getElementById('sidebarProgressPct').textContent = `${pct}%`;
    document.getElementById('sidebarProgressBar').style.width = `${pct}%`;
    document.getElementById('sidebarProgressText').textContent = `${count} / ${totalCourses} cursuri parcurse`;
    document.getElementById('topbarLearnedCount').textContent = `${count} / ${totalCourses} cursuri`;
    document.getElementById('topbarQuizScore').textContent = `${progress.quizCorrectIds.length} / ${totalQ} grile`;
  }

  function toggleCourseLearned(courseId) {
    const idx = progress.learnedCourses.indexOf(courseId);
    if (idx === -1) {
      progress.learnedCourses.push(courseId);
      toast('Curs marcat ca parcurs! ✅');
    } else {
      progress.learnedCourses.splice(idx, 1);
    }
    saveProgress();
    if (currentView === 'dashboard') renderDashboard();
    if (currentView === 'lessons') renderLessons();
  }

  function recordQuizCorrect(qId) {
    if (!progress.quizCorrectIds.includes(qId)) {
      progress.quizCorrectIds.push(qId);
      saveProgress();
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
    document.getElementById('themeLabel').textContent = theme === 'dark' ? 'Mod luminos' : 'Mod întunecat';
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function navigate(viewName, param) {
    if (window.SortView && window.SortView.stop) window.SortView.stop();

    currentView = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    const meta = VIEW_META[viewName];
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;
    document.getElementById('sidebar').classList.remove('open');

    if (viewName === 'dashboard') renderDashboard();
    else if (viewName === 'lessons') {
      if (param) currentCourseId = param;
      renderLessons();
    }
    else if (viewName === 'lab') window.LabView.init(param);
    else if (viewName === 'sort') window.SortView.init(param);
    else if (viewName === 'efficiency') renderEfficiency();
    else if (viewName === 'quiz') window.QuizView.init(param || 'Toate');
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    const container = document.getElementById('view-dashboard');
    const totalQ = window.QUIZ_QUESTIONS.length;

    container.innerHTML = `
      <div class="hero-banner">
        <div>
          <h2>AlgoLab — Cursurile tale de Algoritmi Fundamentali 🎓</h2>
          <p>
            Adaptată 100% după toate cele <strong>8 cursuri</strong> ale profesoarei (inclusiv <em>Tehnica reducerii</em>, <em>Turnurile din Hanoi</em>, <em>Tehnica divizării</em>, <em>Teorema Master</em> și <em>MergeSort</em>), cu cod <strong>Pseudocod + Python</strong> și toate cele <strong>${totalQ} grile oficiale</strong>.
          </p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="heroQuizBtn">🎯 Teste Grilă Oficiale</button>
          <button class="btn" id="heroLabBtn">🧪 Deschide Laboratorul</button>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:22px;">
        ${window.COURSES.map(c => {
          const done = progress.learnedCourses.includes(c.id);
          const qCount = window.QUIZ_QUESTIONS.filter(q => q.course === `Curs ${c.number}`).length;
          return `
            <div class="card module-card" style="${done ? 'border-color:rgba(16,185,129,0.5);' : ''}">
              <div class="module-card-top">
                <span class="badge badge-primary">Curs ${c.number} • ${c.badge}</span>
                <button class="syllabus-check" data-ccheck="${c.id}" title="Marchează ca parcurs" style="${done ? 'background:var(--success);border-color:var(--success);' : ''}">${done ? '✓' : ''}</button>
              </div>
              <h3 class="module-title">${c.shortTitle}</h3>
              <p class="module-desc">${c.summary}</p>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                <button class="btn btn-primary btn-sm" data-clesson="${c.id}">📚 Lecție</button>
                <button class="btn btn-sm" data-cquiz="Curs ${c.number}">🎯 Grilă (${qCount})</button>
                <button class="btn btn-sm" data-clab="${c.labLink.view}|${c.labLink.id || ''}">▶ Practică</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📋 Evaluare &amp; Bibliografie din Curs 1</h3>
        </div>
        <div class="grid-2">
          <div class="metric-box">
            <strong>Sistem de notare:</strong>
            <ul style="margin:6px 0 0;padding-left:18px;color:var(--text-muted);">
              <li><strong>Examen scris:</strong> 50% (Nota 1) — + maxim <strong>2 puncte bonus</strong> din testele grilă opționale de la finalul cursurilor!</li>
              <li><strong>Laborator:</strong> 50% (Nota 2) — implementări în <strong>Python</strong>.</li>
            </ul>
          </div>
          <div class="metric-box">
            <strong>Bibliografie recomandată:</strong>
            <ul style="margin:6px 0 0;padding-left:18px;color:var(--text-muted);">
              <li>S. Skiena — <em>The Algorithm Design Manual</em></li>
              <li>T.H. Cormen, C.E. Leiserson, R.R. Rivest — <em>Introducere în algoritmi</em></li>
              <li>D. Zaharie — <em>Introducere în proiectarea și analiza algoritmilor</em></li>
            </ul>
          </div>
        </div>
      </div>
    `;

    document.getElementById('heroQuizBtn').addEventListener('click', () => navigate('quiz', 'Toate'));
    document.getElementById('heroLabBtn').addEventListener('click', () => navigate('lab', 'russe'));

    container.querySelectorAll('[data-ccheck]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); toggleCourseLearned(btn.dataset.ccheck); });
    });
    container.querySelectorAll('[data-clesson]').forEach(btn => {
      btn.addEventListener('click', () => navigate('lessons', btn.dataset.clesson));
    });
    container.querySelectorAll('[data-cquiz]').forEach(btn => {
      btn.addEventListener('click', () => navigate('quiz', btn.dataset.cquiz));
    });
    container.querySelectorAll('[data-clab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [v, id] = btn.dataset.clab.split('|');
        navigate(v, id || undefined);
      });
    });
  }

  // ==================== LESSONS (CURS 1-6) ====================
  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderLessons() {
    const container = document.getElementById('view-lessons');
    const course = window.COURSES.find(c => c.id === currentCourseId) || window.COURSES[0];
    const done = progress.learnedCourses.includes(course.id);
    const codeText = currentCodeTab === 'pseudo' ? course.pseudocode : course.python;

    container.innerHTML = `
      <div class="theory-layout">
        <div class="card theory-list" style="padding:12px;">
          <div class="theory-cat-label">Cele 8 Cursuri</div>
          ${window.COURSES.map(c => `
            <button class="theory-btn ${c.id === course.id ? 'active' : ''}" data-cid="${c.id}">
              <span>${c.shortTitle}</span>
              <span>${progress.learnedCourses.includes(c.id) ? '✅' : ''}</span>
            </button>
          `).join('')}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-primary">Curs ${course.number} • ${course.badge}</span>
              <h2 style="margin:6px 0 0;font-size:1.35rem;">${course.title}</h2>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm ${done ? 'btn-success' : ''}" id="lToggleDoneBtn">
                ${done ? '✅ Parcurs' : '☐ Marchează parcurs'}
              </button>
              <button class="btn btn-sm" id="lQuizBtn">🎯 Grilă Curs ${course.number}</button>
              <button class="btn btn-primary btn-sm" id="lLabBtn">${course.labLink.label}</button>
            </div>
          </div>

          <p style="color:var(--text-muted);margin-top:4px;">${course.summary}</p>

          ${course.sections.map(sec => `
            <div style="margin-top:18px;">
              <h3 style="margin:0 0 8px;font-size:1.04rem;color:var(--accent);">${sec.heading}</h3>
              <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:0.92rem;">
                ${sec.bullets.map(b => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}

          <div style="margin-top:22px;">
            <div class="code-tabs">
              <div class="tab-group">
                <button class="tab-btn ${currentCodeTab === 'pseudo' ? 'active' : ''}" data-ctab="pseudo">Pseudocod din curs</button>
                <button class="tab-btn ${currentCodeTab === 'python' ? 'active' : ''}" data-ctab="python">Python (Laborator)</button>
              </div>
              <button class="btn btn-sm" id="lCopyBtn">📋 Copiază</button>
            </div>
            <pre class="code-block"><code>${escapeHtml(codeText)}</code></pre>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-cid]').forEach(btn => {
      btn.addEventListener('click', () => { currentCourseId = btn.dataset.cid; renderLessons(); });
    });
    container.querySelectorAll('[data-ctab]').forEach(btn => {
      btn.addEventListener('click', () => { currentCodeTab = btn.dataset.ctab; renderLessons(); });
    });
    document.getElementById('lToggleDoneBtn').addEventListener('click', () => toggleCourseLearned(course.id));
    document.getElementById('lQuizBtn').addEventListener('click', () => navigate('quiz', `Curs ${course.number}`));
    document.getElementById('lLabBtn').addEventListener('click', () => navigate(course.labLink.view, course.labLink.id || undefined));
    document.getElementById('lCopyBtn').addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(codeText).then(() => toast('Cod copiat! 📋'));
    });
  }

  // ==================== EFFICIENCY & Θ, O, Ω & MASTER (CURS 3-8) ====================
  function renderEfficiency() {
    const container = document.getElementById('view-efficiency');
    container.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">🧮 Calculator Teorema „Master” (Curs 8, notația din curs)</h3>
          <span class="badge badge-accent">T(n) = k · T(n / m) + Θ(nᵈ)</span>
        </div>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0;">
          În notația din curs: <code>m</code> = nr. de subprobleme în care se împarte problema, <code>k</code> = nr. de subprobleme rezolvate efectiv, <code>d</code> = exponentul costului de divizare/combinare <code>T_DC(n) ∈ Θ(nᵈ)</code>.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;margin-bottom:12px;">
          <div>
            <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">k (rezolvate)</label>
            <input id="mK" type="number" min="1" step="1" value="2" class="input" style="width:90px;font-family:var(--font-mono);" />
          </div>
          <div>
            <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">m (împărțire)</label>
            <input id="mM" type="number" min="2" step="1" value="2" class="input" style="width:90px;font-family:var(--font-mono);" />
          </div>
          <div>
            <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">d (exponent T_DC)</label>
            <input id="mD" type="number" min="0" step="0.5" value="1" class="input" style="width:90px;font-family:var(--font-mono);" />
          </div>
          <button class="btn btn-primary btn-sm" id="mCalcBtn">Calculează</button>
          <button class="btn btn-sm" data-mp="2,2,0">Maxim (k=2, m=2, d=0)</button>
          <button class="btn btn-sm" data-mp="1,2,0">Căutare binară (1,2,0)</button>
          <button class="btn btn-sm" data-mp="2,2,1">MergeSort (2,2,1)</button>
        </div>
        <div class="callout callout-info" id="mResBox" style="margin:0;"></div>
      </div>

      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">⚖️ Comparator T₁(n) vs T₂(n) (Curs 4, pag. 10)</h3>
          </div>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0;">
            Exemplul din curs: <code>T₁(n) = 10n + 10</code> (liniar) vs <code>T₂(n) = n²</code> (pătratic). Testează diverse valori ale lui <code>n</code>!
          </p>
          <div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;">
            <label style="font-size:0.84rem;font-weight:600;">n = <strong id="effNVal">15</strong></label>
            <input type="range" id="effNSlider" min="1" max="100" value="15" style="flex:1;" />
          </div>
          <div class="callout callout-info" id="effCompResult" style="margin:0;"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">📐 Reguli Structuri Fundamentale (Curs 5)</h3>
          </div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:0.88rem;">
            <li><strong>Secvențial (A₁; A₂; ...; Aₖ):</strong> <code>Θ(max{g₁, ..., gₖ})</code></li>
            <li><strong>Condițional (IF-THEN-ELSE):</strong> <code>O(max{g₁, g₂})</code> și <code>Ω(min{g₁, g₂})</code></li>
            <li><strong>k cicluri FOR suprapuse (1..n):</strong> <code>Θ(nᵏ)</code></li>
            <li><strong>Limite variabile (m ← 3·m):</strong> <code>3 + 3² + ... + 3ⁿ = Θ(3ⁿ)</code></li>
            <li><strong>Relație cheie:</strong> <code>Θ(g(n)) = O(g(n)) ∩ Ω(g(n))</code></li>
          </ul>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h3 class="card-title">⏱️ Comparație Ordine de Creștere (Curs 4, pag. 11–12 • 1 operație = 10⁻⁹ sec)</h3>
        </div>
        <div style="overflow-x:auto;">
          <table class="ref-table">
            <thead>
              <tr><th>n</th><th>log₂n</th><th>n</th><th>n log₂n</th><th>n²</th><th>2ⁿ</th><th>n!</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>10</strong></td><td>3.3 (3·10⁻⁹ s)</td><td>10 (10⁻⁸ s)</td><td>33 (3·10⁻⁸ s)</td><td>100 (10⁻⁷ s)</td><td>1024 (10⁻⁶ s)</td><td>3.6·10⁶ (0.003 s)</td></tr>
              <tr><td><strong>100</strong></td><td>6.6 (6·10⁻⁹ s)</td><td>100 (10⁻⁷ s)</td><td>664 (6·10⁻⁷ s)</td><td>10⁴ (10⁻⁵ s)</td><td style="color:var(--danger);font-weight:700;">10³⁰ (10¹³ ani)</td><td style="color:var(--danger);font-weight:700;">10¹⁵⁷ (10¹⁴⁰ ani)</td></tr>
              <tr><td><strong>1000</strong></td><td>10 (10⁻⁸ s)</td><td>10³ (10⁻⁶ s)</td><td>9965 (9·10⁻⁶ s)</td><td>10⁶ (0.001 s)</td><td style="color:var(--danger);font-weight:700;">10³⁰¹ (10²⁸⁴ ani)</td><td style="color:var(--danger);font-weight:700;">10²⁵⁶⁷ (10²⁵⁵⁰ ani)</td></tr>
              <tr><td><strong>10000</strong></td><td>13 (1.3·10⁻⁸ s)</td><td>10⁴ (10⁻⁵ s)</td><td>132877 (10⁻³ s)</td><td>10⁸ (0.1 s)</td><td style="color:var(--danger);font-weight:700;">10³⁰¹⁰ (10²⁹⁹³ ani)</td><td style="color:var(--danger);font-weight:700;">10³⁵⁶⁵⁹ (10³⁵⁶⁴² ani)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📊 Clase de eficiență frecvente (Curs 5, pag. 9)</h3>
        </div>
        <table class="ref-table">
          <thead><tr><th>Denumire clasă</th><th>Notație asimptotică</th><th>Exemplu din curs</th></tr></thead>
          <tbody>
            <tr><td>Logaritmic</td><td><code>O(lg n)</code></td><td>Căutare binară</td></tr>
            <tr><td>Liniar</td><td><code>O(n)</code></td><td>Căutare secvențială, Suma / Minim vector</td></tr>
            <tr><td>Pătratic</td><td><code>O(n²)</code></td><td>Sortare prin inserție, selecție, Bubble Sort</td></tr>
            <tr><td>Cubic</td><td><code>O(n³)</code></td><td>Înmulțirea a două matrici n×n</td></tr>
            <tr><td>Exponențial</td><td><code>O(2ⁿ)</code></td><td>Prelucrarea tuturor submulțimilor unei mulțimi cu n elemente</td></tr>
            <tr><td>Factorial</td><td><code>O(n!)</code></td><td>Prelucrarea tuturor permutărilor de ordin n</td></tr>
          </tbody>
        </table>
      </div>
    `;

    function updateComp() {
      const n = Number(document.getElementById('effNSlider').value);
      document.getElementById('effNVal').textContent = n;
      const t1 = 10 * n + 10;
      const t2 = n * n;
      const winner = t1 < t2
        ? 'T₁(n) = 10n + 10 este MAI RAPID! (Pentru n > 10 câștigă ordinul liniar.)'
        : t1 > t2
          ? 'T₂(n) = n² este mai mic doar pentru valori mici ale lui n (n ≤ 10)!'
          : 'Sunt egale în acest punct!';
      document.getElementById('effCompResult').innerHTML = `
        <div><code>T₁(${n}) = 10·${n} + 10 = <strong>${t1}</strong></code> vs <code>T₂(${n}) = ${n}² = <strong>${t2}</strong></code></div>
        <div style="margin-top:6px;">${winner}</div>
      `;
    }
    document.getElementById('effNSlider').addEventListener('input', updateComp);
    updateComp();

    function solveMaster() {
      const k = Number(document.getElementById('mK').value);
      const m = Number(document.getElementById('mM').value);
      const d = Number(document.getElementById('mD').value);
      const box = document.getElementById('mResBox');
      if (!(k >= 1 && m > 1 && d >= 0)) {
        box.innerHTML = 'Teorema Master cere <strong>k ≥ 1</strong>, <strong>m &gt; 1</strong> și <strong>d ≥ 0</strong>.';
        return;
      }
      const md = Math.pow(m, d);
      const eps = 1e-6;
      let caz = '', rez = '';
      if (k < md - eps) {
        caz = `Cazul 1: k (${k}) < mᵈ (${md.toFixed(2).replace(/\.00$/, '')})`;
        rez = d === 0 ? 'Θ(1)' : d === 1 ? 'Θ(n)' : `Θ(n^${d})`;
      } else if (Math.abs(k - md) <= eps) {
        caz = `Cazul 2: k (${k}) == mᵈ (${md.toFixed(2).replace(/\.00$/, '')})`;
        rez = d === 0 ? 'Θ(lg n)' : d === 1 ? 'Θ(n lg n)' : `Θ(n^${d} lg n)`;
      } else {
        const exp = Math.log(k) / Math.log(m);
        const expStr = Number.isInteger(exp) ? String(exp) : exp.toFixed(2);
        caz = `Cazul 3: k (${k}) > mᵈ (${md.toFixed(2).replace(/\.00$/, '')})`;
        rez = expStr === '1' ? 'Θ(n)' : `Θ(n^${expStr})`;
      }
      box.innerHTML = `<strong>${caz}</strong> ⇒ <code>T(n) ∈ ${rez}</code>`;
    }
    document.getElementById('mCalcBtn').addEventListener('click', solveMaster);
    container.querySelectorAll('[data-mp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [k, m, d] = btn.dataset.mp.split(',');
        document.getElementById('mK').value = k;
        document.getElementById('mM').value = m;
        document.getElementById('mD').value = d;
        solveMaster();
      });
    });
    solveMaster();
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    applyTheme(progress.theme);
    updateProgressUI();

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      progress.theme = progress.theme === 'dark' ? 'light' : 'dark';
      applyTheme(progress.theme);
      saveProgress();
    });

    document.getElementById('openSidebarBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
    });
    document.getElementById('closeSidebarBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
    });

    navigate('dashboard');
  }

  document.addEventListener('DOMContentLoaded', init);

  return { navigate, recordQuizCorrect, toast };
})();
