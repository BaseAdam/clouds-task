# API

Backend jest udawany: działa w tym samym procesie co Next.js (`src/server/`) i trzyma dane w pamięci. Restart serwera przywraca dane początkowe. **Nie zmieniaj plików w `src/server/`**, traktuj je jak cudzy serwis.

Z API rozmawiasz tylko po stronie serwera, przez klienta z `src/lib/api.ts`:

```ts
import { api, ApiError } from '@/lib/api';

const body = await api.get('/clouds', { rarity: 'epic' }); // unknown
await api.post('/sightings', { cloud_id: 'klebus' /* ... */ });
```

Każda metoda zwraca `unknown`, więc odpowiedź trzeba sparsować schematem Zod. Odpowiedź o statusie 400 lub wyższym kończy się wyjątkiem `ApiError` z polami `status` i `body`.

Odpowiedzi mają opóźnienie około 300 ms, a `GET /sightings` około 1,5 s.

**API nie zna ról** i przyjmie zapis od każdego.

## Modele

### Cloud

```json
{
    "id": "klebus",
    "name": "Kłębuś",
    "rarity": "common",
    "weather": "sunny",
    "accessory": "kaszkiet",
    "fluffiness": 5,
    "description": "Najbardziej puchata chmurka w albumie.",
    "image_url": "/chmurki/klebus.svg"
}
```

| Pole         | Typ              | Uwagi                                                 |
| ------------ | ---------------- | ----------------------------------------------------- |
| `id`         | `string`         | slug                                                  |
| `rarity`     | `string`         | `legendary`, `epic`, `rare`, `common`                 |
| `weather`    | `string`         | `sunny`, `rainy`, `stormy`, `snowy`, `foggy`, `windy` |
| `accessory`  | `string \| null` | `null`, gdy chmurka nie nosi dodatków                 |
| `fluffiness` | `number`         | od 1 do 5                                             |

### Sighting

```json
{
    "id": 2,
    "cloud": {
        "id": "klebus",
        "name": "Kłębuś",
        "rarity": "common",
        "weather": "sunny",
        "image_url": "/chmurki/klebus.svg"
    },
    "spotted_on": "2026-10-25",
    "place": "Plaża nad rzeką",
    "note": null,
    "created_at": "2026-10-25T18:00:00Z"
}
```

`note` jest `null`, gdy obserwacja nie ma notatki.

## Błędy

| Status | Ciało                                                                       |
| ------ | --------------------------------------------------------------------------- |
| 404    | `{ "detail": "Not Found" }`                                                 |
| 422    | `{ "detail": [{ "type": "...", "loc": ["body", "place"], "msg": "..." }] }` |

Przy 422 `loc` wskazuje miejsce błędu (`query` albo `body` i nazwę pola), a `type` jego rodzaj. Treść `msg` jest po angielsku i nie nadaje się do pokazania użytkownikowi.

## Endpointy

### `GET /clouds`

Lista chmurek posortowana od najrzadszej, a w obrębie rzadkości alfabetycznie.

| Parametr | Opis                                                 |
| -------- | ---------------------------------------------------- |
| `rarity` | opcjonalny, jedna wartość; nieznana wartość daje 422 |

Odpowiedź `200`: `Cloud[]`.

### `GET /clouds/{id}`

Odpowiedź `200`: `Cloud` z dodatkowymi polami `sightings_count` (`number`) i `last_spotted_on` (`string | null`, data `YYYY-MM-DD`). Nieznane `id` daje `404`.

### `GET /sightings`

Obserwacje od najnowszej (`spotted_on`, potem `created_at`).

| Parametr  | Opis                                                                                                                 |
| --------- | -------------------------------------------------------------------------------------------------------------------- |
| `weather` | opcjonalny, można powtórzyć: `?weather=sunny&weather=rainy`; filtruje po pogodzie chmurki; nieznana wartość daje 422 |

Odpowiedź `200`: `Sighting[]`.

### `POST /sightings`

```json
{
    "cloud_id": "klebus",
    "spotted_on": "2026-11-25",
    "place": "Boisko",
    "note": "Opcjonalna notatka"
}
```

| Pole         | Zasady                                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `cloud_id`   | wymagane, istniejąca chmurka                                                                                           |
| `spotted_on` | wymagane, `YYYY-MM-DD`, nie później niż dziś                                                                           |
| `place`      | wymagane, najwyżej 80 znaków po przycięciu białych znaków                                                              |
| `note`       | opcjonalne, najwyżej 500 znaków po przycięciu białych znaków; pusty tekst (także same spacje) zapisuje się jako `null` |

Odpowiedź `201`: utworzony `Sighting`.

Odpowiedź `422` może zawierać kilka błędów naraz. Możliwe wartości `type`:

| `type`            | Pole             | Znaczenie                                |
| ----------------- | ---------------- | ---------------------------------------- |
| `missing`         | dowolne wymagane | brak wartości                            |
| `unknown_cloud`   | `cloud_id`       | nie ma takiej chmurki                    |
| `date_parsing`    | `spotted_on`     | zły format daty                          |
| `date_in_future`  | `spotted_on`     | data z przyszłości                       |
| `string_too_long` | `place`, `note`  | za długi tekst                           |
| `already_spotted` | `cloud_id`       | ta chmurka ma już obserwację z tego dnia |

`already_spotted` przychodzi tylko wtedy, gdy pozostałe pola są poprawne.
