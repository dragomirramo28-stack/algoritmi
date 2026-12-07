// ==========================================================
// AlgoLab — Motor pas-cu-pas pentru Sortările din Curs 6
// Include etichetare pentru demonstrarea STABILITĂȚII (8 vs 8')
// ==========================================================

window.SORT_ALGOS = {
  insertion: {
    id: 'insertion',
    name: 'Sortare prin inserție (Insertion Sort)',
    complexity: 'Ω(n) favorabil / O(n²) defavorabil',
    stable: true,
    natural: true,
    tcFormula: '(n-1) ≤ T_C(n) ≤ (n+2)(n-1)/2',
    tmFormula: '2(n-1) ≤ T_M(n) ≤ (n+1)(n+2)/2 - 3',
    note: 'Avantajoasă pe tablouri aproape sortate; stabilă și naturală.',
    pseudocode: [
      'Inserție(x[1..n]):',
      '  FOR i ← 2, n DO',
      '    aux ← x[i]; j ← i - 1',
      '    WHILE (j >= 1) AND (aux < x[j]) DO',
      '      x[j + 1] ← x[j]; j ← j - 1',
      '    ENDWHILE',
      '    x[j + 1] ← aux',
      '  ENDFOR'
    ]
  },
  selection: {
    id: 'selection',
    name: 'Sortare prin selecție (Selection Sort)',
    complexity: 'Θ(n²) în toate cazurile',
    stable: false,
    natural: false,
    tcFormula: 'T_C(n) = n(n - 1) / 2 (mereu)',
    tmFormula: '0 ≤ T_M(n) ≤ 3(n - 1)',
    note: 'INSTABILĂ (8 și 8\' își schimbă ordinea!), dar ideală pentru sortare parțială (primele k elemente).',
    pseudocode: [
      'Selectie(x[1..n]):',
      '  FOR i ← 1, n - 1 DO',
      '    k ← i',
      '    FOR j ← i + 1, n DO',
      '      IF x[k] > x[j] THEN k ← j ENDIF',
      '    ENDFOR',
      '    IF k <> i THEN x[i] <-> x[k] ENDIF',
      '  ENDFOR'
    ]
  },
  bubble: {
    id: 'bubble',
    name: 'Bubble Sort (Varianta clasică)',
    complexity: 'Θ(n²)',
    stable: true,
    natural: false,
    tcFormula: 'T_C(n) = n(n - 1) / 2',
    tmFormula: '0 ≤ T_M(n) ≤ 3n(n - 1) / 2',
    note: 'Stabilă (cu inegalitate strictă x[j] > x[j+1]), dar de evitat în varianta clasică.',
    pseudocode: [
      'Bubblesort(x[1..n]):',
      '  FOR i ← n, 2, -1 DO',
      '    FOR j ← 1, i - 1 DO',
      '      IF x[j] > x[j + 1] THEN',
      '        x[j] <-> x[j + 1]',
      '      ENDIF',
      '    ENDFOR',
      '  ENDFOR'
    ]
  },
  bubble_sw: {
    id: 'bubble_sw',
    name: 'Bubble Sort (Optimizat cu flag sw)',
    complexity: 'Ω(n) favorabil / O(n²) defavorabil',
    stable: true,
    natural: true,
    tcFormula: 'n - 1 ≤ T_C(n) ≤ n(n - 1)',
    tmFormula: '0 ≤ T_M(n) ≤ 3n(n - 1) / 2',
    note: 'Reia parcurgerea doar dacă a existat cel puțin o interschimbare la trecerea anterioară.',
    pseudocode: [
      'Bubblesort_sw(x[1..n]):',
      '  sw ← TRUE',
      '  WHILE sw == TRUE DO',
      '    sw ← FALSE',
      '    FOR j ← 1, n - 1 DO',
      '      IF x[j] > x[j + 1] THEN',
      '        x[j] <-> x[j + 1]; sw ← TRUE',
      '    ENDFOR',
      '  ENDWHILE'
    ]
  },
  bubble_t: {
    id: 'bubble_t',
    name: 'Bubble Sort (Optimizat cu ultima poziție t)',
    complexity: 'Ω(n) favorabil / O(n²) defavorabil',
    stable: true,
    natural: true,
    tcFormula: 'n - 1 ≤ T_C(n) ≤ n(n - 1) / 2',
    tmFormula: '0 ≤ T_M(n) ≤ 3n(n - 1) / 2',
    note: 'Parcurge tabloul doar până la poziția ultimei interschimbări t de la trecerea anterioară.',
    pseudocode: [
      'Bubblesort_t(x[1..n]):',
      '  t ← n',
      '  WHILE t > 1 DO',
      '    m ← t; t ← 0',
      '    FOR j ← 1, m - 1 DO',
      '      IF x[j] > x[j + 1] THEN',
      '        x[j] <-> x[j + 1]; t ← j',
      '    ENDFOR',
      '  ENDWHILE'
    ]
  },
  mergesort: {
    id: 'mergesort',
    name: 'Sortare prin interclasare — MergeSort (Curs 8)',
    complexity: 'Θ(n lg n) în toate cazurile',
    stable: true,
    natural: false,
    tcFormula: 'T(n) = 2T(n/2) + O(n) ⇒ Θ(n lg n)',
    tmFormula: 'Spațiu adițional: O(n) (tablou temporar t)',
    note: 'Divide et Impera (k=2, m=2, d=1). Stabilă (cu <=), dar necesită tablou adițional O(n).',
    pseudocode: [
      'sortare(x[s..d]):',
      '  IF s < d THEN',
      '    m ← (s + d) DIV 2',
      '    x[s..m] ← sortare(x[s..m])',
      '    x[m+1..d] ← sortare(x[m+1..d])',
      '    x[s..d] ← interclasare(x[s..m], x[m+1..d])',
      '  ENDIF'
    ]
  },
  bsearch: {
    id: 'bsearch',
    name: 'Căutare Binară — cautbin2 (Curs 8)',
    complexity: 'O(lg n)',
    stable: true,
    natural: true,
    tcFormula: 'T(n) = T(n/2) + 1 = ⌊lg n⌋ + 1',
    tmFormula: 'Invariant: v ∈ x[1..n] ⇔ v ∈ x[s..d]',
    note: 'Bazată pe tehnica reducerii (k=1, m=2, d=0). Vectorul este sortat crescător automat.',
    pseudocode: [
      'cautbin2(x[1..n], v):',
      '  s ← 1; d ← n',
      '  WHILE s < d DO',
      '    m ← (s + d) DIV 2',
      '    IF v <= x[m] THEN d ← m',
      '    ELSE s ← m + 1',
      '  ENDWHILE',
      '  IF x[s] == v THEN RETURN True ELSE False'
    ]
  }
};

window.SortEngine = (function () {
  function tagElements(nums) {
    const seen = {};
    return nums.map(val => {
      seen[val] = (seen[val] || 0) + 1;
      const primes = seen[val] > 1 ? "'".repeat(seen[val] - 1) : '';
      return { val, label: `${val}${primes}`, dup: seen[val] > 1 || nums.filter(x => x === val).length > 1 };
    });
  }

  function generate(algoId, inputArr) {
    const arr = tagElements(inputArr);
    const steps = [];
    let tc = 0; // Comparații T_C(n)
    let tm = 0; // Mutări / asignări T_M(n)

    const push = (opts) => {
      steps.push({
        items: arr.map(x => ({ ...x })),
        comparing: opts.comparing || [],
        swapping: opts.swapping || [],
        highlight: opts.highlight ?? -1,
        sorted: [...(opts.sorted || [])],
        tc,
        tm,
        pseudoLine: opts.pseudoLine ?? 0,
        message: opts.message || ''
      });
    };

    // 1. INSERTION SORT
    if (algoId === 'insertion') {
      const sorted = [0];
      push({ sorted, pseudoLine: 0, message: 'Sortare prin inserție: subtabloul x[1..1] este deja sortat.' });
      for (let i = 1; i < arr.length; i++) {
        const aux = arr[i];
        tm++; // aux <- x[i]
        let j = i - 1;
        push({
          highlight: i, sorted, pseudoLine: 2,
          message: `Pas i=${i + 1}: salvăm aux = x[${i + 1}] = ${aux.label} pentru a-l insera în x[1..${i}].`
        });
        while (j >= 0) {
          tc++;
          push({
            comparing: [j], highlight: j + 1, sorted, pseudoLine: 3,
            message: `Comparăm aux (${aux.label}) < x[${j + 1}] (${arr[j].label}).`
          });
          if (aux.val < arr[j].val) {
            arr[j + 1] = arr[j];
            tm++;
            push({
              swapping: [j, j + 1], sorted, pseudoLine: 4,
              message: `Deplasăm ${arr[j].label} spre dreapta la poziția ${j + 2}.`
            });
            j--;
          } else {
            break;
          }
        }
        arr[j + 1] = aux;
        tm++; // x[j+1] <- aux
        sorted.push(i);
        push({
          sorted, pseudoLine: 6,
          message: `Inserăm aux = ${aux.label} pe poziția ${j + 2}. Subtabloul x[1..${i + 1}] este acum sortat.`
        });
      }
      push({
        sorted: arr.map((_, idx) => idx), pseudoLine: 0,
        message: `Inserție finalizată! T_C = ${tc} comparații, T_M = ${tm} mutări. Observă că 8 a rămas înaintea lui 8' (STABILĂ!).`
      });
      return steps;
    }

    // 2. SELECTION SORT
    if (algoId === 'selection') {
      const sorted = [];
      push({ pseudoLine: 0, message: 'Sortare prin selecție: la fiecare pas i căutăm minimul din x[i..n] și îl interschimbăm cu x[i].' });
      for (let i = 0; i < arr.length - 1; i++) {
        let k = i;
        push({
          highlight: k, sorted, pseudoLine: 2,
          message: `Pas i=${i + 1}: presupunem minimul la k=${i + 1} (${arr[k].label}).`
        });
        for (let j = i + 1; j < arr.length; j++) {
          tc++;
          const better = arr[k].val > arr[j].val;
          if (better) k = j;
          push({
            comparing: [j], highlight: k, sorted, pseudoLine: 4,
            message: `Comparăm x[k] cu x[${j + 1}] (${arr[j].label})${better ? ` ⇒ nou minim k=${k + 1} (${arr[k].label})!` : '.'}`
          });
        }
        if (k !== i) {
          [arr[i], arr[k]] = [arr[k], arr[i]];
          tm += 3; // 3 asignări per swap (Curs 6, pag. 23)
          push({
            swapping: [i, k], sorted, pseudoLine: 6,
            message: `Interschimbăm x[${i + 1}] ↔ x[${k + 1}] (+3 mutări).`
          });
        }
        sorted.push(i);
      }
      sorted.push(arr.length - 1);
      push({
        sorted, pseudoLine: 0,
        message: `Selecție finalizată! T_C = ${tc} = n(n-1)/2, T_M = ${tm}. Pe [8,5,9,8',1] observi că 8' a ajuns ÎNAINTEA lui 8 (INSTABILĂ!).`
      });
      return steps;
    }

    // 3. BUBBLE SORT CLASIC
    if (algoId === 'bubble') {
      const sorted = [];
      push({ pseudoLine: 0, message: 'Bubble Sort clasic: comparăm elementele adiacente de n-1 ori, împingând maximul la final.' });
      for (let i = arr.length - 1; i >= 1; i--) {
        for (let j = 0; j < i; j++) {
          tc++;
          push({
            comparing: [j, j + 1], sorted, pseudoLine: 3,
            message: `Trecere i=${i + 1}: comparăm vecinii x[${j + 1}] (${arr[j].label}) > x[${j + 2}] (${arr[j + 1].label}).`
          });
          if (arr[j].val > arr[j + 1].val) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            tm += 3;
            push({
              swapping: [j, j + 1], sorted, pseudoLine: 4,
              message: `Interschimbăm ${arr[j + 1].label} ↔ ${arr[j].label} (+3 mutări).`
            });
          }
        }
        sorted.push(i);
      }
      sorted.push(0);
      push({
        sorted, pseudoLine: 0,
        message: `Bubble Sort clasic finalizat! T_C = ${tc} = n(n-1)/2, T_M = ${tm}. Stabilă (8 rămâne înaintea lui 8').`
      });
      return steps;
    }

    // 4. BUBBLE SORT CU FLAG sw
    if (algoId === 'bubble_sw') {
      push({ pseudoLine: 1, message: 'Bubble Sort cu flag sw: se oprește imediat ce o parcurgere nu mai face nicio interschimbare.' });
      let sw = true;
      let pass = 1;
      while (sw) {
        sw = false;
        for (let j = 0; j < arr.length - 1; j++) {
          tc++;
          push({
            comparing: [j, j + 1], pseudoLine: 5,
            message: `Parcurgerea ${pass}: comparăm x[${j + 1}] (${arr[j].label}) > x[${j + 2}] (${arr[j + 1].label}).`
          });
          if (arr[j].val > arr[j + 1].val) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            tm += 3;
            sw = true;
            push({
              swapping: [j, j + 1], pseudoLine: 6,
              message: `Interschimbăm și setăm sw ← TRUE.`
            });
          }
        }
        pass++;
      }
      push({
        sorted: arr.map((_, idx) => idx), pseudoLine: 0,
        message: `Bubble Sort (flag sw) oprit devreme! T_C = ${tc}, T_M = ${tm}.`
      });
      return steps;
    }

    // 5. BUBBLE SORT CU ULTIMA POZIȚIE t
    if (algoId === 'bubble_t') {
      const sorted = [];
      let t = arr.length;
      push({ pseudoLine: 1, message: 'Bubble Sort cu ultima poziție t: parcurge doar până la ultima interschimbare din trecerea precedentă.' });
      while (t > 1) {
        const m = t;
        t = 0;
        for (let j = 0; j < m - 1; j++) {
          tc++;
          push({
            comparing: [j, j + 1], sorted, pseudoLine: 5,
            message: `Limită m=${m}: comparăm x[${j + 1}] (${arr[j].label}) > x[${j + 2}] (${arr[j + 1].label}).`
          });
          if (arr[j].val > arr[j + 1].val) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            tm += 3;
            t = j + 1;
            push({
              swapping: [j, j + 1], sorted, pseudoLine: 6,
              message: `Interschimbăm și actualizăm ultima poziție t ← ${t}.`
            });
          }
        }
        for (let s = t; s < arr.length; s++) {
          if (!sorted.includes(s)) sorted.push(s);
        }
      }
      push({
        sorted: arr.map((_, idx) => idx), pseudoLine: 0,
        message: `Bubble Sort (poziția t) finalizat! T_C = ${tc}, T_M = ${tm}.`
      });
      return steps;
    }

    // 6. MERGESORT (Curs 8)
    if (algoId === 'mergesort') {
      push({ pseudoLine: 0, message: 'MergeSort (Curs 8): împărțim tabloul în jumătăți (divizare după poziție) și interclasăm în O(n).' });

      function msort(s, d) {
        if (s >= d) return;
        const m = Math.floor((s + d) / 2);
        push({
          highlight: m, pseudoLine: 2,
          message: `Divizare: împărțim x[${s + 1}..${d + 1}] la mijlocul m = ${m + 1}.`
        });
        msort(s, m);
        msort(m + 1, d);

        const left = arr.slice(s, m + 1);
        const right = arr.slice(m + 1, d + 1);
        let i = 0, j = 0, k = s;
        while (i < left.length && j < right.length) {
          tc++;
          if (left[i].val <= right[j].val) {
            arr[k] = left[i++];
          } else {
            arr[k] = right[j++];
          }
          tm++;
          push({
            swapping: [k], pseudoLine: 5,
            message: `Interclasare x[${s + 1}..${m + 1}] și x[${m + 2}..${d + 1}]: plasăm ${arr[k].label} la poziția ${k + 1}.`
          });
          k++;
        }
        while (i < left.length) {
          arr[k] = left[i++]; tm++;
          push({ swapping: [k], pseudoLine: 5, message: `Copiem restul din stânga: ${arr[k].label} la poziția ${k + 1}.` });
          k++;
        }
        while (j < right.length) {
          arr[k] = right[j++]; tm++;
          push({ swapping: [k], pseudoLine: 5, message: `Copiem restul din dreapta: ${arr[k].label} la poziția ${k + 1}.` });
          k++;
        }
      }

      msort(0, arr.length - 1);
      push({
        sorted: arr.map((_, idx) => idx), pseudoLine: 0,
        message: `MergeSort finalizat! T_C = ${tc}, scrieri T_M = ${tm}. Stabilă (cu <=), complexitate Θ(n lg n).`
      });
      return steps;
    }

    // 7. CĂUTARE BINARĂ cautbin2 (Curs 8)
    if (algoId === 'bsearch') {
      arr.sort((a, b) => a.val - b.val);
      const target = arr[Math.floor(arr.length * 0.6)].val;
      let s = 0, d = arr.length - 1;
      push({
        pseudoLine: 1,
        message: `Căutare binară cautbin2 pe vectorul sortat pentru valoarea țintă v = ${target} (s=1, d=${arr.length}).`
      });
      while (s < d) {
        const m = Math.floor((s + d) / 2);
        tc++;
        push({
          comparing: [m], highlight: m, pseudoLine: 4,
          message: `Interval [${s + 1}..${d + 1}], mijloc m=${m + 1}: verificăm v (${target}) <= x[${m + 1}] (${arr[m].label}).`
        });
        if (target <= arr[m].val) {
          d = m;
          push({
            comparing: [s, d], pseudoLine: 4,
            message: `${target} <= ${arr[m].val} ⇒ restrângem la jumătatea stângă [${s + 1}..${d + 1}].`
          });
        } else {
          s = m + 1;
          push({
            comparing: [s, d], pseudoLine: 5,
            message: `${target} > ${arr[m].val} ⇒ restrângem la jumătatea dreaptă [${s + 1}..${d + 1}].`
          });
        }
      }
      tc++;
      const found = arr[s].val === target;
      push({
        sorted: found ? [s] : [], pseudoLine: 7,
        message: found
          ? `GĂSIT! x[${s + 1}] == ${target} (după doar ${tc} comparații ≤ ⌊lg n⌋ + 1).`
          : `Valoarea ${target} nu a fost găsită (${tc} comparații).`
      });
      return steps;
    }

    return steps;
  }

  return { generate };
})();
