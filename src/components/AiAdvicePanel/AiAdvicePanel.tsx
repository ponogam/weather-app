import React, { useMemo, useState } from "react";
import "./AiAdvicePanel.scss";

import { DailyForecast } from "../../types/forecast";
import { generateAiAdvice } from "../../services/openaiAdviceService";
import { buildAiWeatherPrompt } from "../../utils/buildAiWeatherPrompt";
import { HAS_OPENAI_KEY } from "../../config/env";

type Props = {
    cityName: string;
    today: {
        temperature: number | null;
        feelsLike: number | null;
        humidity: number | null;
        minTemp: number | null;
        maxTemp: number | null;
        windSpeed: number | null;
        windDeg: number | null;
        popPercent: number | null;
    };
    forecastDays: DailyForecast[];
};

const AiAdvicePanel: React.FC<Props> = ({ cityName, today, forecastDays }) => {
    const [aiAdvice, setAiAdvice] = useState<string>("");
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState<string | null>(null);

    const canGenerate = useMemo(() => {
        return today.temperature !== null || forecastDays.length > 0;
    }, [today.temperature, forecastDays.length]);

    const handleGenerate = async () => {
        setAiLoading(true);
        setAiError(null);

        try {
            const prompt = buildAiWeatherPrompt(
                {
                    city: cityName,
                    temperature: today.temperature,
                    feelsLike: today.feelsLike,
                    humidity: today.humidity,
                    minTemp: today.minTemp,
                    maxTemp: today.maxTemp,
                    windSpeed: today.windSpeed,
                    windDeg: today.windDeg,
                    popPercent: today.popPercent,
                },
                forecastDays
            );

            const text = await generateAiAdvice({ input: prompt });
            setAiAdvice(text);
        } catch (e) {
            setAiAdvice("");
            setAiError(e instanceof Error ? e.message : "Failed to generate AI advice.");
        } finally {
            setAiLoading(false);
        }
    };

    const handleClear = () => {
        setAiAdvice("");
        setAiError(null);
    };

    return (
        <div className="ai-panel">
            <div className="ai-panel__header">
                <div className="ai-panel__title">AI advice</div>
                <div className="ai-panel__subtitle">Generated on demand</div>
            </div>

            <div className="ai-panel__controls">
                <button
                    className="ai-panel__btn"
                    onClick={handleGenerate}
                    disabled={aiLoading || !HAS_OPENAI_KEY || !canGenerate}
                >
                    {aiLoading ? "Generating..." : "Generate AI advice"}
                </button>

                <button className="ai-panel__btn ai-panel__btn--ghost" onClick={handleClear} disabled={!aiAdvice || !HAS_OPENAI_KEY}>
                    Clear
                </button>

                {!HAS_OPENAI_KEY && (
                    <div className="ai-panel__error">
                        AI advice disabled — missing OpenAI API key
                    </div>
                )}
            </div>

            {aiError && <div className="ai-panel__error">{aiError}</div>}

            {aiAdvice && (
                <div className="ai-panel__output">
                    <pre className="ai-panel__text">{aiAdvice}</pre>
                </div>
            )}
        </div>
    );
};

export default AiAdvicePanel;
