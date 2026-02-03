import axios from "axios";
import { WeatherApiResponse } from "../types/weather";
import { ForecastApiResponse } from "../types/forecast";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;

if (!API_KEY) {
    console.warn(
        "Missing REACT_APP_OPENWEATHER_API_KEY. Create .env and restart dev server."
    );
}

export async function getCurrentWeatherByCity(cityName: string): Promise<WeatherApiResponse> {
    const { data } = await axios.get<WeatherApiResponse>(`${BASE_URL}/weather`, {
        params: {
            q: cityName,
            appid: API_KEY,
            units: "metric",
        },
    });
    return data;
}

export async function getForecast5DaysByCity(cityName: string): Promise<ForecastApiResponse> {
    const { data } = await axios.get<ForecastApiResponse>(`${BASE_URL}/forecast`, {
        params: { q: cityName, appid: API_KEY, units: "metric" },
    });
    return data;
}
