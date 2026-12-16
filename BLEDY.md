# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

issue (blocking): `src/lib/api.ts:23` Wartości tablicowe w parametrach zapytania są zamieniane przez `String(value)`, więc `{ weather: ['sunny', 'rainy'] }` idzie jako `weather=sunny,rainy`, a `[]` jako `weather=`. API oczekuje powtórzonego klucza (`?weather=sunny&weather=rainy`, API.md) i na oba warianty odpowiada 422, więc filtr na kilka wartości nie może działać.

Poprawka: fix(api): send array query params as repeated keys

issue (blocking): `src/lib/session/role.ts:18` Odwiedzający bez ciasteczka `role` jest traktowany jak Obserwator. README mówi, że kto nie wybrał roli, jest Gościem, więc nowi użytkownicy dostają prawo zapisu, którego nie powinni mieć.

Poprawka: fix(session): default to guest when no role is chosen

issue (non-blocking): `src/lib/session/actions.ts:8` `setRole` zapisuje `String(formData.get('role'))` bez walidacji. Server Action to publiczny endpoint, więc do ciasteczka da się zapisać dowolną wartość (albo napis `"null"`). `getRole` akurat ignoruje niepoprawne wartości, ale dane wejściowe trzeba walidować na granicy zaufania, istniejącym `roleSchema`.

Poprawka: fix(session): validate role before saving it

issue (blocking): `src/app/kolekcja/search-params.ts:4` nuqs domyślnie zmienia URL płytko (shallow), więc kliknięcie rzadkości zmienia URL, ale Server Component się nie przerenderowuje i lista zostaje niefiltrowana aż do pełnego przeładowania strony. Parser potrzebuje `shallow: false`.

Poprawka: fix(kolekcja): refetch clouds when rarity filter changes

issue (non-blocking): `src/app/kolekcja/search-params.ts:4` `rzadkosc` jest parsowane przez `parseAsString`, więc do API trafia dowolna wartość, a `?rzadkosc=xyz` kończy się stroną błędu (422). CONVENTIONS §2/§4 wymagają wartości enum z tablicy `as const`; `parseAsStringLiteral(RARITIES)` pomija nieznane wartości i typuje stan jako `Rarity`.

Poprawka: fix(kolekcja): ignore unknown rarity in URL

issue (non-blocking): `src/components/ui/dialog.tsx:28` Przycisk zamykania dialogu zawiera tylko ikonę z `aria-hidden`, więc nie ma dostępnej nazwy i czytnik ekranu ogłasza samo „przycisk” (WCAG 4.1.2 Nazwa, rola, wartość).

Poprawka: fix(ui): give dialog close button an accessible name

nitpick (non-blocking): `src/components/CloudCard.tsx:18` `alt` obrazka powtarza nazwę chmurki, którą podaje już `h2` w tym samym linku, więc link jest ogłaszany jako „Kłębuś Kłębuś Zwykła”. Obrazek jest tu dekoracyjny i powinien mieć `alt=""`, tak jak na stronie szczegółów.

Poprawka: fix(kolekcja): stop announcing cloud name twice in card

issue (non-blocking): `src/components/Header.tsx:12` Wiersz nagłówka się nie zawija. Przy 360 px logo, nawigacja i przełącznik ról potrzebują 404 px, więc strona przewija się w poziomie, a przycisk „Obserwator” jest ucięty, choć README i CONVENTIONS §5 wymagają, żeby widok działał od 360 px.

Poprawka: fix(header): wrap header on narrow screens

nitpick (non-blocking): `src/app/kolekcja/loading.tsx:1` Szkielet kolekcji obejmuje też segment `/kolekcja/[id]`, więc przy otwieraniu chmurki przed stroną szczegółów widać siatkę zaślepek kart i napis „Ładowanie kolekcji”. `loading.tsx` obok `[id]/page.tsx` daje stronie szczegółów pasujący szkielet.

Poprawka: fix(kolekcja): show cloud details skeleton while loading

issue (non-blocking): `src/server/router.ts:146` `POST /sightings` sprawdza datę przez `Date.parse`, które w V8 przyjmuje niemożliwe daty i je przesuwa (`2026-02-30` daje 2 marca), więc API zapisuje datę, która nie istnieje. Bez poprawki: `src/server/` traktujemy jak cudzy serwis. Formularz i Server Action walidują `spotted_on` przez `z.iso.date()`, które odrzuca takie daty, zanim trafią do API.

Poprawka: brak (`src/server/` jest poza zakresem); zabezpieczone w feat(dziennik): add sighting form for observers
