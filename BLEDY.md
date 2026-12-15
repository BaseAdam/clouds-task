# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

issue (blocking): `src/lib/api.ts:23` Array query values are serialized with `String(value)`, so `{ weather: ['sunny', 'rainy'] }` is sent as `weather=sunny,rainy` and `[]` as `weather=`. The API expects a repeated key (`?weather=sunny&weather=rainy`, API.md) and answers 422 to both, so a multi-value filter cannot work.

Poprawka: fix(api): send array query params as repeated keys

issue (blocking): `src/lib/session/role.ts:18` A visitor without the `role` cookie is treated as an Observer. README says that whoever has not chosen a role is a Guest, so first-time visitors get write access they should not have.

Poprawka: fix(session): default to guest when no role is chosen

issue (non-blocking): `src/lib/session/actions.ts:8` `setRole` stores `String(formData.get('role'))` without validation. A Server Action is a public endpoint, so any value (or the string `"null"`) can be written to the cookie. `getRole` happens to ignore invalid values, but input should be validated at the trust boundary with the existing `roleSchema`.

Poprawka: fix(session): validate role before saving it

issue (blocking): `src/app/kolekcja/search-params.ts:4` nuqs updates are shallow by default, so clicking a rarity changes the URL but the Server Component never re-renders and the list stays unfiltered until a full reload. The parser needs `shallow: false`.

Poprawka: fix(kolekcja): refetch clouds when rarity filter changes

issue (non-blocking): `src/app/kolekcja/search-params.ts:4` `rzadkosc` is parsed with `parseAsString`, so any value is passed to the API and `?rzadkosc=xyz` ends on the error page (422). CONVENTIONS §2/§4 call for enum values from the `as const` array; `parseAsStringLiteral(RARITIES)` drops unknown values and types the state as `Rarity`.

Poprawka: fix(kolekcja): ignore unknown rarity in URL

issue (non-blocking): `src/components/ui/dialog.tsx:28` The dialog close button contains only an `aria-hidden` icon, so it has no accessible name and screen readers announce just "button" (WCAG 4.1.2 Name, Role, Value).

Poprawka: fix(ui): give dialog close button an accessible name

nitpick (non-blocking): `src/components/CloudCard.tsx:18` The image `alt` repeats the cloud name that the `h2` in the same link already provides, so the link is announced as "Kłębuś Kłębuś Zwykła". The image is decorative here and should have `alt=""`, as on the details page.

Poprawka: fix(kolekcja): stop announcing cloud name twice in card

issue (non-blocking): `src/components/Header.tsx:12` The header row does not wrap. At 360 px the logo, navigation and role switch need 404 px, so the page scrolls horizontally and the "Obserwator" button is cut off, while README and CONVENTIONS §5 require the view to work from 360 px.

Poprawka: fix(header): wrap header on narrow screens

nitpick (non-blocking): `src/app/kolekcja/loading.tsx:1` The collection skeleton also wraps the `/kolekcja/[id]` segment, so opening a cloud shows a grid of card placeholders and "Ładowanie kolekcji" before the details page. A `loading.tsx` next to `[id]/page.tsx` gives the details page a matching skeleton.

Poprawka: fix(kolekcja): show cloud details skeleton while loading

issue (non-blocking): `src/server/router.ts:146` `POST /sightings` checks the date with `Date.parse`, which in V8 accepts impossible dates and rolls them over (`2026-02-30` parses as 2 March), so the API stores a date that does not exist. Not fixed: `src/server/` is treated as a third-party service. The form and the Server Action validate `spotted_on` with `z.iso.date()`, which rejects such dates before they reach the API.

Poprawka: not fixed (`src/server/` is out of scope); mitigated in feat(dziennik): add sighting form for observers
