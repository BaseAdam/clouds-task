'use client';

import { useQueryStates } from 'nuqs';
import { Button } from '@/components/ui/button';
import { WEATHERS, weatherLabels } from '@/lib/clouds/schemas';
import { journalSearchParams } from './search-params';

export function WeatherFilter() {
    const [{ pogoda }, setSearchParams] = useQueryStates(journalSearchParams);

    return (
        <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Pogoda</legend>
            <Button
                size="sm"
                variant={pogoda.length === 0 ? 'primary' : 'outline'}
                aria-pressed={pogoda.length === 0}
                onClick={() => setSearchParams({ pogoda: null })}
            >
                Wszystkie
            </Button>
            {WEATHERS.map((weather) => {
                const selected = pogoda.includes(weather);
                return (
                    <Button
                        key={weather}
                        size="sm"
                        variant={selected ? 'primary' : 'outline'}
                        aria-pressed={selected}
                        onClick={() =>
                            setSearchParams({
                                // Keeps the API order, so the URL and the list key do not depend on click order.
                                pogoda: WEATHERS.filter((item) =>
                                    item === weather
                                        ? !selected
                                        : pogoda.includes(item),
                                ),
                            })
                        }
                    >
                        {weatherLabels[weather]}
                    </Button>
                );
            })}
        </fieldset>
    );
}
