// ==========================================================
// AlgoLab — Toate întrebările grilă OFICIALE din Cursurile 1–6
// ==========================================================

window.QUIZ_QUESTIONS = [
  // -------------------- CURS 1 (6 grile) --------------------
  {
    id: 101,
    course: 'Curs 1',
    question: 'Una dintre proprietățile esențiale pe care trebuie să le îndeplinească un algoritm este Finitudinea. Ce înseamnă această proprietate?',
    options: [
      'Algoritmul este aplicabil doar unor cazuri particulare.',
      'Algoritmul oferă rezultate corecte pentru orice intrare validă.',
      'Algoritmul se termină după un număr finit de prelucrări.',
      'Algoritmul nu necesită un volum mare de spațiu de stocare.'
    ],
    correct: 2,
    explanation: 'Finitudinea (finitețea) cere ca algoritmul să se oprească după un număr finit de pași/prelucrări (ex. evitarea buclelor infinite precum x=1; x+=2; stop dacă x==10).'
  },
  {
    id: 102,
    course: 'Curs 1',
    question: 'Care este definiția unui algoritm?',
    options: [
      'O metodă care implică exclusiv calcule cu vectori și matrici.',
      'O succesiune finită de operații care, aplicate datelor de intrare, conduc la soluție.',
      'Un limbaj artificial utilizat pentru a descrie pașii de prelucrare.',
      'Un sistem de recomandare adaptiv (ex: YouTube).'
    ],
    correct: 1,
    explanation: 'Conform Cursului 1, un algoritm este o succesiune finită de operații care, aplicate datelor de intrare ale unei probleme, conduc la soluție.'
  },
  {
    id: 103,
    course: 'Curs 1',
    question: 'Ce reprezintă Eficiența unui algoritm?',
    options: [
      'Faptul că pașii algoritmului sunt neambigui.',
      'Faptul că este aplicabil unei întregi clase de probleme.',
      'Faptul că necesită un volum rezonabil de resurse de calcul (spațiu de stocare, timp de execuție).',
      'Faptul că dă rezultate corecte pentru orice intrare validă.'
    ],
    correct: 2,
    explanation: 'Eficiența vizează resursele de calcul consumate: timpul de execuție și spațiul de memorie necesar.'
  },
  {
    id: 104,
    course: 'Curs 1',
    question: 'Care tip de date structurate este caracterizat de faptul că ordinea elementelor sale nu are importanță?',
    options: ['Secvență', 'Matrice', 'Mulțime', 'Listă'],
    correct: 2,
    explanation: 'Într-o mulțime ordinea elementelor nu contează: {3, 7, 4} = {3, 4, 7}. Într-o secvență sau listă ordinea contează.'
  },
  {
    id: 105,
    course: 'Curs 1',
    question: 'Ce afirmație descrie cel mai bine proprietatea de Generalitate a unui algoritm?',
    options: [
      'Algoritmul poate fi descris în Pseudocod sau Scheme Logice.',
      'Algoritmul se termină după un număr finit de pași.',
      'Algoritmul este aplicabil unei întregi clase de probleme, nu doar unor cazuri particulare.',
      'Algoritmul necesită un timp de execuție rezonabil (eficiență).'
    ],
    correct: 2,
    explanation: 'Generalitatea înseamnă că algoritmul rezolvă corect toate instanțele valide ale clasei de probleme, nu doar un exemplu particular.'
  },
  {
    id: 106,
    course: 'Curs 1',
    question: 'În contextul proprietăților algoritmilor, ce înseamnă Claritatea (sau neambiguitatea)?',
    options: [
      'Algoritmul poate fi exprimat într-un limbaj de programare evoluat (ex: Python).',
      'Algoritmul funcționează corect chiar și cu date de intrare neașteptate.',
      'Pașii algoritmului sunt neambigui (nu lasă loc de interpretări).',
      'Algoritmul se oprește după un număr rezonabil de comparații.'
    ],
    correct: 2,
    explanation: 'Claritatea (rigurozitatea) impune ca fiecare pas al algoritmului să fie definit precis și neambiguu.'
  },

  // -------------------- CURS 2 (6 grile) --------------------
  {
    id: 201,
    course: 'Curs 2',
    question: 'În contextul algoritmilor, ce reprezintă un exemplu de date structurate?',
    options: [
      'Numere întregi (int).',
      'Variabile booleene.',
      'Caractere.',
      'Tablouri (sau matrici).'
    ],
    correct: 3,
    explanation: 'Numerele întregi, booleenele și caracterele sunt date simple (o singură valoare). Tablourile și matricile sunt date structurate.'
  },
  {
    id: 202,
    course: 'Curs 2',
    question: 'Cum se numește o acțiune (operație) efectuată de un algoritm?',
    options: [
      'Variabilă.',
      'Modul.',
      'Instrucțiune (implicată în prelucrări).',
      'Parametru formal.'
    ],
    correct: 2,
    explanation: 'O instrucțiune reprezintă o acțiune (operație) executată de către un algoritm (atribuire, control, transfer sau structurată).'
  },
  {
    id: 203,
    course: 'Curs 2',
    question: 'Câte atribuiri și câte variabile auxiliare sunt necesare, în general, pentru a realiza interschimbarea valorilor a două variabile (excluzând facilitățile specifice Python)?',
    options: [
      'O atribuire și nicio variabilă auxiliară.',
      'Două atribuiri și o variabilă auxiliară.',
      'Trei atribuiri și două variabile auxiliare.',
      'Trei atribuiri și o variabilă auxiliară.'
    ],
    correct: 3,
    explanation: 'Interschimbarea a ↔ b se face clasic prin 3 atribuiri și 1 variabilă auxiliară: aux = a; a = b; b = aux (analogia cu cele două pahare și al treilea pahar).'
  },
  {
    id: 204,
    course: 'Curs 2',
    question: 'Care este rolul principal al parametrilor efectivi în apelul unui subalgoritm?',
    options: [
      'Să acționeze ca variabile locale în cadrul subalgoritmului.',
      'Să înlocuiască parametrii formali (generici) cu valori concrete în momentul apelului.',
      'Să declare variabilele globale utilizate în algoritmul principal.',
      'Să reprezinte rezultatul returnat de către subalgoritm.'
    ],
    correct: 1,
    explanation: 'Parametrii formali apar în definiția subalgoritmului, iar la apel sunt înlocuiți cu valorile concrete ale parametrilor efectivi.'
  },
  {
    id: 205,
    course: 'Curs 2',
    question: 'De ce algoritmul Înmulțirea à la Russe garantează finitudinea prelucrării (în ipoteza că factorul a este nenul)?',
    options: [
      'Deoarece numărul de dublări ale lui b este întotdeauna par.',
      'Deoarece, ca urmare a împărțirilor succesive la 2, valorile de pe prima coloană descresc până se ajunge la un cât egal cu 1.',
      'Deoarece folosește o buclă while în implementarea Python.',
      'Deoarece se folosesc variabile locale.'
    ],
    correct: 1,
    explanation: 'Împărțind repetat numărul natural nenul a la 2 (câtul întreg), valoarea scade strict la fiecare pas până ajunge la 1, garantând terminarea în ⌊log₂ a⌋ pași.'
  },
  {
    id: 206,
    course: 'Curs 2',
    question: 'Exercițiu Curs 2: Pentru `x = 4; y = 6; while y > 0 do x = x + 1; y = y - 1; endwhile`, ce valoare va avea variabila x după execuție?',
    options: ['5', '4', '6', '10'],
    correct: 3,
    explanation: 'Bucla se execută de 6 ori (cât timp y scade de la 6 la 0), incrementând x de 6 ori: 4 + 6 = 10.'
  },

  // -------------------- CURS 3 (8 grile) --------------------
  {
    id: 301,
    course: 'Curs 3',
    question: 'Care este scopul principal al analizei eficienței algoritmilor?',
    options: [
      'Determinarea limbajului de programare cel mai adecvat pentru implementare.',
      'Estimarea volumului de resurse de calcul (spațiu și timp) necesare execuției algoritmilor.',
      'Asigurarea că algoritmul respectă proprietatea de finitudine.',
      'Stabilirea ordinului de creștere pentru cazurile rare.'
    ],
    correct: 1,
    explanation: 'Analiza eficienței (complexității) estimează volumul de resurse de calcul (memorie și timp) necesare execuției algoritmilor.'
  },
  {
    id: 302,
    course: 'Curs 3',
    question: 'Conform ipotezei de bază a analizei eficienței, de ce depinde volumul resurselor de calcul necesare execuției unui algoritm?',
    options: [
      'Exclusiv de numărul de operații de atribuire.',
      'De viteza procesorului utilizat.',
      'De volumul și/sau de caracteristicile datelor de intrare (adică dimensiunea problemei).',
      'De numărul de subalgoritmi utilizați.'
    ],
    correct: 2,
    explanation: 'Ipoteza de bază este că resursele necesare depind de dimensiunea și proprietățile datelor de intrare.'
  },
  {
    id: 303,
    course: 'Curs 3',
    question: 'Care dintre următoarele analize este considerată, de regulă, mai importantă pentru estimarea marginii superioare a timpului de execuție?',
    options: [
      'Eficiența în raport cu spațiul de memorie.',
      'Analiza în cazul cel mai defavorabil.',
      'Analiza în cazul cel mai favorabil.',
      'Analiza în cazul mediu.'
    ],
    correct: 1,
    explanation: 'Analiza în cazul cel mai defavorabil oferă o margine superioară garantată pentru orice date de intrare de dimensiune n.'
  },
  {
    id: 304,
    course: 'Curs 3',
    question: 'Dacă se consideră un algoritm pentru calculul sumei a două matrici cu m linii și n coloane, care este dimensiunea problemei?',
    options: ['n', 'n + 1', 'log₂n', '(m, n) sau mn'],
    correct: 3,
    explanation: 'O matrice de m linii și n coloane are m·n componente, deci dimensiunea problemei este (m, n) sau mn.'
  },
  {
    id: 305,
    course: 'Curs 3',
    question: 'Ce presupune ipoteza simplificatoare a modelului de calcul Mașina cu Acces Aleator (RAM) referitoare la timpul de execuție al prelucrărilor elementare?',
    options: [
      'Timpul de execuție este întotdeauna unitar (egal cu 1).',
      'Timpul de execuție depinde de locația datelor în memorie.',
      'Timpul de execuție al unei prelucrări elementare nu depinde de valorile operanzilor.',
      'Prelucrările sunt executate în paralel.'
    ],
    correct: 2,
    explanation: 'În modelul RAM, timpul de execuție al unei operații elementare nu depinde de valorile operanzilor (ex: 1+2 durează la fel ca 12433+4567).'
  },
  {
    id: 306,
    course: 'Curs 3',
    question: 'Care este unitatea de măsură folosită pentru estimarea teoretică a timpului de execuție al unui algoritm?',
    options: [
      'Secunda (măsurată cu un cronometru).',
      'Numărul de variabile locale utilizate.',
      'Timpul necesar execuției unei prelucrări elementare (de bază).',
      'log₂n (logaritmul binar al dimensiunii problemei).'
    ],
    correct: 2,
    explanation: 'Teoretic, timpul de execuție se măsoară prin numărul de prelucrări elementare (asignări, operații aritmetice, comparații, logice).'
  },
  {
    id: 307,
    course: 'Curs 3',
    question: 'În analiza algoritmilor, ce reprezintă Operația dominantă?',
    options: [
      'Operația care se execută o singură dată la începutul algoritmului (ex: inițializarea).',
      'Cea mai frecventă sau costisitoare operație din cadrul algoritmului.',
      'O operație logică de tip AND.',
      'Operația care nu depinde de dimensiunea problemei.'
    ],
    correct: 1,
    explanation: 'Operația dominantă este cea mai frecventă/costisitoare operație; contorizarea ei este suficientă pentru a determina ordinul de complexitate.'
  },
  {
    id: 308,
    course: 'Curs 3',
    question: 'În algoritmul de calcul al produsului dintre o matrice A(m×n) și un vector x(n×1), câte operații de înmulțire sunt efectuate?',
    options: ['m + n', 'm + n - 1', 'm × n + 1', 'm × n'],
    correct: 3,
    explanation: 'Avem două cicluri imbricate: i de la 0 la m-1 (m iterații) și j de la 0 la n-1 (n iterații) ⇒ exact m × n înmulțiri A[i,j]*x[j].'
  },

  // -------------------- CURS 4 & 5 (8 grile) --------------------
  {
    id: 401,
    course: 'Curs 4',
    question: 'Ce reprezintă „termenul dominant” în expresia timpului de execuție?',
    options: [
      'Termenul care are cea mai mică valoare constantă.',
      'Orice variabilă definită la începutul algoritmului.',
      'Termenul care devine semnificativ mai mare decât ceilalți atunci când dimensiunea problemei crește.',
      'Numărul de parametri formali ai unui subalgoritm.'
    ],
    correct: 2,
    explanation: 'Termenul dominant dictează comportarea asimptotică a timpului de execuție pe măsură ce dimensiunea n devine mare.'
  },
  {
    id: 402,
    course: 'Curs 4',
    question: 'Dacă limita raportului a doi timpi de execuție T1(n)/T2(n) când n → ∞ este 0, ce putem concluziona?',
    options: [
      'T1(n) are un ordin de creștere mai mare decât T2(n).',
      'T1(n) are un ordin de creștere mai mic decât T2(n).',
      'Ambii algoritmi au același ordin de creștere.',
      'T1(n) este un algoritm exponențial.'
    ],
    correct: 1,
    explanation: 'Dacă lim T1(n)/T2(n) = 0, numitorul T2(n) crește mult mai rapid, deci T1(n) are un ordin de creștere mai mic (este asimptotic mai eficient).'
  },
  {
    id: 403,
    course: 'Curs 4',
    question: 'Ce definește notația Θ(g(n)) (Theta)?',
    options: [
      'Doar o margine superioară a timpului de execuție.',
      'Doar o margine inferioară a timpului de execuție.',
      'O funcție care este mărginită asimptotic atât superior cât și inferior de g(n).',
      'Un algoritm care se termină în timp constant.'
    ],
    correct: 2,
    explanation: 'f(n) ∈ Θ(g(n)) dacă există c1, c2 > 0 și n0 astfel încât c1·g(n) ≤ f(n) ≤ c2·g(n) pentru orice n ≥ n0, adică Θ(g) = O(g) ∩ Ω(g).'
  },
  {
    id: 404,
    course: 'Curs 4',
    question: 'În stabilirea ordinului de complexitate, ce importanță are baza logaritmilor?',
    options: [
      'Este critică; baza 10 este mult mai lentă decât baza 2.',
      'Baza logaritmilor nu este relevantă asimptotic.',
      'Doar logaritmii naturali (baza e) sunt acceptați în notația O.',
      'Baza trebuie să fie întotdeauna egală cu numărul de elemente din tablou.'
    ],
    correct: 1,
    explanation: 'Schimbarea bazei logaritmului introduce doar un factor constant (log_a(n) = log_b(n) / log_b(a)), iar constantele se ignoră în Θ/O/Ω.'
  },
  {
    id: 405,
    course: 'Curs 5',
    question: 'Ce se întâmplă cu complexitatea asimptotică a k cicluri FOR suprapuse, unde fiecare contor variază de la 1 la n?',
    options: [
      'Complexitatea este Θ(n + k).',
      'Complexitatea este Θ(kⁿ).',
      'Complexitatea este Θ(nᵏ).',
      'Complexitatea rămâne liniară, Θ(n).'
    ],
    correct: 2,
    explanation: 'Fiecare ciclu execută n iterații pentru fiecare iterație a ciclului exterior ⇒ n · n · ... · n (de k ori) = Θ(nᵏ).'
  },
  {
    id: 406,
    course: 'Curs 5',
    question: 'Pentru un tablou nesortat de n întregi, care este complexitatea minimă necesară pentru a găsi perechea (x, y) care maximizează |x - y|?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correct: 2,
    explanation: 'Diferența maximă este max(x) - min(x), iar minimul și maximul se găsesc printr-o singură parcurgere a tabloului în Θ(n) / O(n).'
  },
  {
    id: 407,
    course: 'Curs 5',
    question: 'De ce este utilă analiza empirică a eficienței?',
    options: [
      'Pentru a demonstra matematic că un algoritm este corect.',
      'Pentru a compara implementarea unui algoritm pe o anumită mașină de calcul (timp fizic).',
      'Pentru a evita complet analiza asimptotică.',
      'Pentru a calcula complexitatea fără a rula programul.'
    ],
    correct: 1,
    explanation: 'Analiza empirică presupune rularea implementării pe date de test variate și măsurarea timpului fizic sau a contoarelor de operații.'
  },
  {
    id: 408,
    course: 'Curs 5',
    question: 'Problema verificării dacă un tablou cu valori între 1 și n are toate elementele distincte (cu cel mult o pereche identică) poate fi rezolvată în Θ(n) fără spațiu suplimentar de dimensiune n prin ce metodă?',
    options: [
      'Căutare secvențială dublă.',
      'Calcularea sumei elementelor și compararea cu n(n+1)/2.',
      'Sortarea tabloului prin inserție.',
      'Utilizarea unui tabel de frecvență.'
    ],
    correct: 1,
    explanation: 'Varianta 4 din Curs 5 calculează suma elementelor într-o singură variabilă s (spațiu O(1)) și verifică dacă s == n(n+1)/2 în timp Θ(n).'
  },

  // -------------------- CURS 6 (9 grile) --------------------
  {
    id: 601,
    course: 'Curs 6',
    question: 'Ce înseamnă că o metodă de sortare este „stabilă”?',
    options: [
      'Algoritmul nu depășește niciodată complexitatea O(n²).',
      'Algoritmul poate fi implementat în orice limbaj de programare.',
      'Păstrează ordinea relativă a elementelor care au aceeași valoare a cheii de sortare.',
      'Numărul de operații este proporțional cu gradul de dezordine al secvenței.'
    ],
    correct: 2,
    explanation: 'O metodă stabilă păstrează ordinea inițială a elementelor cu chei egale (ex: (Ana,9) rămâne înaintea lui (Paul,9)).'
  },
  {
    id: 602,
    course: 'Curs 6',
    question: 'Care este ideea de bază a algoritmului de sortare prin inserție?',
    options: [
      'Căutarea minimului în tot tabloul și plasarea lui pe prima poziție.',
      'Interschimbarea elementelor vecine până când tabloul este ordonat.',
      'Fiecare element, începând cu al doilea, este inserat în subtabloul ordonat care îl precede.',
      'Împărțirea tabloului în două jumătăți egale și sortarea lor separată.'
    ],
    correct: 2,
    explanation: 'Sortarea prin inserție extinde pas cu pas subtabloul deja ordonat x[1..i-1] inserând elementul x[i] pe poziția corectă.'
  },
  {
    id: 603,
    course: 'Curs 6',
    question: 'În ce condiții este considerată o metodă de sortare ca fiind „naturală”?',
    options: [
      'Dacă utilizează o zonă de manevră pe poziția x[0].',
      'Dacă numărul de operații necesare este proporțional cu gradul de „dezordine” al secvenței inițiale.',
      'Dacă este simplu de înțeles și de implementat.',
      'Dacă este eficientă pentru un milion de întregi.'
    ],
    correct: 1,
    explanation: 'Naturalețea înseamnă că metoda face mai puține operații când secvența este aproape sortată (ex: Insertion Sort face doar n-1 comparații pe vector sortat).'
  },
  {
    id: 604,
    course: 'Curs 6',
    question: 'Care este complexitatea (eficiența) sortării prin inserție în cel mai favorabil caz?',
    options: ['T(n) ∈ Θ(n²)', 'T(n) ∈ Ω(n)', 'T(n) ∈ O(log n)', 'T(n) ∈ Θ(n log n)'],
    correct: 1,
    explanation: 'În cel mai favorabil caz (tablou deja ordonat), Insertion Sort face n-1 comparații și 2(n-1) mutări ⇒ 3(n-1) operații, deci T(n) ∈ Ω(n).'
  },
  {
    id: 605,
    course: 'Curs 6',
    question: 'Ce caracterizează „sortarea internă”?',
    options: [
      'Sortarea se face în interiorul unei funcții recursive.',
      'Secvența este prea mare pentru a fi încărcată în memoria RAM.',
      'Secvența este stocată într-un tablou care permite accesul rapid la oricare dintre elemente.',
      'Algoritmul nu utilizează nicio variabilă auxiliară (spațiu O(0)).'
    ],
    correct: 2,
    explanation: 'Sortarea internă presupune că întreaga secvență încape în memoria internă (tablou) cu acces direct rapid la orice element.'
  },
  {
    id: 606,
    course: 'Curs 6',
    question: 'Câte comparații efectuează sortarea prin selecție pentru un tablou de dimensiune n?',
    options: [
      'n - 1',
      'n(n - 1) / 2',
      'Depinde de cât de sortat este tabloul inițial.',
      '3(n - 1)'
    ],
    correct: 1,
    explanation: 'Selection Sort caută minimul în x[i..n] pentru fiecare i = 1..n-1, efectuând mereu (n-1)+(n-2)+...+1 = n(n-1)/2 comparații.'
  },
  {
    id: 607,
    course: 'Curs 6',
    question: 'Care este principalul dezavantaj al sortării prin selecție (din Curs 6)?',
    options: [
      'Efectuează prea multe mutări de elemente.',
      'Este foarte greu de implementat.',
      'Nu este o metodă stabilă.',
      'Este mai lentă decât Bubble Sort în toate cazurile.'
    ],
    correct: 2,
    explanation: 'Interschimbările la distanță ale sortării prin selecție pot schimba ordinea relativă a elementelor egale (ex: 8 5 9 8\' 1 → 1 5 8\' 8 9), deci NU este stabilă.'
  },
  {
    id: 608,
    course: 'Curs 6',
    question: 'Care este ideea de bază a algoritmului Bubble Sort (interschimbarea elementelor vecine)?',
    options: [
      'Se alege un „pivot” și se împart elementele în jurul lui.',
      'Se parcurge tabloul și se compară elementele adiacente, interschimbându-le dacă nu sunt în ordinea dorită.',
      'Se inserează elementul curent direct la finalul tabloului.',
      'Se caută minimul și se mută la finalul secvenței.'
    ],
    correct: 1,
    explanation: 'Bubble Sort compară succesiv perechile de elemente vecine (x[j], x[j+1]) și le interschimbă dacă x[j] > x[j+1].'
  },
  {
    id: 609,
    course: 'Curs 6',
    question: 'Dacă trebuie să găsiți doar al 10-lea cel mai mare element dintr-un tablou de 10.000 de elemente, care algoritm ar fi cel mai „natural” punct de pornire?',
    options: [
      'Sortarea prin inserție',
      'Sortarea prin selecție',
      'Bubble Sort',
      'O metodă de sortare externă'
    ],
    correct: 1,
    explanation: 'Sortarea prin selecție permite oprirea după doar k = 10 pași (sortare parțială), plasând primele 10 maxime pe pozițiile lor finale în O(10·n)!'
  },

  // -------------------- CURS 7 — TEHNICA REDUCERII (10 grile oficiale) --------------------
  {
    id: 701,
    course: 'Curs 7',
    question: 'Ce reprezintă o tehnică de proiectare a algoritmilor?',
    options: [
      'O implementare specifică într-un limbaj de programare pentru o problemă unică.',
      'O metodă generală de rezolvare algoritmică a unei clase de probleme din diverse domenii.',
      'Un set de reguli stricte care garantează întotdeauna cel mai eficient algoritm posibil.',
      'O metodă de analiză a complexității spațiale a unui program deja scris.'
    ],
    correct: 1,
    explanation: 'O tehnică de proiectare (forță brută, reducere, divizare, greedy, PD, backtracking) oferă o schemă generală aplicabilă multor probleme din domenii variate.'
  },
  {
    id: 702,
    course: 'Curs 7',
    question: 'Care este caracteristica principală a tehnicii forței brute (brute force)?',
    options: [
      'Rezolvă problema prin reducerea succesivă a dimensiunii acesteia.',
      'Este întotdeauna cea mai eficientă metodă de rezolvare.',
      'Este o abordare directă, bazată pe enunț, care implică adesea o analiză exhaustivă a spațiului soluțiilor.',
      'Utilizează exclusiv apeluri recursive pentru a găsi soluția.'
    ],
    correct: 2,
    explanation: 'Forța brută pornește direct din enunțul problemei și analizează exhaustiv configurațiile posibile; este simplă, dar adesea ineficientă.'
  },
  {
    id: 703,
    course: 'Curs 7',
    question: 'Care este ideea centrală a tehnicii reducerii?',
    options: [
      'Împărțirea problemei în două subprobleme independente de dimensiuni egale.',
      'Folosirea legăturii dintre soluția unei probleme și soluția unei instanțe de dimensiune mai mică a aceleiași probleme.',
      'Transformarea problemei într-o formă care nu necesită memorie suplimentară.',
      'Analiza tuturor cazurilor posibile până la găsirea soluției optime.'
    ],
    correct: 1,
    explanation: 'Tehnica reducerii (Decrease and Conquer) reduce succesiv dimensiunea problemei până la o instanță suficient de mică pentru a fi rezolvată direct.'
  },
  {
    id: 704,
    course: 'Curs 7',
    question: 'De ce pot fi costisitori algoritmii recursivi din punctul de vedere al execuției?',
    options: [
      'Deoarece nu pot fi transformați niciodată în procese iterative.',
      'Deoarece necesită întotdeauna un număr infinit de pași.',
      'Din cauza costurilor suplimentare generate de utilizarea stivei programului pentru a salva informațiile la fiecare apel.',
      'Deoarece nu pot conține cazuri particulare pentru oprire.'
    ],
    correct: 2,
    explanation: 'La fiecare apel recursiv se plasează pe stiva programului parametri, variabile locale și adresa de revenire.'
  },
  {
    id: 705,
    course: 'Curs 7',
    question: 'Ce este un „invariant” în contextul verificării corectitudinii unui algoritm recursiv?',
    options: [
      'O valoare care se schimbă la fiecare apel recursiv.',
      'O proprietate referitoare la starea algoritmului care este adevărată pentru cazul particular și rămâne adevărată după apelul recursiv.',
      'O condiție care forțează algoritmul să intre într-o buclă infinită.',
      'Dimensiunea maximă a stivei în timpul execuției.'
    ],
    correct: 1,
    explanation: 'Un invariant este adevărat pe cazul de bază, se păstrează la revenirea din apelul recursiv și implică postcondiția pentru valorile de apel inițiale.'
  },
  {
    id: 706,
    course: 'Curs 7',
    question: 'În calculul puterii xⁿ, de ce este algoritmul bazat pe reducerea prin împărțire la 2 mai eficient decât cel prin forță brută?',
    options: [
      'Forța brută are complexitatea Θ(log n), în timp ce reducerea are Θ(n).',
      'Reducerea prin împărțire la 2 ajunge la o complexitate de Θ(log n), calculând x^(n/2) o singură dată.',
      'Forța brută folosește mai multă memorie pe stivă.',
      'Reducerea prin împărțire la 2 elimină necesitatea operațiilor de înmulțire.'
    ],
    correct: 1,
    explanation: 'Calculând p = x^(n/2) o singură dată și returnând p*p, obținem T(n) = T(n/2) + 1 ⇒ Θ(log n), față de Θ(n) la forța brută.'
  },
  {
    id: 707,
    course: 'Curs 7',
    question: 'Care este ordinul de complexitate pentru algoritmul de generare a celor n! permutări ale unei mulțimi?',
    options: ['Θ(n²)', 'Θ(2ⁿ)', 'Θ(n!)', 'Θ(n log n)'],
    correct: 2,
    explanation: 'Din recurența T(k) = k(T(k-1) + 2) se obține T(k) → 2e·k!, deci T(n) ∈ Θ(n!).'
  },
  {
    id: 708,
    course: 'Curs 7',
    question: 'În problema Turnurilor din Hanoi cu n discuri, care este numărul total de mutări necesar (operația dominantă)?',
    options: ['n²', '2n - 1', '2ⁿ - 1', 'n!'],
    correct: 2,
    explanation: 'Din T(n) = 2T(n-1) + 1 cu T(1) = 1 rezultă T(n) = 1 + 2 + ... + 2^(n-1) = 2ⁿ - 1 ∈ Θ(2ⁿ).'
  },
  {
    id: 709,
    course: 'Curs 7',
    question: 'Calculul celui mai mare divizor comun (cmmdc) prin algoritmul lui Euclid (cmmdc(a,b) = cmmdc(b, a MOD b)) este un exemplu de:',
    options: [
      'Reducere prin scăderea unei constante.',
      'Reducere prin împărțire la o valoare variabilă.',
      'Tehnica forței brute.',
      'Reducere prin scăderea unei valori variabile.'
    ],
    correct: 1,
    explanation: 'Operația a MOD b reduce dimensiunea prin împărțire la o valoare variabilă (b). Varianta cu scăderi (a-b) este reducere prin scăderea unei valori variabile.'
  },
  {
    id: 710,
    course: 'Curs 7',
    question: 'Considerând algoritmul recursiv alg(n) care execută `rez ← alg(n DIV 10) + n MOD 10`, care este ordinul său de complexitate dacă operația dominantă este adunarea?',
    options: ['Θ(n)', 'Θ(log n)', 'Θ(1)', 'Θ(n²)'],
    correct: 1,
    explanation: 'La fiecare apel recursiv n se împarte la 10, deci se fac exact ⌊log₁₀(n)⌋ + 1 adunări ⇒ Θ(log n) (baza logaritmului nu contează asimptotic).'
  },

  // -------------------- CURS 8 — TEHNICA DIVIZĂRII & MERGESORT (4 grile) --------------------
  {
    id: 801,
    course: 'Curs 8',
    question: 'Întrebare de final Curs 8: Algoritmul `alg(x[s..d])` (cu `s>d => 1`, `s==d => x[s]`, altfel `alg(s..m) * alg(m+1..d)`) apelat pe x[1..n] (n>1) cu operația dominantă adunarea:',
    options: [
      'Returnează x[1]*x[n] și are ordinul de complexitate O(1)',
      'Returnează produsul tuturor elementelor din x și are ordinul de complexitate O(log n)',
      'Returnează produsul tuturor elementelor din x și are ordinul de complexitate O(n)',
      'Returnează 1 și are ordinul de complexitate O(1)'
    ],
    correct: 2,
    explanation: 'Algoritmul calculează produsul tuturor elementelor prin Divide & Conquer: k=2, m=2, d=0 ⇒ T(n) = 2T(n/2) + O(1) ∈ Θ(n) ⊂ O(n).'
  },
  {
    id: 802,
    course: 'Curs 8',
    question: 'Conform Teoremei Master din Curs 8 pentru T(n) = k·T(n/m) + Θ(nᵈ), ce complexitate are Sortarea prin interclasare (MergeSort: k=2, m=2, d=1)?',
    options: ['Θ(n)', 'Θ(n lg n)', 'Θ(n²)', 'Θ(lg n)'],
    correct: 1,
    explanation: 'Avem k = 2 și mᵈ = 2¹ = 2 ⇒ k == mᵈ (Cazul 2 din Teorema Master) ⇒ T(n) ∈ Θ(n¹ · lg n) = Θ(n lg n).'
  },
  {
    id: 803,
    course: 'Curs 8',
    question: 'Care este principalul dezavantaj al Sortării prin interclasare (MergeSort) menționat în Curs 8?',
    options: [
      'Nu este o metodă stabilă.',
      'Are complexitate O(n²) în cel mai defavorabil caz.',
      'Utilizează un tablou adițional de dimensiunea tabloului de sortat (spațiu O(n)).',
      'Funcționează doar pentru tablouri de dimensiune putere a lui 2.'
    ],
    correct: 2,
    explanation: 'MergeSort este stabilă (cu <=) și garantat Θ(n lg n), dar necesită un tablou auxiliar t[1..n] pentru etapa de interclasare.'
  },
  {
    id: 804,
    course: 'Curs 8',
    question: 'Căutarea binară (k=1, m=2, d=0) se bazează de fapt pe ce tehnică și ce complexitate are?',
    options: [
      'Tehnica forței brute, O(n)',
      'Tehnica reducerii (doar o subproblemă e rezolvată), O(lg n)',
      'Tehnica divizării cu două subprobleme, Θ(n)',
      'Programare dinamică, Θ(n lg n)'
    ],
    correct: 1,
    explanation: 'Deși împarte tabloul în două, caută doar într-o singură jumătate (k=1, m=2, d=0 ⇒ k = mᵈ ⇒ O(lg n)), fiind un exemplu clasic de tehnica reducerii.'
  }
];
