# Konwencje

Zasady przyjęte w tym projekcie. W uwagach do kodu możesz powoływać się na punkty, np. „CONVENTIONS §4”.

## 1. Struktura

```
src/
├── app/              trasy (segmenty URL po polsku), pliki tylko jednej trasy leżą obok niej
├── components/       komponenty używane w kilku miejscach
│   └── ui/           prymitywy (Button, Input, Select, Textarea, Label, Dialog)
├── lib/
│   ├── api.ts        klient API
│   ├── <domena>/
│   │   ├── schemas.ts   schematy Zod, typy i etykiety
│   │   ├── queries.ts   odczyty z API
│   │   └── actions.ts   Server Actions
│   └── session/      rola użytkownika
└── server/           udawany backend, nie zmieniamy
```

Plik komponentu nosi nazwę komponentu (`RarityFilter.tsx`), pozostałe pliki są w kebab-case (`search-params.ts`). Pliki specjalne Next.js (`page.tsx`, `loading.tsx`) i prymitywy w `ui/` zachowują swoje nazwy.

Nowy kod naśladuje najbliższy istniejący odpowiednik. Wzorcem listy z filtrem jest `src/app/kolekcja/`, wzorcem akcji `src/lib/session/actions.ts`.

## 2. Dane z API

- Odpowiedź API parsujemy schematem Zod. Schemat zamienia `snake_case` z API na `camelCase` w aplikacji (przykład: `src/lib/clouds/schemas.ts`).
- Wartości wyliczeniowe (rzadkość, pogoda) to tablica `as const` i `z.enum`, a etykiety dla użytkownika leżą w `Record<...>` obok.

## 3. Zapis

Zapisujemy przez Server Actions. Formularz to `react-hook-form` z `zodResolver`. Akcja wywoływana z formularza `react-hook-form` zwraca wynik, z którego formularz odczyta stan:

```ts
type ActionResult =
    | { ok: true }
    | {
          ok: false;
          fieldErrors?: Partial<Record<FieldName, string>>;
          message?: string;
      };
```

## 4. Stan w URL

- Filtry, sortowanie i zakładki trzymamy w URL przez `nuqs`.
- Parsery leżą w `search-params.ts` obok strony i są wspólne dla serwera (`createLoader`) i klienta (`useQueryStates`).
- Klucze w URL są po polsku, wartości takie jak w API: `?rzadkosc=epic`.

## 5. Wygląd

- Paleta jest zamknięta: kolory, krój, grubości i rozmiary tekstu to tylko tokeny z `src/app/globals.css`. Domyślnej palety Tailwinda tu nie ma.
- Kolor dobieramy po roli. Nazwy tokenów są jak w Material Design 3: `on-X` to treść na tle `X`, `X-container` to tło o mniejszym nacisku niż `X`.
- Bez nowych tokenów, wartości spoza skali (`text-[13px]`, `bg-[#...]`) i stylów inline.
- Obrys fokusu daje warstwa bazowa w `globals.css`, bez własnych klas fokusu.
- Komponenty z `src/components/ui/` zamiast własnych odpowiedników. Klasy łączymy przez `cn()`.
- Responsywność tylko klasami (`md:`, `lg:`). Widok działa od 360 px.
- Daty pokazujemy przez `formatDate()` z `src/lib/utils.ts`.
- Dostępność na poziomie WCAG 2.2 AA.

## 6. Git

- Gałąź `feat/<krótki-opis>` albo `fix/<krótki-opis>` od `main`.
- Commity w formacie [Conventional Commits](https://www.conventionalcommits.org/).
- Przed pushem przechodzą `pnpm lint`, `pnpm format:check`, `pnpm typecheck` i `pnpm build`.

## 7. Uwagi do kodu

Uwagi do kodu piszemy w formacie [Conventional Comments](https://conventionalcomments.org/).
