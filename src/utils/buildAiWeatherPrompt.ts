import { DailyForecast } from "../types/forecast";

type TodayForAi = {
    city: string;
    temperature: number | null;
    feelsLike: number | null;
    humidity: number | null;
    minTemp: number | null;
    maxTemp: number | null;
    windSpeed: number | null;
    windDeg: number | null;
    popPercent: number | null;
};

export function buildAiWeatherPrompt(today: TodayForAi, nextDays: DailyForecast[]) {
    const line = (k: string, v: unknown) => `${k}: ${v ?? "—"}`;

    const forecastLines = nextDays.slice(0, 5).map((d) => {
        const desc = d.description ? `, ${d.description}` : "";
        return `- ${d.label}: ${d.minTemp}°..${d.maxTemp}°${desc}`;
    });

    return [
        "Generate short actionable advice for the user.",
        "Output format: bullet list, max 3 bullets.",
        "",
        line("City", today.city),
        line("Today temp (C)", today.temperature !== null ? Math.round(today.temperature) : null),
        line("Feels like (C)", today.feelsLike !== null ? Math.round(today.feelsLike) : null),
        line("Humidity (%)", today.humidity),
        line(
            "Min/Max (C)",
            today.minTemp !== null && today.maxTemp !== null
                ? `${Math.round(today.minTemp)} / ${Math.round(today.maxTemp)}`
                : null
        ),
        line("Wind (m/s)", today.windSpeed !== null ? today.windSpeed.toFixed(1) : null),
        line("Wind direction (deg)", today.windDeg),
        line("Rain chance today (%)", today.popPercent),
        "",
        "Next days forecast:",
        ...forecastLines,
    ].join("\n");
}
