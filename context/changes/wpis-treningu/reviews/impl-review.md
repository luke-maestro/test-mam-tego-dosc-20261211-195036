<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Suma minut pod listą treningów

- **Plan**: context/changes/wpis-treningu/plan.md
- **Scope**: Phase 1 of 1
- **Date**: 2026-12-11
- **Verdict**: APPROVED
- **Findings**: 0 critical, 1 warning, 1 observation

## Sprawdzenie

- Automated `node --test` → przyjęte z O1 (context/changes/wpis-treningu/runs/2026-12-11-200000-goal-implement.md), commit 767b875.
- Automated `git diff --quiet 5434179 HEAD -- src/odpowiedz.js` → exit 0.
- C1, C2, C3 → spełnione (`node --test`, przyjęte z O1); C4 → spełnione (exit 0); C5 → spełnione (`CLAUDE.md:33` ma `- suma: node narzedzia/na_zywo_suma.js`; `narzedzia/na_zywo_suma.js:34-37` pisze `NA_ZYWO_WYNIK` z polami `wynik`, `powod`, `ustawienia`, `atrapy`, `uslugi`, `dowod`, `sprzatanie` z `references/starter-na-zywo.md`).
- Punkt 1 (sekrety w CI): nie dotyczy, bo gałąź nie dodaje ani nie zmienia plików w `.github/workflows/` ani w `context/changes/wpis-treningu/chronione/.github/workflows/`. Przechodzi.
- Punkt 2 (migracje bazy): nie dotyczy, bo gałąź nie ma bazy ani migracji. Przechodzi.

## Findings

### F1 — `Buffer` w odpowiedzi strony może nie istnieć w prawdziwym Workerze

- **Severity**: ⚠️ WARNING
- **Location**: src/odpowiedz.js:3 (z commitu 5434179), `wrangler.toml`
- **Detail**: `html()` woła `Buffer.byteLength(...)`, a `wrangler.toml` nie ma `compatibility_flags = ["nodejs_compat"]`. W Workerze Cloudflare bez tej flagi globalny `Buffer` nie istnieje, więc `html()` rzuca `ReferenceError`, a `/` odpowiada błędem 500 (1101). Linia „Razem: N min” przechodzi przez `html()`, więc na wdrożonej stronie Ania jej nie zobaczy. `node --test` i `narzedzia/lokalnie.js` biegną w Node, gdzie `Buffer` jest, więc testy tego nie wykryją; starter `suma` z `PORT` też biegnie w Node, a błąd pokaże dopiero sprawdzenie pod adresem wersji. Nie sprawdzałem tego na wgranej wersji. Plik `src/odpowiedz.js` należy do commitu, którego właściciel kazał nie zmieniać (C4), więc poprawka nie może go dotykać.
- **Example**: `GET /` na wersji bez włączenia → oczekiwane (scenariusz, krok 2; C3): status 200 i „Razem: 87 min”; wynik kodu w Workerze bez `nodejs_compat`: status 500.
- **Fix**: Dopisać `compatibility_flags = ["nodejs_compat"]` do `wrangler.toml`; `src/odpowiedz.js` zostaje bez zmian.
  - Intent: within
- **Decision**: AUTO-FIX (normalne używanie): `html()` woła `Buffer.byteLength`, a `wrangler.toml` nie ma flagi `nodejs_compat`; na wdrożonej stronie `/` odpowiada błędem 500 (scenariusz kroki 1 i 2, C3), a poprawka mieści się w intencji i nie rusza `src/odpowiedz.js` ani `## Wdrożenie`.

### F2 — `suma` przy `minuty` innym niż liczba

- **Severity**: 👁 OBSERVATION
- **Location**: src/index.js:9-11
- **Detail**: Gdy trening ma `minuty` jako `undefined`, tekst albo wartość ujemną, `suma` zwraca `NaN` albo skleja napisy. Lista jest na stałe w kodzie, więc dotyczy to tylko ręcznego, błędnego dopisu. Intencja ani kryteria o tym nie mówią.
- **Fix**: Nie dotyczy tej zmiany; ewentualnie pominąć wpisy bez skończonej liczby minut w `suma`.
- **Decision**: AUTO-SKIP (przypadek szczególny): `minuty` inne niż liczba mogłoby się pojawić tylko po błędnym ręcznym dopisie do stałej listy `TRENINGI`; intencja ani kryteria o tym nie mówią.
