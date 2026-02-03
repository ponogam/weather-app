import { DailyForecast } from "./forecast";

export type TodayDetails = {
    temperature: number | null;
    icon: string | null;

    feelsLike: number | null;
    humidity: number | null;
    minTemp: number | null;
    maxTemp: number | null;

    windSpeed: number | null;
    windDeg: number | null;

    popPercent: number | null;
};

export type WeatherState = {
    today: TodayDetails;
    forecastDays: DailyForecast[];
    isLoading: boolean;
    error: string | null;
};
