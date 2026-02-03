export function getTodayPopPercentFromForecast(
    list: Array<{ dt_txt: string; pop?: number }>
): number | null {
    if (!list?.length) return null;

    const now = new Date();
    const todayKey = now.toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
    const todayItems = list.filter((it) => String(it.dt_txt).startsWith(todayKey));
    if (!todayItems.length) return null;

    const currentHour = now.getHours();

    let best = todayItems[0];
    let bestDiff = Math.abs(Number(best.dt_txt.slice(11, 13)) - currentHour);

    for (const it of todayItems) {
        const h = Number(it.dt_txt.slice(11, 13));
        const diff = Math.abs(h - currentHour);
        if (diff < bestDiff) {
            best = it;
            bestDiff = diff;
        }
    }

    const pop = typeof best.pop === "number" ? best.pop : null;
    return pop === null ? null : Math.round(pop * 100);
}
