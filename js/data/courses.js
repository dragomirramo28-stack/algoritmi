// ==========================================================
// AlgoLab — Conținutul exact al Cursurilor 1–6 (Algoritmi Fundamentali)
// ==========================================================

window.COURSES = [
  {
    id: 'curs1',
    number: 1,
    title: 'Curs 1: Introducere & Principii generale de elaborare',
    shortTitle: 'Curs 1 — Introducere & Proprietăți',
    badge: 'Recapitulare',
    labLink: { view: 'lab', id: 'graph_ag', label: '🕸️ Vezi traseul A → G din curs' },
    summary: 'Ce este un algoritm, exemple din viața reală (PageRank, EdgeRank, Google Maps), proprietățile esențiale ale algoritmilor, descrierea în pseudocod/Python și tipurile de date.',
    sections: [
      {
        heading: '1. Motivație — Unde întâlnim algoritmii?',
        bullets: [
          '<strong>PageRank (Google, Page &amp; Brin 1997):</strong> ierarhizează paginile web modelate ca un graf orientat: <code>rang(P₀) = (1 - d) + d · (rang(P₁)/L₁ + ... + rang(Pₖ)/Lₖ)</code>, unde <code>d ∈ (0,1)</code> este coeficientul de damping.',
          '<strong>EdgeRank (Facebook):</strong> ierarhizează postările din News Feed folosind 3 factori per muchie: afinitate (a), pondere (w), vechime (d) → <code>Σ aₑ · wₑ · dₑ</code>.',
          '<strong>Google Maps:</strong> determinarea celui mai scurt traseu între două locații (graf ponderat, ex. traseul <code>A → C → D → E → G</code> de cost 3+4+3+5 = 15).',
          '<strong>AI / Machine Learning / Rețele Neuronale:</strong> calcule iterative pe tablouri multidimensionale (vectori și matrici), compunerea de funcții: <code>Y = F₃(W₃·F₂(W₂·F₁(W₁·X)))</code>.'
        ]
      },
      {
        heading: '2. Problemă, Metodă de rezolvare și Algoritm',
        bullets: [
          '<strong>Problema:</strong> set de întrebări despre entitățile domeniului; are date de intrare (<em>input</em>) și rezultat (<em>output</em>). Poate calcula o funcție (ex: <code>cmmdc(a,b)</code> — acoperirea unui dreptunghi <code>a×b</code> cu pătrate cât mai mari) sau poate fi o <strong>problemă de decizie</strong> (ex: dacă un număr natural este prim).',
          '<strong>Algoritm:</strong> o succesiune finită de operații care, aplicate datelor de intrare ale unei probleme, conduc la soluție (origine: matematicianul persan <em>al-Khowarizmi</em>, 790–840).',
          '<strong>Algoritmi celebri din matematică:</strong> Euclid (cmmdc — considerat primul algoritm), Eratostene (numere prime), Horner (evaluarea unui polinom).',
          '<strong>De la algoritm la program:</strong> variabilele devin zone de memorie (model simplificat: <code>I/E ↔ M ↔ P</code>), iar prelucrările devin instrucțiuni elementare.'
        ]
      },
      {
        heading: '3. Proprietățile unui algoritm (foarte importante la grilă!)',
        bullets: [
          '<strong>Generalitate:</strong> este aplicabil unei întregi clase de probleme (funcționează pentru toate instanțele de intrare, nu doar cazuri particulare). Exemplu negativ din curs: o singură trecere de interschimbări vecine sortează <code>(2,1,4,3,5)</code>, dar eșuează pe <code>(3,2,1,4,5)</code> — sunt necesare <code>n-1</code> parcurgeri!',
          '<strong>Finitudine (Finitețe):</strong> algoritmul se termină după un număr finit de prelucrări. Contraexemplu din curs: <code>x=1; x=x+2; dacă x==10 STOP</code> nu se oprește niciodată (<code>x</code> e mereu impar!); corect este <code>x >= 10</code>.',
          '<strong>Claritate (Neambiguitate / Rigurozitate):</strong> pașii sunt neambigui, nu lasă loc de interpretări.',
          '<strong>Corectitudine:</strong> dă rezultate corecte pentru orice intrare validă.',
          '<strong>Eficiență:</strong> necesită un volum rezonabil de resurse de calcul (spațiu de stocare și timp de execuție). Exemplu din curs (cod de 10 cifre distincte): generarea tuturor permutărilor + căutare binară costă <code>m! · m · log₂n</code>, față de parcurgerea secvențială cu tabel de frecvențe care costă doar <code>n · m</code>!'
        ]
      },
      {
        heading: '4. Descrierea algoritmilor & Tipuri de date / instrucțiuni',
        bullets: [
          '<strong>Modalități de descriere:</strong> Scheme logice (diagrame), <strong>Pseudocod</strong> (instrucțiuni + declarații; similar unui limbaj de programare dar mai puțin restrictiv) și Limbaj de programare (<strong>Python</strong> în acest curs).',
          '<strong>Date simple:</strong> <code>int</code> (întregi), <code>float</code> (reale), <code>bool</code> (logice), <code>char</code> (caractere). În Python tipul este stabilit dinamic la asignare.',
          '<strong>Date structurate:</strong> <strong>Mulțime</strong> (ordinea NU contează: <code>{3,7,4}={3,4,7}</code>), <strong>Secvență</strong> (ordinea contează: <code>(3,7,4)≠(3,4,7)</code>), <strong>Tablouri 1D/2D &amp; Subtablouri</strong> (<code>x[i1..i2]</code>, <code>A[i1..i2, j1..j2]</code>), <strong>Articol</strong> (<code>student.seria</code>), <strong>Colecție</strong> (fără relație între articole), <strong>Listă</strong> (relație de ordine), <strong>Arbore</strong> (structură ierarhică), <strong>Graf</strong> (relații/legături între elemente).',
          '<strong>Instrucțiuni simple:</strong> Atribuire, Control, Transfer (I/E).'
        ]
      }
    ],
    pseudocode: `// Exemplu Finitudine (Curs 1): numere impare < 10
Pas 1: Asignează 1 lui x
Pas 2: Adaugă 2 la x
Pas 3: Dacă x >= 10 atunci STOP
       altfel afișează x; se reia de la Pasul 2`,
    python: `# Exemplu Finitudine în Python (corectat cu >= 10)
x = 1
while True:
    x = x + 2
    if x >= 10:
        break
    print(x)  # afișează 3, 5, 7, 9`
  },

  {
    id: 'curs2',
    number: 2,
    title: 'Curs 2: Exemple de algoritmi & Subalgoritmi',
    shortTitle: 'Curs 2 — Subalgoritmi, Euclid, Russe',
    badge: '4 Exemple',
    labLink: { view: 'lab', id: 'russe', label: '🧪 Testează Euclid, Russe & Succesorul' },
    summary: 'Descompunerea în subalgoritmi (parametri formali vs. efectivi), Algoritmul lui Euclid (WHILE/REPEAT + demonstrație), MaxMinMatrice, Înmulțirea à la Russe și Problema Succesorului.',
    sections: [
      {
        heading: '1. Subalgoritmi (funcții / module / proceduri)',
        bullets: [
          'Problema inițială se descompune în <strong>subprobleme</strong>; pentru fiecare se proiectează un subalgoritm.',
          '<strong>Parametri formali (generici):</strong> apar în definiția subalgoritmului (ex. <code>calcul(int c)</code>).',
          '<strong>Parametri efectivi:</strong> valorile concrete care înlocuiesc parametrii formali în momentul apelului (ex. <code>calcul(credite[i])</code>).',
          '<strong>Variabile locale:</strong> declarate și folosite doar în interiorul subalgoritmului. În Exemplul 1 (tabelul studenților), <code>calcul(c)</code> determină starea (1 dacă 60 credite, 2 dacă ∈ [30,60), 3 dacă < 30), iar <code>calculMedie(note[i])</code> calculează media aritmetică a liniei <code>i</code>.'
        ]
      },
      {
        heading: '2. Exemplu 2 — Cel mai mare divizor comun (Algoritmul lui Euclid)',
        bullets: [
          'Împarte repetat deîmpărțitul <code>d</code> la împărțitorul <code>i</code> și reține restul <code>r = d MOD i</code>, apoi <code>d = i</code>, <code>i = r</code> până când <code>r == 0</code>. Ultimul rest nenul (<code>rₙ₋₁</code>) este <code>cmmdc(a, b)</code>.',
          '<strong>Finitudine:</strong> resturile formează un șir strict descrescător de numere naturale (<code>b > r₁ > r₂ > ... ≥ 0</code>), deci se ajunge obligatoriu la <code>rₙ = 0</code>.',
          '<strong>Extindere la o secvență:</strong> <code>cmmdc(a₁, a₂, ..., aₙ) = cmmdc(cmmdc(a₁, a₂), a₃, ...)</code>.'
        ]
      },
      {
        heading: '3. Exemplu 3 — MaxMinMatrice & Problema Succesorului',
        bullets: [
          '<strong>MaxMinMatrice:</strong> determină minimul pe fiecare linie <code>b[i] = minim(a[i, 1..n])</code>, apoi calculează <code>maxim(b[1..m])</code>.',
          '<strong>Problema Succesorului (ex: 6309487521 → 6309512478):</strong> 3 subalgoritmi: (1) <code>Identifica</code>: găsește din dreapta spre stânga prima pereche <code>x[i-1] < x[i]</code>; (2) <code>Minim</code>: găsește cel mai mic element din <code>x[i..n]</code> mai mare decât <code>x[i-1]</code>; (3) Interschimbă <code>x[i-1] ↔ x[k]</code> și aplică <code>Inversare(x[i..n])</code>.',
          '<strong>Interschimbarea a 2 variabile:</strong> în general necesită <strong>3 atribuiri și 1 variabilă auxiliară</strong> (<code>aux=a; a=b; b=aux</code>). În Python se poate scrie direct <code>a, b = b, a</code>.'
        ]
      },
      {
        heading: '4. Exemplu 4 — Înmulțirea à la Russe (ex: 27 × 82 = 2214)',
        bullets: [
          'Împărțim <code>a</code> succesiv la 2 (ignorând restul) și dublăm <code>b</code> la fiecare pas, până când <code>a</code> ajunge la 1 (sau 0). Adunăm valorile lui <code>b</code> din liniile unde <code>a</code> este <strong>impar</strong>.',
          '<strong>Finitudine:</strong> prin împărțiri succesive la 2, coloana lui <code>a</code> (nenul) scade strict până la 1.',
          '<strong>Corectitudine:</strong> algoritmul realizează implicit conversia lui <code>a</code> în <strong>baza 2</strong> (resturile sunt cifrele binare) și însumează <code>b · 2ᵏ</code> pentru biții egali cu 1.',
          '<strong>Eficiență:</strong> numărul de înmulțiri cu 2 este <code>⌊log₂ a⌋</code> (depinde de ordinea factorilor — e mai rapid dacă punem numărul mai mic pe prima coloană!).'
        ]
      }
    ],
    pseudocode: `// Euclid (varianta WHILE)           // Euclid (varianta REPEAT)
cmmdc(int a, b)                      cmmdc(int a, b)
  int d, i, r                          int d, i, r
  d = a; i = b                         d = a; i = b
  r = d MOD i                          repeat
  while r != 0 do                        r = d MOD i
    d = i; i = r                         d = i; i = r
    r = d MOD i                        until r = 0
  endwhile                             return d
  return i`,
    python: `# Înmulțirea à la Russe (exact din Curs 2)
def inmultire_ruseasca(a, b):
    rezultat = 0
    while a > 0:
        if a % 2 == 1:
            rezultat += b
        a //= 2
        b *= 2
    return rezultat

print(inmultire_ruseasca(27, 82))  # 2214`
  },

  {
    id: 'curs3',
    number: 3,
    title: 'Curs 3: Analiza eficienței algoritmilor (I)',
    shortTitle: 'Curs 3 — Model RAM & Tabele costuri',
    badge: 'Analiză I',
    labLink: { view: 'lab', id: 'sentinel', label: '🧪 Testează Căutarea cu Santinelă (Fanion)' },
    summary: 'Dimensiunea problemei, modelul de calcul RAM, operația dominantă, tabele de costuri (sumă, produs matrici, minim, căutare secvențială cu/fără fanion) și analiza cazurilor favorabil / defavorabil / mediu.',
    sections: [
      {
        heading: '1. Resurse de calcul & Dimensiunea problemei',
        bullets: [
          '<strong>Scop:</strong> estimarea volumului de resurse de calcul (<strong>spațiu de memorie</strong> și <strong>timp de execuție</strong>) în funcție de <strong>dimensiunea problemei</strong>.',
          '<strong>Exemple de dimensiune:</strong> minim tablou <code>x[1..n]</code> → <code>n</code>; polinom de ordin <code>n</code> → <code>n</code> (are <code>n+1</code> coeficienți); suma a două matrici <code>m×n</code> → <code>(m, n)</code> sau <code>mn</code>; primalitatea lui <code>n</code> → <code>n</code> sau <code>⌊log₂n⌋ + 1</code> biți.'
        ]
      },
      {
        heading: '2. Modelul RAM & Operația dominantă',
        bullets: [
          '<strong>Modelul RAM (Random Access Machine):</strong> (1) prelucrările se execută <strong>secvențial</strong> (fără paralelism); (2) timpul unei operații elementare <strong>nu depinde de valorile operanzilor</strong>; (3) accesul la memorie nu depinde de locație.',
          '<strong>Unitate de măsură:</strong> timpul execuției unei <strong>prelucrări elementare</strong> (asignare, operații aritmetice, comparații, operații logice).',
          '<strong>Operația dominantă:</strong> cea mai frecventă (sau costisitoare) operație din algoritm — suficientă pentru a estima eficiența fără tot tabelul de costuri.'
        ]
      },
      {
        heading: '3. Exemplele analizate în Curs 3',
        bullets: [
          '<strong>Sumă vector <code>Sum(x[1..n])</code>:</strong> cu cost unitar <code>T(n) = 3(n+1)</code> (gestiunea contorului <code>FOR</code> implică <code>2(n+1)</code> operații).',
          '<strong>Produs matrici <code>A(m×n) · B(n×p)</code>:</strong> tabel complet <code>T(m,n,p) = 4mnp + 5mp + 4m + 2</code>; operația dominantă (înmulțirea) → <code>m·n·p</code>. (Pentru matrice <code>m×n</code> × vector <code>n×1</code>: <code>m·n</code> înmulțiri.)',
          '<strong>Determinare minim <code>Minim(x[1..n])</code>:</strong> <code>3n ≤ T(n) ≤ 4n-1</code>; operație dominantă (comparația <code>x[i] < m</code>): mereu <code>n - 1</code>.',
          '<strong>Căutare secvențială:</strong> <code>caut</code>: <code>6 ≤ T(n) ≤ 3(n+1)</code>; <code>Caut2</code>: <code>4 ≤ T(n) ≤ 2n+2</code> (comparații: <code>2</code> favorabil, <code>n+1</code> defavorabil); <strong>cu santinelă (fanion)</strong> pe <code>x[n+1]=v</code>: <code>T_mediu(n) = (n+2)/2</code>.'
        ]
      },
      {
        heading: '4. Caz favorabil, defavorabil și mediu (cele 5 etape)',
        bullets: [
          '<strong>Cel mai favorabil caz:</strong> oferă o <em>margine inferioară</em> (util pentru a detecta algoritmi ineficienți din start).',
          '<strong>Cel mai defavorabil caz:</strong> oferă o <em>margine superioară</em> garantată — <strong>cea mai importantă</strong> în practică!',
          '<strong>Cazul mediu:</strong> media statistică <code>T_mediu(n) = Σ Pₖ · Tₖ(n)</code> pe baza distribuției de probabilitate. <strong>Atenție:</strong> NU este în mod necesar media aritmetică dintre cazul favorabil și cel defavorabil!'
        ]
      }
    ],
    pseudocode: `// Căutare secvențială cu santinelă (fanion) — Curs 3
// x[n+1] <- v (valoare santinelă)
Cautare_fanion(x[1..n], v):
  i <- 1
  WHILE x[i] != v DO
    i <- i + 1
  ENDWHILE
  RETURN i   // dacă i == n+1 => v nu se află în tablou`,
    python: `# Căutare secvențială cu santinelă (fanion) în Python
def cautare_fanion(x, v):
    n = len(x)
    x_ext = x + [v]   # adăugăm fanionul pe poziția n
    i = 0
    while x_ext[i] != v:
        i += 1
    return i if i < n else -1`
  },

  {
    id: 'curs4',
    number: 4,
    title: 'Curs 4: Analiza eficienței (II) — Notații Θ, O, Ω',
    shortTitle: 'Curs 4 — Ordin de creștere & Θ, O, Ω',
    badge: 'Analiză II',
    labLink: { view: 'efficiency', id: null, label: '⏱️ Deschide Comparatorul Θ, O, Ω' },
    summary: 'Termenul dominant, ordinul de creștere, compararea prin limita raportului și definițiile formale + proprietățile notațiilor asimptotice Θ (Theta), O (Big-O) și Ω (Big-Omega).',
    sections: [
      {
        heading: '1. Problema motivațională (S. Skiena, 4-2)',
        bullets: [
          'Găsirea perechii <code>(x, y)</code> care <strong>maximizează</strong> <code>|x - y|</code>: tablou nesortat → <code>O(n)</code> (găsim <code>max</code> și <code>min</code>); tablou sortat → <code>O(1)</code> (<code>x[n] - x[1]</code>).',
          'Găsirea perechii <code>(x, y)</code> care <strong>minimizează</strong> <code>|x - y|</code>: tablou nesortat → <code>O(n log n)</code> (sortăm + parcurgem vecinii); tablou sortat → <code>O(n)</code> (verificăm diferențele adiacente).'
        ]
      },
      {
        heading: '2. Termen dominant & Compararea prin limită',
        bullets: [
          '<strong>Termenul dominant:</strong> termenul din expresia lui <code>T(n)</code> care devine semnificativ mai mare decât ceilalți când <code>n</code> crește (ex: în <code>a·n² + b·n + c</code> este <code>a·n²</code>).',
          '<strong>Analiza asimptotică:</strong> studiază comportarea timpului de execuție când <code>n → ∞</code>. (Ex: <code>10n+10 > n²</code> pentru <code>n ≤ 10</code>, dar ordinul liniar câștigă pentru <code>n > 10</code>.)',
          '<strong>Limita raportului <code>lim(n→∞) T₁(n)/T₂(n)</code>:</strong> <code>= 0</code> ⇒ <code>T₁</code> are ordin mai mic; <code>= c > 0</code> ⇒ același ordin; <code>= ∞</code> ⇒ <code>T₁</code> are ordin mai mare.'
        ]
      },
      {
        heading: '3. Notațiile asimptotice Θ, O și Ω',
        bullets: [
          '<strong>Θ(g(n)) — Theta (margine strânsă):</strong> există <code>c₁, c₂ > 0, n₀ ∈ N</code> a.î. <code>c₁·g(n) ≤ f(n) ≤ c₂·g(n)</code> pentru <code>n ≥ n₀</code>. Proprietăți: reflexivitate, simetrie, tranzitivitate, <code>Θ(c·g(n)) = Θ(g(n))</code>, <strong>baza logaritmului nu contează asimptotic</strong> (<code>Θ(logₐ h) = Θ(log_b h)</code>), <code>Θ(f+g) = Θ(max{f, g})</code>.',
          '<strong>O(g(n)) — Big-O (margine superioară):</strong> există <code>c > 0, n₀</code> a.î. <code>f(n) ≤ c·g(n)</code> pentru <code>n ≥ n₀</code>. <code>Θ(g) ⊂ O(g)</code> (strict!).',
          '<strong>Ω(g(n)) — Big-Omega (margine inferioară):</strong> există <code>c > 0, n₀</code> a.î. <code>c·g(n) ≤ f(n)</code> pentru <code>n ≥ n₀</code>. <code>Θ(g) ⊂ Ω(g)</code> (strict!).',
          '<strong>Legătura fundamentală:</strong> <code>Θ(g(n)) = O(g(n)) ∩ Ω(g(n))</code>. Există algoritmi care nu aparțin unei clase <code>Θ</code> (ex: căutarea secvențială: <code>6 ≤ T(n) ≤ 3(n+1)</code> ⇒ <code>Ω(1)</code> și <code>O(n)</code>).'
        ]
      }
    ],
    pseudocode: `// Exemple din Curs 4:
1. T(n) = 3n + 3         => T(n) ∈ Θ(n)    (c1=2, c2=4, n0=3)
2. T(n) = n² + 10n lg n  => T(n) ∈ Θ(n²)   (c1=1, c2=2, n0=40)
3. Căutare secvențială   => 6 <= T(n) <= 3(n+1)
                         => T(n) ∈ O(n) și T(n) ∈ Ω(1), dar NU ∈ Θ(n)!`,
    python: `# Problema Skiena 4-2(a): max |x - y| pe vector nesortat în O(n)
def diferenta_maxima(x):
    mx = mn = x[0]
    for val in x[1:]:
        if val > mx: mx = val
        if val < mn: mn = val
    return mx - mn  # Θ(n) timp, Θ(1) spațiu`
  },

  {
    id: 'curs5',
    number: 5,
    title: 'Curs 5: Structuri fundamentale, Clase & Analiză empirică',
    shortTitle: 'Curs 5 — Cicluri, Distincte & Empiric',
    badge: 'Analiză III',
    labLink: { view: 'lab', id: 'distinct', label: '🧪 Compară cele 4 variante Elemente Distincte' },
    summary: 'Regulile de calcul pentru structuri secvențiale, condiționale și repetitive, studiul de caz „Elemente distincte” (4 variante) și analiza empirică a eficienței în Python.',
    sections: [
      {
        heading: '1. Analiza structurilor fundamentale de prelucrare',
        bullets: [
          '<strong>Structura secvențială (<code>A₁; A₂; ...; Aₖ</code>):</strong> <code>Θ(max{g₁, ..., gₖ})</code> — contează cea mai costisitoare prelucrare.',
          '<strong>Structura condițională (<code>IF cond THEN P₁ ELSE P₂</code>):</strong> <code>O(max{g₁, g₂})</code> și <code>Ω(min{g₁, g₂})</code>. Dacă ramurile au ordine diferite, nu se poate încadra într-o clasă <code>Θ</code>!',
          '<strong>Prelucrarea repetitivă:</strong> <code>k</code> cicluri <code>FOR</code> suprapuse (<code>1..n</code>) ⇒ <code>Θ(nᵏ)</code>. Dacă limitele sunt variabile, se calculează suma explicit (ex: <code>m ← 3·m</code> în <code>FOR i=1..n</code> cu <code>FOR j=1..m</code> ⇒ <code>3 + 3² + ... + 3ⁿ = Θ(3ⁿ)</code>).'
        ]
      },
      {
        heading: '2. Studiu de caz: Verificarea elementelor distincte (valori din {1..n})',
        bullets: [
          '<strong>Varianta 1 (căutare secvențială dublă):</strong> <code>1 ≤ T(n) ≤ n(n-1)/2</code> ⇒ <code>Ω(1)</code>, <code>O(n²)</code>.',
          '<strong>Varianta 2 (tabel de frecvențe <code>f[1..n]</code>):</strong> <code>n+1 ≤ T(n) ≤ 2n</code> ⇒ <code>Θ(n)</code>, spațiu <code>O(n)</code>.',
          '<strong>Varianta 3 (tabel de frecvențe cu oprire imediată la <code>f[x[i]] >= 2</code>):</strong> <code>4 ≤ T(n) ≤ 2n</code> ⇒ <code>O(n)</code>, <code>Ω(1)</code>, cel mai rapid în caz mediu!',
          '<strong>Varianta 4 (suma lui Gauss <code>s == n(n+1)/2</code>):</strong> <code>T(n) = n ∈ Θ(n)</code> și spațiu suplimentar doar <strong><code>O(1)</code></strong>! (În enunțul cu cel mult o pereche identică, suma diferă dacă există un duplicat... atenție: Varianta 4 e optimă ca memorie, dar Varianta 3 e mai rapidă în caz mediu).'
        ]
      },
      {
        heading: '3. Analiza empirică a eficienței',
        bullets: [
          'Utilă când analiza teoretică e dificilă, pentru a compara implementări pe o mașină reală sau a verifica ipoteze.',
          '<strong>Cei 7 pași:</strong> (1) scopul analizei, (2) măsura eficienței (nr. operații pt. clasă vs. timp fizic pt. mașină), (3) caracteristicile datelor de test (dimensiuni și valori variate, nu doar excepții), (4) adăugarea contoarelor / funcțiilor de timp, (5) generarea datelor, (6) execuția, (7) analiza rezultatelor.'
        ]
      }
    ],
    pseudocode: `// Varianta 4 — Elemente distincte în Θ(n) cu memorie O(1)
verific4(x[1..n]):
  s <- 0
  for i <- 1 to n do
    s <- s + x[i]
  endfor
  if s == n * (n + 1) / 2 then return True
  else return False`,
    python: `# Analiza empirică a timpului fizic în Python (exact din Curs 5)
import time

timpInitial = time.time()
# ... prelucrări ...
s = sum(range(1, 100001))
timpFinal = time.time()
print("Durata (sec):", timpFinal - timpInitial)`
  },

  {
    id: 'curs6',
    number: 6,
    title: 'Curs 6: Analiza metodelor de sortare',
    shortTitle: 'Curs 6 — Inserție, Selecție, Bubble',
    badge: 'Sortări',
    labLink: { view: 'sort', id: 'insertion', label: '📊 Deschide Vizualizatorul Curs 6' },
    summary: 'Proprietățile sortărilor (eficiență, stabilitate, simplitate, naturalețe) și analiza completă (comparații T_C, mutări T_M, stabilitate) pentru Inserție, Selecție și Bubble Sort.',
    sections: [
      {
        heading: '1. Problema sortării & cele 4 proprietăți',
        bullets: [
          '<strong>Sortare internă vs. externă:</strong> internă = secvența încape într-un tablou în RAM cu acces rapid; externă = secvența e prea mare pentru RAM. Metodele analizate sunt <em>in-place</em> (spațiu adițional <code>O(1)</code>).',
          '<strong>1. Eficiența:</strong> volum rezonabil de resurse.',
          '<strong>2. Stabilitatea:</strong> păstrează ordinea relativă a elementelor cu aceeași cheie (ex: <code>(Ana,9)</code> rămâne înaintea lui <code>(Paul,9)</code>).',
          '<strong>3. Simplitatea:</strong> ușor de înțeles și implementat.',
          '<strong>4. Naturalețea:</strong> numărul de operații este proporțional cu gradul de „dezordine” al secvenței inițiale.'
        ]
      },
      {
        heading: '2. Sortarea prin inserție (Insertion Sort)',
        bullets: [
          '<strong>Idee:</strong> fiecare element <code>x[i]</code> (de la <code>i=2..n</code>) este inserat la locul potrivit în subtabloul deja ordonat <code>x[1..i-1]</code>. Varianta cu santinelă folosește <code>x[0]</code> ca zonă de manevră.',
          '<strong>Comparații:</strong> <code>n-1 ≤ T_C(n) ≤ (n+2)(n-1)/2</code>. <strong>Mutări:</strong> <code>2(n-1) ≤ T_M(n) ≤ (n+1)(n+2)/2 - 3</code>.',
          '<strong>Complexitate:</strong> <code>T(n) ∈ Ω(n)</code> (favorabil — deja sortat), <code>T(n) ∈ O(n²)</code> (defavorabil — invers sortat).',
          '<strong>Proprietăți:</strong> <strong>STABILĂ</strong> și <strong>naturală</strong> (excelentă pe tablouri „aproape sortate”).'
        ]
      },
      {
        heading: '3. Sortarea prin selecție (Selection Sort)',
        bullets: [
          '<strong>Idee:</strong> pentru fiecare poziție <code>i = 1..n-1</code>, caută minimul din <code>x[i..n]</code> și îl interschimbă cu <code>x[i]</code>.',
          '<strong>Comparații:</strong> întotdeauna exact <code>T_C(n) = n(n-1)/2</code> (indiferent de ordinea inițială!). <strong>Mutări:</strong> <code>0 ≤ T_M(n) ≤ 3(n-1)</code> (o interschimbare = 3 asignări).',
          '<strong>Complexitate:</strong> <code>T(n) ∈ Θ(n²)</code>.',
          '<strong>Proprietăți:</strong> <strong>INSTABILĂ</strong> (ex: <code>8 5 9 8\' 1</code> ajunge <code>1 5 8\' 8 9</code>!), DAR foarte utilă pentru <strong>sortare parțială</strong> (ex: găsirea primelor <code>k = 10</code> elemente cele mai mari din 10.000!).'
        ]
      },
      {
        heading: '4. Bubble Sort (Interschimbarea elementelor vecine)',
        bullets: [
          '<strong>Idee:</strong> parcurge tabloul și interschimbă elementele adiacente care nu sunt în ordine.',
          '<strong>Varianta clasică:</strong> <code>T_C(n) = n(n-1)/2</code>, <code>0 ≤ T_M(n) ≤ 3n(n-1)/2</code> ⇒ <code>Θ(n²)</code> — de evitat!',
          '<strong>Variante optimizate din curs:</strong> (a) cu flag <code>sw</code> (se oprește când nu mai sunt interschimbări); (b) cu <code>t</code> = poziția ultimei interschimbări (<code>n-1 ≤ T_C(n) ≤ n(n-1)/2</code>).',
          '<strong>Proprietăți:</strong> <strong>STABILĂ</strong> dacă se folosește inegalitate strictă (<code>x[j] > x[j+1]</code>).'
        ]
      }
    ],
    pseudocode: `// Sortare prin inserție (cu x[0])     // Sortare prin selecție
Insertie2(x[0..n]):                    Selectie(x[1..n]):
  FOR i <- 2, n DO                       FOR i <- 1, n-1 DO
    x[0] <- x[i]; j <- i - 1               k <- i
    WHILE x[0] < x[j] DO                   FOR j <- i+1, n DO
      x[j+1] <- x[j]; j <- j - 1             IF x[k] > x[j] THEN k <- j
    ENDWHILE                               ENDFOR
    x[j+1] <- x[0]                         IF k <> i THEN x[i] <-> x[k]
  ENDFOR                                 ENDFOR`,
    python: `# Sortare prin inserție & selecție în Python
def insertie(x):
    for i in range(1, len(x)):
        aux = x[i]
        j = i - 1
        while j >= 0 and aux < x[j]:
            x[j + 1] = x[j]
            j -= 1
        x[j + 1] = aux
    return x

def selectie(x):
    n = len(x)
    for i in range(n - 1):
        k = i
        for j in range(i + 1, n):
            if x[k] > x[j]:
                k = j
        if k != i:
            x[i], x[k] = x[k], x[i]
    return x`
  },

  {
    id: 'curs7',
    number: 7,
    title: 'Curs 7: Tehnici de proiectare — Tehnica reducerii & Recursivitate',
    shortTitle: 'Curs 7 — Reducere, Recursivitate, Hanoi',
    badge: 'Reducere',
    labLink: { view: 'lab', id: 'hanoi', label: '🗼 Testează Hanoi, Permutări & Putere' },
    summary: 'Forță brută vs. Tehnica reducerii (Decrease and Conquer), algoritmi recursivi (stiva de apeluri, corectitudine cu invariant, substituție directă/inversă), generarea permutărilor și Turnurile din Hanoi.',
    sections: [
      {
        heading: '1. Tehnici de proiectare & Forța brută vs. Reducere',
        bullets: [
          '<strong>Tehnică de proiectare:</strong> o metodă generală de rezolvare algoritmică a unei clase de probleme din diverse domenii (Forță brută, Reducere, Divizare, Greedy, Programare dinamică, Backtracking).',
          '<strong>Forța brută:</strong> abordare directă din enunț, adesea prin analiză exhaustivă a spațiului soluțiilor (ex: <code>Power(x,n)</code> în <code>Θ(n)</code>, <code>Factorial(n)</code> în <code>Θ(n)</code>).',
          '<strong>Tehnica reducerii (Decrease and Conquer):</strong> folosește legătura dintre soluția unei probleme și soluția unei instanțe de dimensiune mai mică. Pentru <code>xⁿ</code>: calculăm <code>x^(n/2)</code> <strong>o singură dată</strong> (<code>p ← power5(x, n DIV 2)</code>) ⇒ <code>Θ(log n)</code>! Atenție: dacă apelăm <code>pow(x,n/2)*pow(x,n/2)</code> de două ori, recurența devine <code>T(n)=2T(n/2)+1 = n-1 ∈ Θ(n)</code>!'
        ]
      },
      {
        heading: '2. Algoritmi recursivi — Stivă, Corectitudine & Recurențe',
        bullets: [
          '<strong>Auto-apel &amp; Condiție de oprire:</strong> recursivitate directă vs. indirectă, simplă (1 auto-apel) vs. multiplă (ex: Hanoi).',
          '<strong>Cost suplimentar:</strong> fiecare apel recursiv salvează informații pe <strong>stiva programului</strong> (ex: <code>fact(4)</code> pune pe stivă <code>[4] → [3,4] → [2,3,4] → [1,2,3,4]</code>).',
          '<strong>Invariant (corectitudine):</strong> o proprietate adevărată pentru cazul particular care rămâne adevărată după apelul recursiv și implică postcondiția (ex: <code>rez = n!</code> sau <code>rez = cmmdc(a,b)</code>).',
          '<strong>Rezolvarea recurențelor:</strong> <em>Substituție directă</em> (intuire + inducție) sau <em>Substituție inversă / metoda iterației</em> (desfășurare și însumare). Ex: <code>alg(n DIV 10) + n MOD 10</code> (suma cifrelor) are complexitate <code>Θ(log n)</code>.'
        ]
      },
      {
        heading: '3. Aplicații celebre & Cele 4 variante ale tehnicii reducerii',
        bullets: [
          '<strong>Generarea permutărilor <code>perm(k)</code>:</strong> plasează fiecare element pe poziția <code>k</code> prin <code>x[i] ↔ x[k]</code>, apelează <code>perm(k-1)</code> și reface <code>x[i] ↔ x[k]</code>. Recurență: <code>T(k) = k(T(k-1)+2) ⇒ Θ(n!)</code>.',
          '<strong>Turnurile din Hanoi <code>hanoi(n, S, D, I)</code>:</strong> mută <code>n-1</code> discuri <code>S → I</code>, mută discul mare <code>S → D</code>, mută <code>n-1</code> discuri <code>I → D</code>. Recurență: <code>T(n) = 2T(n-1)+1 = 2ⁿ - 1 ∈ Θ(2ⁿ)</code>.',
          '<strong>4 variante de reducere:</strong> (1) scăderea unei constante (<code>n!</code>), (2) împărțirea la o constantă (<code>xⁿ</code>, à la Russe), (3) scăderea unei valori variabile (<code>cmmdc</code> prin scăderi), (4) împărțirea la o valoare variabilă (<code>cmmdc(b, a MOD b)</code>).'
        ]
      }
    ],
    pseudocode: `// Putere rapidă (exponent arbitrar)    // Turnurile din Hanoi
power5(x, n):                           hanoi(n, S, D, I):
  IF n == 1 THEN RETURN x                 IF n == 1 THEN move(S -> D)
  ELSE                                    ELSE
    p <- power5(x, n DIV 2)                 hanoi(n - 1, S, I, D)
    IF n MOD 2 == 0 THEN RETURN p * p       move(S -> D)
    ELSE RETURN p * p * x                   hanoi(n - 1, I, D, S)
  ENDIF                                   ENDIF`,
    python: `# Putere rapidă Θ(log n) și Hanoi Θ(2^n) în Python
def power5(x, n):
    if n == 1:
        return x
    p = power5(x, n // 2)
    return p * p if n % 2 == 0 else p * p * x

def hanoi(n, s='S', d='D', i='I'):
    if n == 1:
        print(f"{s} -> {d}")
    else:
        hanoi(n - 1, s, i, d)
        print(f"{s} -> {d}")
        hanoi(n - 1, i, d, s)`
  },

  {
    id: 'curs8',
    number: 8,
    title: 'Curs 8: Tehnica divizării (Divide & Conquer), Teorema Master & MergeSort',
    shortTitle: 'Curs 8 — Divizare, Master & MergeSort',
    badge: 'Divizare',
    labLink: { view: 'sort', id: 'mergesort', label: '📊 Vizualizează MergeSort & Căutare Binară' },
    summary: 'Schema generală Divide & Conquer, calculul maximului, regula funcțiilor netede, căutarea binară (recursivă și iterativă), Teorema Master și sortarea prin interclasare (MergeSort).',
    sections: [
      {
        heading: '1. Ideea de bază & Regula funcțiilor „netede”',
        bullets: [
          '<strong>Divide &amp; Conquer:</strong> descompune problema în <code>m</code> subprobleme <strong>independente</strong> de dimensiuni apropiate; dacă <code>n ≤ n_c</code> (<strong>dimensiune critică</strong>) se rezolvă direct, altfel recursiv + <strong>combinare</strong>.',
          '<strong>Exemplu 1 — Maximul unui tablou <code>maxim(x[s..d])</code>:</strong> împarte în <code>[s..m]</code> și <code>[m+1..d]</code>; <code>T(n) = 2T(n/2) + 1 = n - 1 ∈ Θ(n)</code>.',
          '<strong>Regula funcțiilor „netede” (Smoothness Rule):</strong> dacă <code>T(n) ∈ Θ(f(n))</code> pentru <code>n = bᵐ</code>, <code>T</code> e crescătoare și <code>f(cn) ∈ Θ(f(n))</code> (valabil pt. logaritmi și polinoame, NU pt. exponențiale), atunci <code>T(n) ∈ Θ(f(n))</code> pentru <strong>orice</strong> <code>n</code>.'
        ]
      },
      {
        heading: '2. Exemplu 2 — Căutarea binară (recursivă & iterativă)',
        bullets: [
          'Se aplică pe un tablou <strong>ordonat crescător</strong>; compară <code>v</code> cu mijlocul <code>x[m]</code> și continuă doar într-o jumătate (deci tehnic este <strong>reducere</strong>: <code>k = 1, m = 2</code>).',
          '<strong>Invariant pentru <code>cautbin2</code>:</strong> <em>„v este în x[1..n] ⇔ v este în x[s..d]”</em>.',
          '<strong>Eficiență:</strong> <code>T(n) = T(n/2) + 1 ⇒ T(n) = ⌊lg n⌋ + 1 ∈ O(lg n)</code>.'
        ]
      },
      {
        heading: '3. Teorema „Master” (notația din curs)',
        bullets: [
          'Pentru recurența <code>T(n) = k · T(n / m) + T_DC(n)</code>, cu <code>T_DC(n) ∈ Θ(nᵈ)</code> (<code>d ≥ 0</code>), unde <code>m</code> = nr. subprobleme în care se împarte și <code>k</code> = nr. subprobleme rezolvate efectiv:',
          '• Dacă <code>k &lt; mᵈ</code> ⇒ <code>T(n) ∈ Θ(nᵈ)</code>',
          '• Dacă <code>k == mᵈ</code> ⇒ <code>T(n) ∈ Θ(nᵈ · log n)</code> (ex: Căutare binară <code>k=1,m=2,d=0 ⇒ O(lg n)</code>; MergeSort <code>k=2,m=2,d=1 ⇒ Θ(n lg n)</code>)',
          '• Dacă <code>k &gt; mᵈ</code> ⇒ <code>T(n) ∈ Θ(n^(log k / log m))</code> (ex: Maxim <code>k=2,m=2,d=0 ⇒ Θ(n)</code>).'
        ]
      },
      {
        heading: '4. Sortarea prin interclasare (MergeSort)',
        bullets: [
          '<strong>Divizare:</strong> în funcție de poziție (<code>m ← (s+d) DIV 2</code>); <strong>Combinare:</strong> interclasare în <code>O(n)</code> (clasică sau cu santinele <code>∞</code>).',
          '<strong>Complexitate:</strong> <code>k = 2, m = 2, d = 1 ⇒ Θ(n lg n)</code> în toate cazurile.',
          '<strong>Proprietăți:</strong> <strong>STABILĂ</strong> (dacă se folosește <code>≤</code> la interclasare), dar are <strong>dezavantajul</strong> că necesită un tablou adițional de dimensiune <code>O(n)</code>.'
        ]
      }
    ],
    pseudocode: `// Sortare prin interclasare (MergeSort — Curs 8)
sortare(x[s..d]):
  IF s < d THEN
    m <- (s + d) DIV 2                   // divizare
    x[s..m]   <- sortare(x[s..m])        // rezolvare
    x[m+1..d] <- sortare(x[m+1..d])
    x[s..d]   <- interclasare(x[s..m], x[m+1..d]) // combinare
  ENDIF
  RETURN x[s..d]`,
    python: `# MergeSort și Căutare Binară în Python
def merge_sort(x):
    if len(x) <= 1:
        return x
    m = len(x) // 2
    st = merge_sort(x[:m])
    dr = merge_sort(x[m:])
    rez, i, j = [], 0, 0
    while i < len(st) and j < len(dr):
        if st[i] <= dr[j]:
            rez.append(st[i]); i += 1
        else:
            rez.append(dr[j]); j += 1
    return rez + st[i:] + dr[j:]`
  }
];
