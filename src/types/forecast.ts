export type ForecastApiResponse = {
    city: {
        name: string;
        country: string;
        timezone: number;
    };
    list: ForecastItem[];
};

export type ForecastItem = {
    dt: number; // unix seconds
    dt_txt: string; // "2026-01-13 12:00:00"
    main: {
        temp: number;
        temp_min: number;
        temp_max: number;
        humidity: number;
    };
    weather: Array<{
        id: number;
        main: string;
        description: string;
        icon: string;
    }>;
    wind: {
        speed: number;
    };
};

export type DailyForecast = {
    date: string;      // "2026-01-13"
    label: string;     // "Tue 13 Jan"
    minTemp: number;
    maxTemp: number;
    icon: string | null;
    description: string | null;
};
