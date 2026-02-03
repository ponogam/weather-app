import { ForecastItem, DailyForecast } from "../types/forecast";

function dateKeyFromDtTxt(dt_txt: string): string {
    // "YYYY-MM-DD 12:00:00" -> "YYYY-MM-DD"
    return dt_txt.slice(0, 10);
}

function hourFromDtTxt(dt_txt: string): number {
    // "... HH:MM:SS"
    return Number(dt_txt.slice(11, 13));
}

export function mapForecastToDaily(
    items: ForecastItem[],
    daysCount: number = 5,
    locale: string = "en-US"
): DailyForecast[] {
    const groups = new Map<string, ForecastItem[]>();

    for (const item of items) {
        const key = dateKeyFromDtTxt(item.dt_txt);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(item);
    }

    const sortedDays = Array.from(groups.keys()).sort().slice(0, daysCount);

    return sortedDays.map((dayKey) => {
        const dayItems = groups.get(dayKey)!;

        let minTemp = Infinity;
        let maxTemp = -Infinity;

        for (const it of dayItems) {
            minTemp = Math.min(minTemp, it.main.temp_min);
            maxTemp = Math.max(maxTemp, it.main.temp_max);
        }

        // pick point closest to 12:00
        const targetHour = 12;
        let best = dayItems[0];
        let bestDiff = Math.abs(hourFromDtTxt(best.dt_txt) - targetHour);

        for (const it of dayItems) {
            const diff = Math.abs(hourFromDtTxt(it.dt_txt) - targetHour);
            if (diff < bestDiff) {
                best = it;
                bestDiff = diff;
            }
        }

        const icon = best.weather?.[0]?.icon ?? null;
        const description = best.weather?.[0]?.description ?? null;

        const dateObj = new Date(`${dayKey}T00:00:00`);
        const label = dateObj.toLocaleDateString(locale, {
            weekday: "short",
            day: "2-digit",
            month: "short",
        });

        return {
            date: dayKey,
            label,
            minTemp: Math.round(minTemp),
            maxTemp: Math.round(maxTemp),
            icon,
            description,
        };
    });
}
