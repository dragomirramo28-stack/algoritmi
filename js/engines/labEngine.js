// ==========================================================
// AlgoLab — Motoare interactive pentru algoritmii din Cursurile 1–5
// ==========================================================

window.LabEngine = (function () {
  // 1. Înmulțirea à la Russe (Curs 2)
  function runRusse(aInit, bInit) {
    let a = Math.max(1, Math.floor(aInit));
    let b = Math.max(0, Math.floor(bInit));
    const rows = [];
    let total = 0;
    while (a > 0) {
      const keep = a % 2 === 1;
      if (keep) total += b;
      rows.push({ a, b, keep, sumSoFar: total });
      a = Math.floor(a / 2);
      b = b * 2;
    }
    const binary = Math.floor(aInit).toString(2);
    const doublings = Math.floor(Math.log2(Math.max(1, Math.floor(aInit))));
    return { rows, total, binary, doublings };
  }

  // 2. Algoritmul lui Euclid (Curs 2)
  function runEuclid(aInit, bInit) {
    let d = Math.max(1, Math.floor(aInit));
    let i = Math.max(1, Math.floor(bInit));
    const steps = [];
    let stepNum = 1;
    while (true) {
      const q = Math.floor(d / i);
      const r = d % i;
      steps.push({ step: stepNum++, d, i, q, r, expr: `${d} = ${i} × ${q} + ${r}` });
      if (r === 0) break;
      d = i;
      i = r;
    }
    return { steps, gcd: i };
  }

  // 3. Problema Succesorului (Curs 2)
  function runSuccessor(digitsStr) {
    const arr = digitsStr.replace(/\D/g, '').split('').map(Number);
    if (arr.length < 2) return { error: 'Introdu cel puțin 2 cifre.' };

    const trace = [];
    trace.push({
      title: 'Inițial',
      arr: [...arr],
      highlight: [],
      desc: `Secvența inițială de ${arr.length} cifre: ${arr.join('')}.`
    });

    // Pas 1: Identifica(x)
    let i = arr.length - 1;
    while (i > 0 && arr[i - 1] >= arr[i]) i--;

    if (i === 0) {
      trace.push({
        title: 'Nu există succesor',
        arr: [...arr],
        highlight: [],
        desc: 'Secvența este descrescătoare (ex. 9876543210) ⇒ nu există succesor!'
      });
      return { trace, hasNext: false };
    }

    trace.push({
      title: 'Pas 1 — Identifica(x)',
      arr: [...arr],
      highlight: [i - 1, i],
      desc: `Parcurgem de la dreapta la stânga: prima pereche cu x[i-1] < x[i] este (${arr[i - 1]}, ${arr[i]}) la pozițiile (1-based) ${i} și ${i + 1}.`
    });

    // Pas 2: Minim(x, i)
    let k = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[k] && arr[j] > arr[i - 1]) k = j;
    }
    trace.push({
      title: 'Pas 2 — Minim(x[i-1..n])',
      arr: [...arr],
      highlight: [i - 1, k],
      desc: `Cel mai mic element din dreapta care îl depășește pe x[i-1] = ${arr[i - 1]} este x[k] = ${arr[k]} (poziția ${k + 1}).`
    });

    // Pas 3: Interschimbare
    [arr[i - 1], arr[k]] = [arr[k], arr[i - 1]];
    trace.push({
      title: 'Pas 3 — Interschimbare x[i-1] ↔ x[k]',
      arr: [...arr],
      highlight: [i - 1, k],
      desc: `Interschimbăm ${arr[k]} cu ${arr[i - 1]} (3 atribuiri + 1 variabilă auxiliară, sau a,b = b,a în Python).`
    });

    // Pas 4: Inversare(x[i..n])
    let l = i, r = arr.length - 1;
    const revIndices = [];
    for (let p = i; p < arr.length; p++) revIndices.push(p);
    while (l < r) {
      [arr[l], arr[r]] = [arr[r], arr[l]];
      l++; r--;
    }
    trace.push({
      title: 'Pas 4 — Inversare(x[i..n])',
      arr: [...arr],
      highlight: revIndices,
      desc: `Inversăm subtabloul x[${i + 1}..${arr.length}] pentru a-l ordona crescător ⇒ Succesorul este ${arr.join('')}.`
    });

    return { trace, hasNext: true, result: arr.join('') };
  }

  // 4. Căutare secvențială cu santinelă / fanion (Curs 3)
  function runSentinelSearch(arr, target) {
    const ext = [...arr, target];
    const steps = [];
    let i = 0;
    let comps = 0;
    while (true) {
      comps++;
      const eq = ext[i] === target;
      steps.push({
        idx: i,
        ext,
        isSentinel: i === arr.length,
        found: eq && i < arr.length,
        comps,
        msg: eq
          ? (i < arr.length
              ? `GĂSIT! x[${i + 1}] == ${target} (după ${comps} comparații).`
              : `Am ajuns la santinela (fanionul) x[${arr.length + 1}] = ${target} ⇒ valoarea NU există în tablou (${comps} comparații).`)
          : `x[${i + 1}] = ${ext[i]} ≠ ${target} ⇒ avansăm i = ${i + 2}.`
      });
      if (eq) break;
      i++;
    }
    return { ext, steps, foundIdx: i < arr.length ? i : -1, comps };
  }

  // 5. Elemente distincte — 4 variante (Curs 5)
  function runDistinct4(arr) {
    const n = arr.length;
    // V1: căutare secvențială dublă
    let v1Ops = 0, v1Distinct = true;
    for (let i = 0; i < n && v1Distinct; i++) {
      for (let j = i + 1; j < n; j++) {
        v1Ops++;
        if (arr[i] === arr[j]) { v1Distinct = false; break; }
      }
    }

    // V2: tabel de frecvențe complet
    const freq2 = Array(n + 1).fill(0);
    let v2Ops = 0, v2Distinct = true;
    for (let i = 0; i < n; i++) {
      if (arr[i] >= 1 && arr[i] <= n) freq2[arr[i]]++;
      v2Ops++;
    }
    for (let i = 1; i <= n; i++) {
      v2Ops++;
      if (freq2[i] >= 2) { v2Distinct = false; break; }
    }

    // V3: tabel de frecvențe cu oprire timpurie
    const freq3 = Array(n + 1).fill(0);
    let v3Ops = 0, v3Distinct = true;
    for (let i = 0; i < n; i++) {
      v3Ops += 2;
      if (arr[i] >= 1 && arr[i] <= n) {
        freq3[arr[i]]++;
        if (freq3[arr[i]] >= 2) { v3Distinct = false; break; }
      }
    }

    // V4: suma lui Gauss
    let s = 0, v4Ops = 0;
    for (let i = 0; i < n; i++) { s += arr[i]; v4Ops++; }
    const expected = (n * (n + 1)) / 2;
    const v4Distinct = s === expected;

    return {
      n,
      freq: freq2.slice(1),
      sum: s,
      expected,
      variants: [
        { name: 'Varianta 1 (Căutare dublă)', ops: v1Ops, time: 'Ω(1), O(n²)', mem: 'O(1)', res: v1Distinct },
        { name: 'Varianta 2 (Tabel frecvențe)', ops: v2Ops, time: 'Θ(n)', mem: 'O(n)', res: v2Distinct },
        { name: 'Varianta 3 (Frecvențe + stop rapid)', ops: v3Ops, time: 'O(n), Ω(1)', mem: 'O(n)', res: v3Distinct },
        { name: 'Varianta 4 (Suma n(n+1)/2)', ops: v4Ops, time: 'Θ(n)', mem: 'O(1)', res: v4Distinct }
      ]
    };
  }

  // 6. Graful exact din Curs 1 (pag. 7-8): cel mai scurt traseu A -> G
  const CURS1_GRAPH = {
    nodes: [
      { id: 0, label: 'A', x: 75, y: 215 },
      { id: 1, label: 'B', x: 215, y: 95 },
      { id: 2, label: 'C', x: 175, y: 315 },
      { id: 3, label: 'D', x: 315, y: 170 },
      { id: 4, label: 'E', x: 435, y: 95 },
      { id: 5, label: 'F', x: 465, y: 315 },
      { id: 6, label: 'G', x: 600, y: 215 }
    ],
    edges: [
      { u: 0, v: 1, w: 5 },
      { u: 0, v: 2, w: 3 },
      { u: 1, v: 2, w: 6 },
      { u: 1, v: 3, w: 2 },
      { u: 1, v: 4, w: 7 },
      { u: 2, v: 3, w: 4 },
      { u: 2, v: 5, w: 8 },
      { u: 3, v: 4, w: 3 },
      { u: 3, v: 5, w: 6 },
      { u: 4, v: 5, w: 5 },
      { u: 4, v: 6, w: 5 },
      { u: 5, v: 6, w: 4 }
    ]
  };

  function runCurs1Graph() {
    const { nodes, edges } = CURS1_GRAPH;
    const adj = {};
    nodes.forEach(n => { adj[n.id] = []; });
    edges.forEach(e => {
      adj[e.u].push({ v: e.v, w: e.w });
      adj[e.v].push({ v: e.u, w: e.w });
    });

    const INF = 1e9;
    const dist = Array(nodes.length).fill(INF);
    const parent = Array(nodes.length).fill(-1);
    const done = Array(nodes.length).fill(false);
    dist[0] = 0;

    const steps = [];
    const snap = (active, msg, finalPath = []) => {
      steps.push({
        dist: [...dist],
        parent: [...parent],
        done: [...done],
        active,
        finalPath: [...finalPath],
        msg
      });
    };

    snap(0, 'Graful din Curs 1 (pag. 7–8): pornim din Start (A) cu d[A] = 0 pentru a găsi cel mai scurt traseu spre Stop (G).');

    for (let iter = 0; iter < nodes.length; iter++) {
      let u = -1;
      for (let i = 0; i < nodes.length; i++) {
        if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i;
      }
      if (u === -1 || dist[u] === INF) break;
      done[u] = true;
      snap(u, `Fixăm nodul cu distanța minimă: ${nodes[u].label} (d = ${dist[u]}). Relaxăm vecinii săi.`);

      for (const { v, w } of adj[u]) {
        if (!done[v] && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          parent[v] = u;
          snap(u, `Relaxare (${nodes[u].label} – ${nodes[v].label}, cost ${w}): d[${nodes[v].label}] devine ${dist[v]}.`);
        }
      }
    }

    // Reconstruct path A -> G
    const path = [];
    for (let cur = 6; cur !== -1; cur = parent[cur]) path.push(cur);
    path.reverse();
    snap(6, `Cel mai scurt traseu este ${path.map(id => nodes[id].label).join(' → ')} cu costul total ${dist[6]} (exact ca pe slide-ul 8 din Curs 1!).`, path);
    return { graph: CURS1_GRAPH, steps };
  }

  // 7. Turnurile din Hanoi (Curs 7)
  function runHanoi(nInit) {
    const n = Math.max(2, Math.min(5, Math.floor(nInit)));
    const pegs = {
      S: Array.from({ length: n }, (_, idx) => n - idx), // cel mai mare jos (index 0)
      I: [],
      D: []
    };
    const steps = [];
    const clonePegs = () => ({ S: [...pegs.S], I: [...pegs.I], D: [...pegs.D] });

    steps.push({
      moveNum: 0,
      pegs: clonePegs(),
      moveText: 'Stare inițială',
      msg: `Turnurile din Hanoi cu n = ${n} discuri pe vergeaua S. Vom efectua exact 2ⁿ - 1 = ${Math.pow(2, n) - 1} mutări.`
    });

    let count = 0;
    function hanoi(k, s, d, i) {
      if (k === 1) {
        const disk = pegs[s].pop();
        pegs[d].push(disk);
        count++;
        steps.push({
          moveNum: count,
          pegs: clonePegs(),
          moveText: `${s} → ${d}`,
          msg: `Mutarea ${count}: mutăm discul ${disk} de pe vergeaua ${s} pe vergeaua ${d} (${s} → ${d}).`
        });
      } else {
        hanoi(k - 1, s, i, d);
        const disk = pegs[s].pop();
        pegs[d].push(disk);
        count++;
        steps.push({
          moveNum: count,
          pegs: clonePegs(),
          moveText: `${s} → ${d}`,
          msg: `Mutarea ${count}: mutăm discul ${disk} de pe vergeaua ${s} pe vergeaua ${d} (${s} → ${d}).`
        });
        hanoi(k - 1, i, d, s);
      }
    }

    hanoi(n, 'S', 'D', 'I');
    return { n, totalMoves: count, steps };
  }

  // 8. Generarea permutărilor perm(k) (Curs 7, exact ordinea din slide 34!)
  function runPerms(nInit) {
    const n = Math.max(2, Math.min(4, Math.floor(nInit)));
    const x = Array.from({ length: n }, (_, i) => i + 1);
    const results = [];
    let swaps = 0;

    function perm(k) {
      if (k === 1) {
        results.push([...x]);
      } else {
        for (let i = 0; i < k; i++) {
          [x[i], x[k - 1]] = [x[k - 1], x[i]];
          swaps++;
          perm(k - 1);
          [x[i], x[k - 1]] = [x[k - 1], x[i]];
          swaps++;
        }
      }
    }
    perm(n);
    return { n, results, swaps };
  }

  // 9. Putere x^n: Forță brută vs. Reducere vs. Dublu apel (Curs 7)
  function runPowerCompare(xVal, nVal) {
    const x = Number(xVal) || 2;
    const n = Math.max(1, Math.min(1024, Math.floor(nVal)));

    // 1. Forță brută: Θ(n)
    let bruteMuls = n;
    const val = Math.pow(x, n);

    // 2. Reducere power5(x, n): Θ(log n)
    let redMuls = 0;
    const redTrace = [];
    function power5(k) {
      if (k === 1) {
        redTrace.push(`power5(${x}, 1) → ${x}`);
        return x;
      }
      const p = power5(Math.floor(k / 2));
      if (k % 2 === 0) {
        redMuls += 1;
        redTrace.push(`power5(${x}, ${k}) = p·p (1 înmulțire)`);
        return p * p;
      } else {
        redMuls += 2;
        redTrace.push(`power5(${x}, ${k}) = p·p·x (2 înmulțiri)`);
        return p * p * x;
      }
    }
    power5(n);

    // 3. Apel dublu ineficient pow(x, n/2)*pow(x, n/2): Θ(n)
    let badMuls = 0;
    function badPow(k) {
      if (k <= 1) return;
      badPow(Math.floor(k / 2));
      badPow(k - Math.floor(k / 2));
      badMuls += 1;
    }
    badPow(n);

    return { x, n, val, bruteMuls, redMuls, badMuls, redTrace };
  }

  return { runRusse, runEuclid, runSuccessor, runSentinelSearch, runDistinct4, runCurs1Graph, runHanoi, runPerms, runPowerCompare };
})();
