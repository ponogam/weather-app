import React from "react";
import "./WeatherDisplay.scss";

type WeatherDisplayProps = {
    city: string;
    temperature: number | null;
    weatherIcon: string | null;
    feelsLike: number | null;
    humidity: number | null;
    minTemp: number | null;
    maxTemp: number | null;
    windSpeed: number | null;
    windDeg: number | null;
    popPercent: number | null;
};

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
       city,
       temperature,
       weatherIcon,
       feelsLike,
       humidity,
       minTemp,
       maxTemp,
       windSpeed,
       windDeg,
       popPercent,
   }) => {

    const showValue = (v: number | null, suffix = "") =>
        v === null ? "—" : `${Math.round(v)}${suffix}`;

    return (
        <div className="weather-card">
            <h2>Weather in {city}</h2>

            {weatherIcon && (
                <img
                    className="today-icon"
                    src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
                    alt="Weather icon"
                />
            )}

            {temperature !== null ? (
                <p className="temp">{Math.round(temperature)}°C</p>
            ) : (
                <p>Loading weather data...</p>
            )}

            <div className="today-grid">
                <div className="kv">
                    <span className="k">Feels like</span>
                    <span className="v">{showValue(feelsLike, "°C")}</span>
                </div>

                <div className="kv">
                    <span className="k">Humidity</span>
                    <span className="v">{humidity === null ? "—" : `${humidity}%`}</span>
                </div>

                <div className="kv">
                    <span className="k">Min / Max</span>
                    <span className="v">
                        {minTemp === null || maxTemp === null
                            ? "—"
                            : `${Math.round(minTemp)}° / ${Math.round(maxTemp)}°`}
                    </span>
                </div>

                <div className="kv">
                    <span className="k">Wind</span>
                    <span className="v wind">
                        <span className="wind-speed">
                          {windSpeed === null ? "—" : `${windSpeed.toFixed(1)} m/s`}
                        </span>
                        <span
                            className="wind-arrow"
                            style={{ transform: `rotate(${windDeg ?? 0}deg)` }}
                            aria-label="wind direction"
                            title={windDeg === null ? "" : `${windDeg}°`}
                        >
                          ↑
                        </span>
                    </span>
                </div>

                <div className="kv">
                    <span className="k">Rain chance</span>
                    <span className="v">{popPercent === null ? "—" : `${popPercent}%`}</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherDisplay;
