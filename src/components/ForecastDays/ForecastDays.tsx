import React from "react";
import "./ForecastDays.scss";
import { DailyForecast } from "../../types/forecast";

type Props = {
    days: DailyForecast[];
};

const ForecastDays: React.FC<Props> = ({ days }) => {
    return (
        <div className="forecast">
            {days.map((d) => (
                <div key={d.date} className="forecast__day">
                    <div className="forecast__top">
                        <div className="forecast__label">{d.label}</div>
                        {d.icon && (
                            <img
                                className="forecast__icon"
                                src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`}
                                alt={d.description ?? "weather"}
                            />
                        )}
                    </div>

                    <div className="forecast__temps">
                        <span className="forecast__max">{d.maxTemp}°</span>
                        <span className="forecast__min">{d.minTemp}°</span>
                    </div>

                    {d.description && <div className="forecast__desc">{d.description}</div>}
                </div>
            ))}
        </div>
    );
};

export default ForecastDays;
