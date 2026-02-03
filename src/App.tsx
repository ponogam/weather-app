import React, { useState } from "react";
import "./App.scss";

import WeatherDisplay from "./components/WeatherDisplay/WeatherDisplay";
import ForecastDays from "./components/ForecastDays/ForecastDays";
import AiAdvicePanel from "./components/AiAdvicePanel/AiAdvicePanel";
import EnvWarning from "./components/EnvWarning/EnvWarning";

import { CITIES } from "./constants/cities";
import { City } from "./types/city";
import { useWeather } from "./hooks/useWeather";

function App() {
    const [selectedCity, setSelectedCity] = useState<City | null>(null);

    const { today, forecastDays } = useWeather(selectedCity, "en-US");

    const handleCityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const cityId = Number(event.target.value);
        const city = CITIES.find((c) => c.id === cityId) || null;
        setSelectedCity(city);
    };

    return (
        <div className="App">
            <EnvWarning />
            <h1>🌤 Weather Advisor</h1>

            <label>
                Choose a city:
                <select value={selectedCity?.id ?? ""} onChange={handleCityChange}>
                    <option value="" disabled>
                        -- select city --
                    </option>
                    {CITIES.map((city) => (
                        <option key={city.id} value={city.id}>
                            {city.name}, {city.country}
                        </option>
                    ))}
                </select>
            </label>

            {selectedCity && (
                <>
                    <WeatherDisplay
                        city={selectedCity.name}
                        temperature={today.temperature}
                        weatherIcon={today.icon}
                        feelsLike={today.feelsLike}
                        humidity={today.humidity}
                        minTemp={today.minTemp}
                        maxTemp={today.maxTemp}
                        windSpeed={today.windSpeed}
                        windDeg={today.windDeg}
                        popPercent={today.popPercent}
                    />

                    <AiAdvicePanel
                        cityName={selectedCity.name}
                        today={{
                            temperature: today.temperature,
                            feelsLike: today.feelsLike,
                            humidity: today.humidity,
                            minTemp: today.minTemp,
                            maxTemp: today.maxTemp,
                            windSpeed: today.windSpeed,
                            windDeg: today.windDeg,
                            popPercent: today.popPercent,
                        }}
                        forecastDays={forecastDays}
                    />

                    {forecastDays.length > 0 && <ForecastDays days={forecastDays} />}
                </>
            )}
        </div>
    );
}

export default App;
