import { useEffect, useState } from "react";
import { City } from "../types/city";
import { WeatherState, TodayDetails } from "../types/weatherView";
import { getCurrentWeatherByCity, getForecast5DaysByCity } from "../services/weatherService";
import { mapForecastToDaily } from "../utils/forecastMapper";
import { getTodayPopPercentFromForecast } from "../utils/pop";
import { IS_DEMO_MODE } from "../config/env";
import { demoToday, demoForecast } from "../demo/demoWeather";

const emptyToday: TodayDetails = {
    temperature: null,
    icon: null,
    feelsLike: null,
    humidity: null,
    minTemp: null,
    maxTemp: null,
    windSpeed: null,
    windDeg: null,
    popPercent: null,
};

export function useWeather(selectedCity: City | null, locale: string = "en-US") {
    const [state, setState] = useState<WeatherState>({
        today: emptyToday,
        forecastDays: [],
        isLoading: false,
        error: null,
    });

    useEffect(() => {
        if (IS_DEMO_MODE) {
            setState({
                today: demoToday,
                forecastDays: demoForecast,
                isLoading: false,
                error: null,
            });
            return;
        }

        if (!selectedCity) {
            setState({
                today: emptyToday,
                forecastDays: [],
                isLoading: false,
                error: null,
            });
            return;
        }

        let cancelled = false;

        setState({
            today: emptyToday,
            forecastDays: [],
            isLoading: true,
            error: null,
        });

        (async () => {
            try {
                const [current, forecast] = await Promise.all([
                    getCurrentWeatherByCity(selectedCity.name),
                    getForecast5DaysByCity(selectedCity.name),
                ]);

                if (cancelled) return;

                const todayKey = new Date().toISOString().slice(0, 10);
                const daily = mapForecastToDaily(forecast.list, 6, locale);
                const nextDays = daily.filter((d) => d.date !== todayKey).slice(0, 5);

                const popPercent = getTodayPopPercentFromForecast(forecast.list as any);

                setState({
                    today: {
                        temperature: current.main.temp,
                        icon: current.weather?.[0]?.icon ?? null,
                        feelsLike: current.main.feels_like,
                        humidity: current.main.humidity,
                        minTemp: current.main.temp_min,
                        maxTemp: current.main.temp_max,
                        windSpeed: current.wind.speed,
                        windDeg: current.wind.deg,
                        popPercent,
                    },
                    forecastDays: nextDays,
                    isLoading: false,
                    error: null,
                });
            } catch {
                if (cancelled) return;
                setState({
                    today: emptyToday,
                    forecastDays: [],
                    isLoading: false,
                    error: "Failed to load weather. Please try again.",
                });
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [selectedCity, locale]);

    return state;
}
