// ==========================================================
// AlgoLab — Interfața Laboratorului Interactiv (Cursurile 1–5)
// ==========================================================

window.LabView = (function () {
  let activeTool = 'russe';
  let succStep = 0;
  let sentStep = 0;
  let graphStep = 0;
  let hanoiStep = 0;

  let inputs = {
    russeA: 27,
    russeB: 82,
    euclidA: 48,
    euclidB: 18,
    succStr: '6309487521',
    sentArr: '12, 7, 25, 4, 19, 8',
    sentTarget: 19,
    distArr: '2, 1, 4, 1, 3',
    hanoiN: 3,
    permN: 3,
    powX: 2,
    powN: 16
  };

  function init(toolId) {
    if (toolId) activeTool = toolId;
    succStep = 0;
    sentStep = 0;
    graphStep = 0;
    hanoiStep = 0;
    render();
  }

  function render() {
    const container = document.getElementById('view-lab');
    const tools = [
      { id: 'russe', label: '✖️ Russe (C2)' },
      { id: 'euclid', label: '➗ Euclid (C2)' },
      { id: 'successor', label: '🔢 Succesor (C2)' },
      { id: 'sentinel', label: '🚩 Fanion (C3)' },
      { id: 'distinct', label: '🔍 Distincte 4V (C5)' },
      { id: 'hanoi', label: '🗼 Hanoi (C7)' },
      { id: 'perms', label: '🔀 Permutări (C7)' },
      { id: 'power', label: '⚡ Putere xⁿ (C7)' },
      { id: 'graph_ag', label: '🕸️ Traseu A→G (C1)' }
    ];

    container.innerHTML = `
      <div class="viz-toolbar">
        <div class="viz-toolbar-group">
          ${tools.map(t => `
            <button class="btn btn-sm ${t.id === activeTool ? 'btn-primary' : ''}" data-tool="${t.id}">${t.label}</button>
          `).join('')}
        </div>
      </div>
      <div id="labBody"></div>
    `;

    container.querySelectorAll('[data-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.tool;
        succStep = 0; sentStep = 0; graphStep = 0; hanoiStep = 0;
        render();
      });
    });

    if (activeTool === 'russe') renderRusse();
    else if (activeTool === 'euclid') renderEuclid();
    else if (activeTool === 'successor') renderSuccessor();
    else if (activeTool === 'sentinel') renderSentinel();
    else if (activeTool === 'distinct') renderDistinct();
    else if (activeTool === 'hanoi') renderHanoi();
    else if (activeTool === 'perms') renderPerms();
    else if (activeTool === 'power') renderPower();
    else if (activeTool === 'graph_ag') renderGraphAG();
  }

  // 1. Înmulțirea à la Russe
  function renderRusse() {
    const res = window.LabEngine.runRusse(inputs.russeA, inputs.russeB);
    document.getElementById('labBody').innerHTML = `
      <div class="viz-grid">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Înmulțirea à la Russe (Curs 2, Exemplul 4)</h3>
            <span class="badge badge-primary">⌊log₂ a⌋ = ${res.doublings} dublări</span>
          </div>
          <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:16px;">
            <div>
              <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">a (împărțit la 2)</label>
              <input id="inRusseA" type="number" min="1" max="10000" class="input" style="width:110px;font-family:var(--font-mono);" value="${inputs.russeA}" />
            </div>
            <div>
              <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">b (dublat)</label>
              <input id="inRusseB" type="number" min="0" max="10000" class="input" style="width:110px;font-family:var(--font-mono);" value="${inputs.russeB}" />
            </div>
            <button class="btn btn-primary btn-sm" id="runRusseBtn">Calculează</button>
            <button class="btn btn-sm" id="swapRusseBtn">⇄ Schimbă a ↔ b (vezi eficiența!)</button>
          </div>

          <table class="state-table">
            <thead>
              <tr><th>Pas</th><th>a (÷ 2)</th><th>b (× 2)</th><th>a impar? (Păstrăm?)</th><th>Sumă parțială</th></tr>
            </thead>
            <tbody>
              ${res.rows.map((r, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td><strong>${r.a}</strong></td>
                  <td class="${r.keep ? 'done' : ''}">${r.b}</td>
                  <td class="${r.keep ? 'done' : ''}">${r.keep ? '✔ DA (bit 1)' : '✗ NU (bit 0)'}</td>
                  <td>${r.sumSoFar}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="step-explanation" style="margin-top:14px;">
            <span>✅</span>
            <span><strong>${inputs.russeA} × ${inputs.russeB} = ${res.total}</strong> • Reprezentarea binară a lui ${inputs.russeA} este <code>${res.binary}₂</code> (${res.doublings} înmulțiri cu 2).</span>
          </div>
        </div>

        <div class="inspector-stack">
          <div class="card">
            <h4 class="card-title" style="margin-bottom:8px;">De ce funcționează? (Răspunsuri Curs 2)</h4>
            <ul style="margin:0;padding-left:18px;font-size:0.86rem;color:var(--text-muted);display:flex;flex-direction:column;gap:8px;">
              <li><strong>Finitudine:</strong> împărțind a &gt; 0 succesiv la 2, coloana scade strict până la 1.</li>
              <li><strong>Corectitudine:</strong> resturile împărțirii la 2 sunt exact cifrele lui <code>a</code> în <strong>baza 2</strong>.</li>
              <li><strong>Ordinea factorilor contează!</strong> Încearcă butonul <em>Schimbă a ↔ b</em>: numărul de pași este <code>⌊log₂(a)⌋ + 1</code>, deci e mai eficient să pui factorul mai mic primul.</li>
            </ul>
          </div>
          <div class="card">
            <h4 class="card-title" style="margin-bottom:8px;">Cod Python din curs</h4>
            <pre class="code-block"><code>def inmultire_ruseasca(a, b):
    rezultat = 0
    while a &gt; 0:
        if a % 2 == 1:
            rezultat += b
        a //= 2
        b *= 2
    return rezultat</code></pre>
          </div>
        </div>
      </div>
    `;

    document.getElementById('runRusseBtn').addEventListener('click', () => {
      inputs.russeA = Math.max(1, Number(document.getElementById('inRusseA').value) || 27);
      inputs.russeB = Math.max(0, Number(document.getElementById('inRusseB').value) || 82);
      renderRusse();
    });
    document.getElementById('swapRusseBtn').addEventListener('click', () => {
      const tmp = inputs.russeA;
      inputs.russeA = Math.max(1, inputs.russeB);
      inputs.russeB = tmp;
      renderRusse();
    });
  }

  // 2. Algoritmul lui Euclid
  function renderEuclid() {
    const res = window.LabEngine.runEuclid(inputs.euclidA, inputs.euclidB);
    document.getElementById('labBody').innerHTML = `
      <div class="viz-grid">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Algoritmul lui Euclid — cmmdc(a, b) (Curs 2, Exemplul 2)</h3>
            <span class="badge badge-success">cmmdc = ${res.gcd}</span>
          </div>
          <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:16px;">
            <div>
              <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">a (deîmpărțit)</label>
              <input id="inEucA" type="number" min="1" class="input" style="width:110px;font-family:var(--font-mono);" value="${inputs.euclidA}" />
            </div>
            <div>
              <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">b (împărțitor)</label>
              <input id="inEucB" type="number" min="1" class="input" style="width:110px;font-family:var(--font-mono);" value="${inputs.euclidB}" />
            </div>
            <button class="btn btn-primary btn-sm" id="runEucBtn">Rulează Euclid</button>
          </div>

          <table class="state-table">
            <thead>
              <tr><th>Pas</th><th>Deîmpărțit (d)</th><th>Împărțitor (i)</th><th>Rest (r = d MOD i)</th><th>Relație Euclid</th></tr>
            </thead>
            <tbody>
              ${res.steps.map(s => `
                <tr>
                  <td>${s.step}</td>
                  <td>${s.d}</td>
                  <td class="${s.r === 0 ? 'done' : ''}">${s.i}</td>
                  <td class="${s.r === 0 ? 'highlight' : ''}">${s.r}</td>
                  <td><code>${s.expr}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="step-explanation" style="margin-top:14px;">
            <span>💡</span>
            <span>Șirul resturilor este strict descrescător până la <code>r = 0</code> (finitudine). Ultimul rest nenul (împărțitorul din ultima linie) este <strong>cmmdc(${inputs.euclidA}, ${inputs.euclidB}) = ${res.gcd}</strong>.</span>
          </div>
        </div>

        <div class="card">
          <h4 class="card-title" style="margin-bottom:10px;">Pseudocod (Varianta WHILE &amp; REPEAT din curs)</h4>
          <pre class="code-block"><code>cmmdc(int a, b)          // Varianta WHILE
  d = a; i = b
  r = d MOD i
  while r != 0 do
    d = i; i = r
    r = d MOD i
  endwhile
  return i</code></pre>
        </div>
      </div>
    `;

    document.getElementById('runEucBtn').addEventListener('click', () => {
      inputs.euclidA = Math.max(1, Number(document.getElementById('inEucA').value) || 48);
      inputs.euclidB = Math.max(1, Number(document.getElementById('inEucB').value) || 18);
      renderEuclid();
    });
  }

  // 3. Problema Succesorului
  function renderSuccessor() {
    const res = window.LabEngine.runSuccessor(inputs.succStr);
    const trace = res.trace || [];
    succStep = Math.min(succStep, Math.max(0, trace.length - 1));
    const cur = trace[succStep];

    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Problema Succesorului (Curs 2 — Slide-uri în plus)</h3>
          <span class="badge badge-accent">3 subalgoritmi: Identifica, Minim, Inversare</span>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;">
          <label style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Număr (cifre distincte):</label>
          <input id="inSucc" class="input" style="width:180px;font-family:var(--font-mono);" maxlength="10" value="${inputs.succStr}" />
          <button class="btn btn-primary btn-sm" id="runSuccBtn">Aplică</button>
          <button class="btn btn-sm" id="presetSuccBtn">Exemplul din curs (6309487521)</button>
        </div>

        ${cur ? `
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:22px 10px;background:var(--bg-input);border-radius:10px;border:1px solid var(--border);">
            ${cur.arr.map((digit, idx) => {
              const isHl = cur.highlight.includes(idx);
              return `
                <div style="text-align:center;">
                  <div style="width:46px;height:52px;border-radius:9px;display:grid;place-items:center;font-family:var(--font-mono);font-size:1.35rem;font-weight:800;border:2px solid ${isHl ? 'var(--warning)' : 'var(--border-strong)'};background:${isHl ? 'var(--warning-soft)' : 'var(--bg-card)'};color:${isHl ? 'var(--warning)' : 'var(--text)'};">
                    ${digit}
                  </div>
                  <div style="font-size:0.72rem;color:var(--text-faint);margin-top:4px;">${idx + 1}</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="step-explanation">
            <span>📌</span>
            <span><strong>${cur.title}:</strong> ${cur.desc}</span>
          </div>

          <div class="playback-bar">
            <div class="playback-btns">
              <button class="btn btn-sm" id="succPrev" ${succStep === 0 ? 'disabled' : ''}>◀ Pas anterior</button>
              <button class="btn btn-primary btn-sm" id="succNext" ${succStep >= trace.length - 1 ? 'disabled' : ''}>Pas următor ▶</button>
              <span class="step-counter">${succStep + 1} / ${trace.length}</span>
            </div>
          </div>
        ` : `<p>${res.error}</p>`}
      </div>
    `;

    document.getElementById('runSuccBtn').addEventListener('click', () => {
      inputs.succStr = document.getElementById('inSucc').value || '6309487521';
      succStep = 0;
      renderSuccessor();
    });
    document.getElementById('presetSuccBtn').addEventListener('click', () => {
      inputs.succStr = '6309487521';
      succStep = 0;
      renderSuccessor();
    });
    const p = document.getElementById('succPrev');
    const n = document.getElementById('succNext');
    if (p) p.addEventListener('click', () => { succStep--; renderSuccessor(); });
    if (n) n.addEventListener('click', () => { succStep++; renderSuccessor(); });
  }

  // 4. Căutare cu Santinelă / Fanion (Curs 3)
  function renderSentinel() {
    const parsed = inputs.sentArr.split(/[\s,]+/).map(Number).filter(x => !Number.isNaN(x));
    const arr = parsed.length >= 2 ? parsed : [12, 7, 25, 4, 19, 8];
    const res = window.LabEngine.runSentinelSearch(arr, inputs.sentTarget);
    sentStep = Math.min(sentStep, res.steps.length - 1);
    const cur = res.steps[sentStep];

    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Căutare Secvențială cu Santinelă / Fanion (Curs 3, pag. 30–31)</h3>
          <span class="badge badge-purple">T_mediu(n) = (n + 2) / 2 = ${((arr.length + 2) / 2).toFixed(1)}</span>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;">
          <label style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Tablou x[1..n]:</label>
          <input id="inSentArr" class="input" style="width:210px;font-family:var(--font-mono);" value="${inputs.sentArr}" />
          <label style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Valoare căutată v:</label>
          <input id="inSentTarget" type="number" class="input" style="width:85px;font-family:var(--font-mono);" value="${inputs.sentTarget}" />
          <button class="btn btn-primary btn-sm" id="runSentBtn">Aplică</button>
        </div>

        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:24px 10px;background:var(--bg-input);border-radius:10px;border:1px solid var(--border);">
          ${cur.ext.map((val, idx) => {
            const isSent = idx === arr.length;
            const isCur = idx === cur.idx;
            let bg = isSent ? 'var(--purple-soft)' : 'var(--bg-card)';
            let border = isSent ? 'var(--purple)' : 'var(--border-strong)';
            if (isCur) {
              bg = cur.found ? 'var(--success-soft)' : isSent ? 'var(--danger-soft)' : 'var(--warning-soft)';
              border = cur.found ? 'var(--success)' : isSent ? 'var(--danger)' : 'var(--warning)';
            }
            return `
              <div style="text-align:center;">
                <div style="width:54px;height:52px;border-radius:9px;display:grid;place-items:center;font-family:var(--font-mono);font-size:1.15rem;font-weight:700;border:2px solid ${border};background:${bg};">
                  ${val}
                </div>
                <div style="font-size:0.72rem;color:${isSent ? 'var(--purple)' : 'var(--text-faint)'};margin-top:4px;font-weight:${isSent ? '700' : '400'};">
                  ${isSent ? 'FANION' : `x[${idx + 1}]`}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="step-explanation">
          <span>🚩</span>
          <span>${cur.msg}</span>
        </div>

        <div class="playback-bar">
          <div class="playback-btns">
            <button class="btn btn-sm" id="sentPrev" ${sentStep === 0 ? 'disabled' : ''}>◀ Înapoi</button>
            <button class="btn btn-primary btn-sm" id="sentNext" ${sentStep >= res.steps.length - 1 ? 'disabled' : ''}>Pas următor ▶</button>
            <span class="step-counter">Comparații: ${cur.comps} • Pas ${sentStep + 1} / ${res.steps.length}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById('runSentBtn').addEventListener('click', () => {
      inputs.sentArr = document.getElementById('inSentArr').value;
      inputs.sentTarget = Number(document.getElementById('inSentTarget').value);
      sentStep = 0;
      renderSentinel();
    });
    document.getElementById('sentPrev').addEventListener('click', () => { sentStep--; renderSentinel(); });
    document.getElementById('sentNext').addEventListener('click', () => { sentStep++; renderSentinel(); });
  }

  // 5. Elemente Distincte — 4 Variante (Curs 5)
  function renderDistinct() {
    const parsed = inputs.distArr.split(/[\s,]+/).map(Number).filter(x => !Number.isNaN(x) && x >= 1);
    const arr = parsed.length >= 2 ? parsed : [2, 1, 4, 1, 3];
    const res = window.LabEngine.runDistinct4(arr);

    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Studiu de caz: Verificare Elemente Distincte (Curs 5, pag. 10–13)</h3>
          <span class="badge badge-accent">Valori din {1..n}, cel mult 1 pereche identică</span>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;">
          <label style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">x[1..n]:</label>
          <input id="inDistArr" class="input" style="width:210px;font-family:var(--font-mono);" value="${inputs.distArr}" />
          <button class="btn btn-primary btn-sm" id="runDistBtn">Compară toate 4 variantele</button>
          <button class="btn btn-sm" data-dpreset="2, 1, 4, 1, 3">Duplicat [2,1,4,1,3]</button>
          <button class="btn btn-sm" data-dpreset="2, 1, 4, 5, 3">Distincte [2,1,4,5,3]</button>
        </div>

        <table class="ref-table" style="margin-bottom:16px;">
          <thead>
            <tr><th>Variantă din Curs 5</th><th>Operații pe inputul curent</th><th>Complexitate Timp</th><th>Spațiu suplimentar</th><th>Rezultat</th></tr>
          </thead>
          <tbody>
            ${res.variants.map(v => `
              <tr>
                <td><strong>${v.name}</strong></td>
                <td><code>${v.ops}</code></td>
                <td><code>${v.time}</code></td>
                <td><code>${v.mem}</code></td>
                <td><span class="badge ${v.res ? 'badge-success' : 'badge-danger'}">${v.res ? 'Distincte (True)' : 'Există duplicat (False)'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="grid-2">
          <div class="metric-box">
            <strong>Tabel de frecvențe f[1..${res.n}] (Var. 2 &amp; 3):</strong>
            <div style="margin-top:8px;font-family:var(--font-mono);">
              ${res.freq.map((cnt, idx) => `<span class="ds-pill" style="margin-right:4px;">f[${idx + 1}]=${cnt}</span>`).join('')}
            </div>
          </div>
          <div class="metric-box">
            <strong>Verificare Suma lui Gauss (Var. 4):</strong>
            <div style="margin-top:8px;font-family:var(--font-mono);">
              Suma elementelor = <strong>${res.sum}</strong> vs n(n+1)/2 = <strong>${res.expected}</strong>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('runDistBtn').addEventListener('click', () => {
      inputs.distArr = document.getElementById('inDistArr').value;
      renderDistinct();
    });
    document.querySelectorAll('[data-dpreset]').forEach(btn => {
      btn.addEventListener('click', () => {
        inputs.distArr = btn.dataset.dpreset;
        renderDistinct();
      });
    });
  }

  // 6. Graful exact din Curs 1 (A -> G)
  function renderGraphAG() {
    const { graph, steps } = window.LabEngine.runCurs1Graph();
    graphStep = Math.min(graphStep, steps.length - 1);
    const cur = steps[graphStep];
    const { nodes, edges } = graph;
    const nodeById = {};
    nodes.forEach(n => { nodeById[n.id] = n; });

    const isPathEdge = (u, v) => {
      for (let i = 0; i < cur.finalPath.length - 1; i++) {
        const a = cur.finalPath[i], b = cur.finalPath[i + 1];
        if ((a === u && b === v) || (a === v && b === u)) return true;
      }
      return false;
    };

    document.getElementById('labBody').innerHTML = `
      <div class="viz-grid">
        <div class="card viz-canvas-card">
          <div class="card-header">
            <h3 class="card-title">Traseul cel mai scurt A → G (exact graful din Curs 1, pag. 7–8)</h3>
            <span class="badge badge-success">Optim: A → C → D → E → G (cost 15)</span>
          </div>

          <div class="viz-stage">
            <svg class="graph-svg" viewBox="0 0 680 410">
              ${edges.map(e => {
                const a = nodeById[e.u], b = nodeById[e.v];
                const hl = isPathEdge(e.u, e.v);
                const lx = (a.x + b.x) / 2, ly = (a.y + b.y) / 2;
                return `
                  <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${hl ? '#ef4444' : '#475569'}" stroke-width="${hl ? 4.2 : 2.2}" />
                  <rect x="${lx - 12}" y="${ly - 10}" width="24" height="20" rx="6" fill="#0f172a" stroke="${hl ? '#ef4444' : '#64748b'}" />
                  <text x="${lx}" y="${ly + 4}" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700" font-family="JetBrains Mono">${e.w}</text>
                `;
              }).join('')}
              ${nodes.map(n => {
                const fill = cur.finalPath.includes(n.id) ? '#059669' : cur.active === n.id ? '#6366f1' : cur.done[n.id] ? '#0891b2' : '#1e293b';
                return `
                  <circle cx="${n.x}" cy="${n.y}" r="22" fill="${fill}" stroke="#cbd5e1" stroke-width="2.5" />
                  <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">${n.label}</text>
                `;
              }).join('')}
            </svg>
          </div>

          <div class="step-explanation">
            <span>🗺️</span>
            <span>${cur.msg}</span>
          </div>

          <div class="playback-bar">
            <div class="playback-btns">
              <button class="btn btn-sm" id="gReset">⏮ Reset</button>
              <button class="btn btn-sm" id="gPrev" ${graphStep === 0 ? 'disabled' : ''}>◀ Înapoi</button>
              <button class="btn btn-primary btn-sm" id="gNext" ${graphStep >= steps.length - 1 ? 'disabled' : ''}>Înainte ▶</button>
              <button class="btn btn-sm" id="gEnd">⏭ Arată traseul optim</button>
              <span class="step-counter">${graphStep + 1} / ${steps.length}</span>
            </div>
          </div>
        </div>

        <div class="card">
          <h4 class="card-title" style="margin-bottom:10px;">Distanțe minime din A</h4>
          <table class="state-table">
            <thead><tr><th>Nod</th><th>Distanță d[]</th><th>Părinte</th><th>Fixat?</th></tr></thead>
            <tbody>
              ${nodes.map(n => `
                <tr>
                  <th>${n.label}</th>
                  <td>${cur.dist[n.id] >= 1e9 ? '∞' : cur.dist[n.id]}</td>
                  <td>${cur.parent[n.id] === -1 ? '-' : nodes[cur.parent[n.id]].label}</td>
                  <td>${cur.done[n.id] ? '✅' : '—'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('gReset').addEventListener('click', () => { graphStep = 0; renderGraphAG(); });
    document.getElementById('gPrev').addEventListener('click', () => { graphStep--; renderGraphAG(); });
    document.getElementById('gNext').addEventListener('click', () => { graphStep++; renderGraphAG(); });
    document.getElementById('gEnd').addEventListener('click', () => { graphStep = steps.length - 1; renderGraphAG(); });
  }

  // 7. Turnurile din Hanoi (Curs 7)
  function renderHanoi() {
    const res = window.LabEngine.runHanoi(inputs.hanoiN);
    hanoiStep = Math.min(hanoiStep, res.steps.length - 1);
    const cur = res.steps[hanoiStep];
    const pegNames = ['S', 'I', 'D'];
    const pegTitles = { S: 'S (Sursă)', I: 'I (Intermediar)', D: 'D (Destinație)' };
    const colors = ['#6366f1', '#22d3ee', '#10b981', '#f59e0b', '#ef4444'];

    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Problema Turnurilor din Hanoi (Curs 7 — Tehnica reducerii)</h3>
          <span class="badge badge-danger">T(n) = 2ⁿ - 1 = ${res.totalMoves} mutări • Θ(2ⁿ)</span>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;">
          <label style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Număr discuri n:</label>
          ${[2, 3, 4, 5].map(k => `<button class="btn btn-sm ${inputs.hanoiN === k ? 'btn-primary' : ''}" data-hn="${k}">${k} discuri (${Math.pow(2, k) - 1} mutări)</button>`).join('')}
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;background:var(--bg-input);border:1px solid var(--border);border-radius:10px;padding:24px 16px 16px;">
          ${pegNames.map(p => {
            const stack = cur.pegs[p];
            return `
              <div style="display:flex;flex-direction:column;align-items:center;">
                <div style="height:170px;width:100%;display:flex;flex-direction:column-reverse;align-items:center;gap:5px;position:relative;padding-bottom:6px;border-bottom:4px solid var(--border-strong);">
                  <div style="position:absolute;bottom:0;top:10px;width:6px;background:var(--border-strong);border-radius:3px;z-index:0;"></div>
                  ${stack.map(disk => {
                    const wPct = 28 + (disk / res.n) * 62;
                    return `<div style="position:relative;z-index:1;width:${wPct}%;height:24px;border-radius:6px;background:${colors[(disk - 1) % colors.length]};color:#fff;font-family:var(--font-mono);font-size:0.78rem;font-weight:700;display:grid;place-items:center;">${disk}</div>`;
                  }).join('')}
                </div>
                <div style="margin-top:8px;font-weight:700;font-size:0.86rem;">${pegTitles[p]}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="step-explanation">
          <span>🗼</span>
          <span>${cur.msg}</span>
        </div>

        <div class="playback-bar">
          <div class="playback-btns">
            <button class="btn btn-sm" id="hReset">⏮ Reset</button>
            <button class="btn btn-sm" id="hPrev" ${hanoiStep === 0 ? 'disabled' : ''}>◀ Înapoi</button>
            <button class="btn btn-primary btn-sm" id="hNext" ${hanoiStep >= res.steps.length - 1 ? 'disabled' : ''}>Mutarea următoare ▶</button>
            <button class="btn btn-sm" id="hEnd">⏭ Final</button>
            <span class="step-counter">Mutare ${hanoiStep} / ${res.totalMoves}</span>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-hn]').forEach(btn => {
      btn.addEventListener('click', () => {
        inputs.hanoiN = Number(btn.dataset.hn);
        hanoiStep = 0;
        renderHanoi();
      });
    });
    document.getElementById('hReset').addEventListener('click', () => { hanoiStep = 0; renderHanoi(); });
    document.getElementById('hPrev').addEventListener('click', () => { hanoiStep--; renderHanoi(); });
    document.getElementById('hNext').addEventListener('click', () => { hanoiStep++; renderHanoi(); });
    document.getElementById('hEnd').addEventListener('click', () => { hanoiStep = res.steps.length - 1; renderHanoi(); });
  }

  // 8. Generarea Permutărilor perm(k) (Curs 7)
  function renderPerms() {
    const res = window.LabEngine.runPerms(inputs.permN);
    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Generarea celor n! Permutări — perm(k) (Curs 7, pag. 33–36)</h3>
          <span class="badge badge-danger">${res.results.length} permutări • ${res.swaps} interschimbări • Θ(n!)</span>
        </div>

        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px;">
          <label style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Dimensiune n:</label>
          ${[2, 3, 4].map(k => `<button class="btn btn-sm ${inputs.permN === k ? 'btn-primary' : ''}" data-pn="${k}">n = ${k} (${k === 2 ? 2 : k === 3 ? 6 : 24} permutări)</button>`).join('')}
        </div>

        <div class="ds-pills" style="gap:8px;">
          ${res.results.map((p, idx) => `<span class="ds-pill">#${idx + 1}: (${p.join(', ')})</span>`).join('')}
        </div>

        <div class="callout callout-info" style="margin-top:16px;margin-bottom:0;">
          <strong>Observație Curs 7:</strong> Pentru <code>n = 3</code>, algoritmul <code>perm(k)</code> (cu interschimbări <code>x[i] ↔ x[k]</code> top-down) generează permutările exact în ordinea din slide-ul 34: <code>(2,3,1), (3,2,1), (3,1,2), (1,3,2), (2,1,3), (1,2,3)</code>.
        </div>
      </div>
    `;

    document.querySelectorAll('[data-pn]').forEach(btn => {
      btn.addEventListener('click', () => {
        inputs.permN = Number(btn.dataset.pn);
        renderPerms();
      });
    });
  }

  // 9. Putere x^n: Forță brută vs. Reducere (Curs 7)
  function renderPower() {
    const res = window.LabEngine.runPowerCompare(inputs.powX, inputs.powN);
    document.getElementById('labBody').innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Calculul puterii xⁿ: Forță brută vs. Tehnica reducerii (Curs 7)</h3>
          <span class="badge badge-success">Reducere: doar ${res.redMuls} înmulțiri vs ${res.bruteMuls} (Forță brută)!</span>
        </div>

        <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;margin-bottom:16px;">
          <div>
            <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">Baza x</label>
            <input id="inPowX" type="number" class="input" style="width:90px;font-family:var(--font-mono);" value="${inputs.powX}" />
          </div>
          <div>
            <label style="display:block;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px;">Exponent n (1..1024)</label>
            <input id="inPowN" type="number" min="1" max="1024" class="input" style="width:110px;font-family:var(--font-mono);" value="${inputs.powN}" />
          </div>
          <button class="btn btn-primary btn-sm" id="runPowBtn">Compară</button>
          <button class="btn btn-sm" data-pown="16">n = 16</button>
          <button class="btn btn-sm" data-pown="64">n = 64</button>
          <button class="btn btn-sm" data-pown="1024">n = 1024</button>
        </div>

        <table class="ref-table" style="margin-bottom:14px;">
          <thead><tr><th>Algoritm din Curs 7</th><th>Înmulțiri efectuate</th><th>Recurență / Complexitate</th></tr></thead>
          <tbody>
            <tr><td><strong>Forță brută <code>Power(x, n)</code></strong></td><td><code>${res.bruteMuls}</code></td><td><code>T(n) = n ∈ Θ(n)</code></td></tr>
            <tr><td><strong>Reducere <code>power5(x, n)</code> (calcul o singură dată!)</strong></td><td><strong style="color:var(--success);font-family:var(--font-mono);">${res.redMuls}</strong></td><td><code>T(n) = T(n/2) + 1 ∈ Θ(log n)</code></td></tr>
            <tr><td><strong>Capcană: <code>pow(x, n/2) * pow(x, n/2)</code> (apel dublu!)</strong></td><td><strong style="color:var(--danger);font-family:var(--font-mono);">${res.badMuls}</strong></td><td><code>T(n) = 2T(n/2) + 1 = n - 1 ∈ Θ(n)</code></td></tr>
          </tbody>
        </table>

        <div class="metric-box">
          <strong>Pașii lui <code>power5(${res.x}, ${res.n})</code>:</strong>
          <div style="margin-top:6px;font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);">
            ${res.redTrace.join(' → ')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('runPowBtn').addEventListener('click', () => {
      inputs.powX = Number(document.getElementById('inPowX').value) || 2;
      inputs.powN = Math.max(1, Math.min(1024, Number(document.getElementById('inPowN').value) || 16));
      renderPower();
    });
    document.querySelectorAll('[data-pown]').forEach(btn => {
      btn.addEventListener('click', () => {
        inputs.powN = Number(btn.dataset.pown);
        renderPower();
      });
    });
  }

  return { init };
})();
