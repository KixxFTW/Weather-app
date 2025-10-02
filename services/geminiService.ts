
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { WeatherData, GeminiApiWeatherData, CurrentWeather } from '../types';
import { GEMINI_MODEL_NAME, SIMPLIFIED_CONDITIONS_LIST } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to parse JSON, removing markdown fences if present
const parseJsonSafely = <T,>(jsonString: string): T | null => {
  let cleanJsonString = jsonString.trim();
  const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
  const match = cleanJsonString.match(fenceRegex);
  if (match && match[2]) {
    cleanJsonString = match[2].trim();
  }
  try {
    return JSON.parse(cleanJsonString) as T;
  } catch (error) {
    console.error("Failed to parse JSON response:", error, "Original string:", jsonString);
    return null;
  }
};


export const fetchWeatherFromGemini = async (city: string): Promise<WeatherData> => {
  const simplifiedConditionsString = SIMPLIFIED_CONDITIONS_LIST.join('", "');

  const prompt = `
You are a helpful weather data provider.
For the city "${city}", generate realistic current weather data and a 5-day forecast.
Return the data STRICTLY in the following JSON format. Do not include any other text, explanations, or markdown.
Ensure dates are in "YYYY-MM-DD" format. For the current weather's localTime, provide a plausible time in "YYYY-MM-DD HH:MM" format. Provide a plausible integer for the uvIndex.
For "condition" and "conditionText" strings, use terms primarily from this list if possible: ["${simplifiedConditionsString}"].
If providing a more descriptive conditionText, ensure 'condition' remains one of the simple terms for icon mapping.

JSON format:
{
  "current": {
    "city": "${city}",
    "country": "CountryName", 
    "tempC": 25, 
    "condition": "Sunny", 
    "conditionText": "Bright and sunny skies", 
    "humidity": 60, 
    "windKph": 10, 
    "feelsLikeC": 27,
    "uvIndex": 5,
    "localTime": "YYYY-MM-DD HH:MM"
  },
  "forecast": [
    { "date": "YYYY-MM-DD", "maxTempC": 28, "minTempC": 20, "condition": "Sunny" },
    { "date": "YYYY-MM-DD", "maxTempC": 27, "minTempC": 19, "condition": "Partly Cloudy" },
    { "date": "YYYY-MM-DD", "maxTempC": 26, "minTempC": 18, "condition": "Rain" },
    { "date": "YYYY-MM-DD", "maxTempC": 29, "minTempC": 21, "condition": "Clear" },
    { "date": "YYYY-MM-DD", "maxTempC": 25, "minTempC": 17, "condition": "Cloudy" }
  ]
}
`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5, // For more predictable weather data
      },
    });

    const geminiData = parseJsonSafely<GeminiApiWeatherData>(response.text);

    if (geminiData && geminiData.current && geminiData.forecast && geminiData.forecast.length > 0) {
      // Basic validation and mapping (can be more robust)
      const weatherData: WeatherData = {
        current: {
          ...geminiData.current,
          condition: geminiData.current.condition || "Cloudy", // Fallback
          conditionText: geminiData.current.conditionText || geminiData.current.condition || "Cloudy",
        },
        forecast: geminiData.forecast.map(day => ({
          ...day,
          condition: day.condition || "Cloudy", // Fallback
        })),
      };
      return weatherData;
    }
    
    console.error("Gemini weather data is not in expected format:", geminiData);
    throw new Error('City not found. Please check the spelling.');
    
  } catch (error) {
    console.error("Error fetching weather data from Gemini:", error);
    if (error instanceof Error && error.message.includes('City not found')) {
      throw error; // Re-throw the specific error
    }
    // For other errors (API key, network, etc.)
    throw new Error('Could not connect to the weather service. Please try again later.');
  }
};

export const fetchWeatherNarrative = async (weather: CurrentWeather): Promise<string | null> => {
  const prompt = `
The current weather in ${weather.city}, ${weather.country} is ${weather.tempC}°C and ${weather.conditionText}.
Briefly describe this weather in an engaging, slightly poetic way (1-2 sentences).
Then, suggest one fun or practical activity suitable for this weather in ${weather.city}.
Keep the entire response concise and friendly, ideally under 60 words.
Example: "A crisp, clear morning in London, perfect for a brisk walk through Hyde Park to see the autumn leaves."
Do not use markdown.
`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        temperature: 0.7, // More creative narrative
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching weather narrative from Gemini:", error);
    return null;
  }
};
