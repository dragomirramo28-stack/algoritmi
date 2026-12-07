# AlgoLab — Algoritmi Fundamentali (Cursurile 1–8)

Aplicație web interactivă pentru învățarea materiei **Algoritmi Fundamentali** (Pseudocod & Python), construită după structura cursurilor 1–8.

## Funcționalități
- **Lecții structurate (Curs 1–8):** definiții, formule, exemple din curs, pseudocod și implementări Python.
- **Laborator Interactiv (Curs 1–7):**
  - Înmulțirea à la Russe (cu reprezentare binară și compararea ordinii factorilor)
  - Algoritmul lui Euclid (`cmmdc`)
  - Problema Succesorului (`Identifica`, `Minim`, `Inversare`)
  - Căutare secvențială cu Santinelă / Fanion
  - Verificare Elemente Distincte (comparație live între cele 4 variante)
  - Turnurile din Hanoi (animație pas cu pas pentru $n = 2..5$)
  - Generarea Permutărilor (`perm(k)`)
  - Calculul puterii $x^n$ (Forță brută vs. Reducere vs. apel dublu)
  - Cel mai scurt traseu în graf (`A → G`)
- **Vizualizator Sortări & Căutare Binară (Curs 6 & 8):**
  - Sortare prin inserție, selecție, Bubble Sort (3 variante), MergeSort și Căutare Binară (`cautbin2`)
  - Evidențierea **stabilității** (`8` vs `8'`), contor live de comparații $T_C(n)$ și mutări $T_M(n)$
- **Eficiență, Notații $\Theta, O, \Omega$ & Calculator Teorema Master** ($T(n) = k \cdot T(n/m) + \Theta(n^d)$)
- **51 de întrebări grilă oficiale** filtrate pe fiecare curs (Curs 1–8) sau mod simulare examen, cu explicații și salvarea progresului în `localStorage`.

## Rulare locală
Nu necesită instalări sau server: deschide direct `index.html` în browser.

## Publicare pe GitHub Pages
1. În repository-ul de pe GitHub, mergi la **Settings → Pages**.
2. La **Source**, selectează **Deploy from a branch** → `main` → `/ (root)` → **Save**.
3. În ~1 minut aplicația va fi disponibilă online la `https://<username>.github.io/<repo-name>/`.
