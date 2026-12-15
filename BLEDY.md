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
