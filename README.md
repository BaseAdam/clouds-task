# Album chmurek

Aplikacja dla małych obserwatorów nieba. Każda chmurka ma imię, charakter i rzadkość, a najrzadszy jest legendarny Chmurbert. Użytkownik przegląda kolekcję, a jako Obserwator zapisuje, które chmurki udało mu się wypatrzeć.

Ten projekt jest zadaniem rekrutacyjnym na stanowisko Frontend Developera: dopisz do niego moduł „Dziennik obserwacji”.

## Uruchomienie

Potrzebujesz Node.js 24 lub nowszego i pnpm 11. Jeśli nie masz pnpm, zainstaluj go poleceniem `npm install -g pnpm@11` (na Node.js 24 wystarczy też `corepack enable`).

```bash
pnpm install
pnpm dev
```

Aplikacja działa pod adresem http://localhost:3000.

| Skrypt              | Co robi                            |
| ------------------- | ---------------------------------- |
| `pnpm lint`         | oxlint                             |
| `pnpm format`       | formatuje kod (oxfmt)              |
| `pnpm format:check` | sprawdza formatowanie              |
| `pnpm typecheck`    | generuje typy tras i uruchamia tsc |
| `pnpm build`        | build produkcyjny                  |

Stos: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zod, react-hook-form, nuqs.

Backend jest udawany i działa w tym samym procesie (`src/server/`). Opis endpointów jest w [API.md](API.md). Dane żyją w pamięci, więc restart serwera przywraca stan początkowy.

Rolę zmieniasz przełącznikiem w nagłówku. **Gość** tylko przegląda, **Obserwator** może zapisywać. Kto nie wybrał roli, jest Gościem.

Zanim zaczniesz, przeczytaj [CONVENTIONS.md](CONVENTIONS.md), czyli zasady przyjęte w tym projekcie.

## Zadanie: moduł „Dziennik obserwacji”

Obserwator zapisuje w dzienniku, kiedy i gdzie wypatrzył chmurkę.

1. Strona `/dziennik` z listą obserwacji (`GET /sightings`): obrazek, nazwa i rzadkość chmurki, data, miejsce i notatka.
2. Filtr pogody z wyborem kilku wartości, zapisany w URL pod kluczem `pogoda` (CONVENTIONS §4).
3. Stany ładowania, pustej listy, braku wyników filtra i błędu. API odpowiada tu około 1,5 s.
4. Formularz „Dodaj obserwację” w dialogu albo na osobnej stronie: chmurka, data, miejsce i opcjonalna notatka. Zasady pól i możliwe błędy są w API.md. Błędy z API, także `already_spotted`, pokaż przy właściwych polach po polsku.
5. Dodawać obserwacje może tylko Obserwator. Gość nie widzi przycisku dodawania.
6. Link „Dziennik” w nagłówku.
7. Widok działa od 360 px szerokości.

Poza zakresem: edycja i usuwanie obserwacji, paginacja, testy automatyczne.

## Błędy w istniejącym kodzie

Kod startowy nie jest wolny od błędów. Jeśli przy pracy trafisz na coś, co działa źle, łamie CONVENTIONS.md albo dobre praktyki, napraw to i opisz w pliku [BLEDY.md](BLEDY.md). Format i przykład wpisu są w tym pliku.

Jeśli poprawka byłaby zbyt duża albo ryzykowna (na przykład wymaga zmian w `src/server/`), nie rób jej. Opisz wtedy błąd i napisz, dlaczego go nie poprawiasz.

## Jak oddać rozwiązanie

- Wrzuć projekt do repozytorium i udostępnij je nam.
- Nie zmieniaj `src/server/`. Jeśli dodajesz zależność, uzasadnij to w opisie commita, który ją dodaje.
- Gdy skończysz, odpisz na mail z zadaniem. Podaj link do repozytorium i w kilku zdaniach opisz, co jest zrobione, jak to sprawdzić, jakie decyzje zapadły i czego brakuje.

W trakcie pracy możesz korzystać z narzędzi AI.

## Na co patrzymy

- poprawność i kompletność wymagań;
- zgodność z CONVENTIONS.md i z istniejącym kodem;
- granica między serwerem a klientem, walidacja i obsługa błędów;
- stany widoku, dostępność i responsywność;
- czytelność kodu, historii commitów i opisu rozwiązania;
- trafność, opis i poprawki problemów znalezionych w istniejącym kodzie.
