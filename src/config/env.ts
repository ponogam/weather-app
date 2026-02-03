export const OPENWEATHER_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY ?? "";

export const OPENAI_KEY = process.env.REACT_APP_OPENAI_API_KEY ?? "";

export const HAS_OPENWEATHER_KEY = OPENWEATHER_KEY.length > 0;
export const HAS_OPENAI_KEY = OPENAI_KEY.length > 0;

export const IS_DEMO_MODE = !HAS_OPENWEATHER_KEY;
