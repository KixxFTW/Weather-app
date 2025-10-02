
export interface CurrentWeather {
  city: string;
  country: string;
  tempC: number;
  condition: string; // Simplified condition for icon mapping e.g. "Sunny", "Rain"
  conditionText: string; // Full condition text from API
  humidity: number;
  windKph: number;
  feelsLikeC: number;
  localTime: string; // Format: "YYYY-MM-DD HH:MM"
  uvIndex: number;
}

export interface ForecastDay {
  date: string; // Format: "YYYY-MM-DD"
  maxTempC: number;
  minTempC: number;
  condition: string; // Simplified condition for icon mapping
}

export interface WeatherData {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

// Specific structure Gemini is prompted to return for weather data
export interface GeminiApiCurrentWeather {
  city: string;
  country: string;
  tempC: number;
  condition: string; 
  conditionText: string;
  humidity: number;
  windKph: number;
  feelsLikeC: number;
  localTime: string;
  uvIndex: number;
}

export interface GeminiApiForecastDay {
  date: string;
  maxTempC: number;
  minTempC: number;
  condition: string;
}

export interface GeminiApiWeatherData {
  current: GeminiApiCurrentWeather;
  forecast: GeminiApiForecastDay[];
}

export type WeatherCondition = 
  | "Sunny" 
  | "Clear" 
  | "Partly Cloudy" 
  | "Cloudy" 
  | "Overcast" 
  | "Mist" 
  | "Patchy rain possible" 
  | "Rain" 
  | "Light Rain" 
  | "Heavy Rain" 
  | "Thundery outbreaks possible" 
  | "Snow" 
  | "Sleet" 
  | "Blizzard" 
  | "Fog"
  | "Windy" // Added for more variety
  | "Showers"; // Added for more variety