# Plan: Suma minut pod listą treningów

## Overview

Strona `/` dostaje pod listą treningów linię „Razem: N min”, liczoną w kodzie z listy `TRENINGI`. Do tego sprawdzenie na żywo `suma` ze starterem w `narzedzia/`. Plik `src/odpowiedz.js` i commit 5434179 zostają bez zmian.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dopisuje sumę i starter.

## Części

- Strona Workera — `src/index.js`
- Testy — `test/strona.test.js`
- Sprawdzenie na żywo — `narzedzia/na_zywo_suma.js`, `CLAUDE.md` (`## Sprawdzenie na żywo`)

Zmienia układ: nie

## Decyzje planu

- Suma to osobna funkcja `suma(treningi)` obok `strona`, bo C2 sprawdza ją dla innych list i dla pustej.
- Linia sumy to akapit `<p id="suma">Razem: N min</p>` pod `<ul>`, według przykładu „Razem: 87 min” z `change.md`.
- Starter `suma` kopiuje wzór `narzedzia/na_zywo.js` i sprawdza wzorzec `Razem: \d+ min`, a nie sztywne 87, żeby dopisanie treningu nie psuło sprawdzenia.
- Jedna faza, bo zmiana jest mała; to też ostatnia faza, więc pełny zestaw testów stoi w jej kryteriach.

## What We're NOT Doing

- Zmiany `src/odpowiedz.js` ani nagłówka z commitu 5434179.
- Dopisywania treningów ze strony, zapisu, bazy, sum tygodniowych, filtrów po dacie.
- Zmiany sekcji `## Wdrożenie` w `CLAUDE.md` ani plików CI.

## Phase 1: Suma minut i jej sprawdzenie na żywo

**Criteria**: C1, C2, C3, C4, C5

### Changes Required:

#### 1. Suma na stronie i test

**File**: `src/index.js`, `test/strona.test.js`
**Intent**: Funkcja `suma(treningi)` zwraca łączne minuty, `strona` wypisuje ją pod `<ul>`. Test kroku „suma” sprawdza sumę 87 na obecnej liście, 30 dla listy 10 i 20, 0 dla pustej oraz odpowiedź Workera na `/` ze statusem 200 i sumą.

#### 2. Starter sprawdzenia na żywo

**File**: `narzedzia/na_zywo_suma.js`, `CLAUDE.md`
**Intent**: Starter `suma` według wzoru `strona`, który sprawdza linię „Razem: N min” na `/` i pisze `NA_ZYWO_WYNIK`; linia `- suma:` z jego poleceniem w `## Sprawdzenie na żywo`.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`
- [ ] `git diff --quiet 5434179 HEAD -- src/odpowiedz.js`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: Gałąź ma wcześniejszy commit 5434179, który zmienił src/odpowiedz.js; ta faza go nie zmienia
  - **Why**: Commit powstał przed kawałkiem; właściciel kazał zostawić go bez zmian (C4 pilnuje, że plik jest taki sam)
  - **Criteria**: C4
  - **Files**: `src/odpowiedz.js`
- **PC2 (Phase 1)**: Poprawka z przeglądu: flaga `nodejs_compat` w `wrangler.toml`
  - **Why**: `src/odpowiedz.js` (commit 5434179) używa globalnego `Buffer`, którego Worker bez tej flagi nie ma; bez niej `/` odpowiada błędem 500 i suma nie jest widoczna (impl-review F1)
  - **Criteria**: C3
  - **Files**: `wrangler.toml`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Suma minut i jej sprawdzenie na żywo

#### Automated

- [x] 1.1 Suma na stronie i test przechodzą w pełnym zestawie — 767b875
- [x] 1.2 Starter suma i linia w CLAUDE.md istnieją — 767b875
- [x] 1.3 src/odpowiedz.js bez zmian względem 5434179 — 767b875
