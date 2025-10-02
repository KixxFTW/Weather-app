import React, { useState, useEffect, useCallback } from 'react';
import { WeatherData, CurrentWeather } from './types';
import { fetchWeatherFromGemini, fetchWeatherNarrative } from './services/geminiService';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastDisplay from './components/ForecastDisplay';
import GeminiWeatherNarrative from './components/GeminiWeatherNarrative';
import { DEFAULT_CITY } from './constants';

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [narrative, setNarrative] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isNarrativeLoading, setIsNarrativeLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCity, setCurrentCity] = useState<string>(DEFAULT_CITY);

  const fetchAndSetNarrative = useCallback(async (currentWeather: CurrentWeather) => {
    setIsNarrativeLoading(true);
    try {
      const narrativeText = await fetchWeatherNarrative(currentWeather);
      setNarrative(narrativeText);
    } catch (narrativeError) {
      console.error("Failed to fetch narrative:", narrativeError);
      setNarrative("Could not fetch a weather narrative at this time.");
    } finally {
      setIsNarrativeLoading(false);
    }
  }, []);

  const fetchWeather = useCallback(async (city: string) => {
    setIsLoading(true);
    setError(null);
    setNarrative(null); // Clear previous narrative
    try {
      const data = await fetchWeatherFromGemini(city);
      setWeatherData(data);
      setCurrentCity(data.current.city); // Update city name from response
      await fetchAndSetNarrative(data.current);
    } catch (err) {
      console.error(err);
      setWeatherData(null); // Clear weather data on error
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred while fetching weather data.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [fetchAndSetNarrative]);


  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Fetch for default city on initial load

  const handleSearch = (city: string) => {
    fetchWeather(city);
  };
  
  // Dynamic background based on weather condition (simplified)
  let backgroundClass = "from-sky-500 to-indigo-700"; // Default
  if (weatherData?.current) {
    const condition = weatherData.current.condition.toLowerCase();
    if (condition.includes("sun") || condition.includes("clear")) {
      backgroundClass = "from-orange-400 to-yellow-500";
    } else if (condition.includes("rain") || condition.includes("thunder")) {
      backgroundClass = "from-slate-600 to-gray-800";
    } else if (condition.includes("cloud") || condition.includes("overcast")) {
      backgroundClass = "from-sky-600 to-slate-500";
    } else if (condition.includes("snow") || condition.includes("blizzard")) {
      backgroundClass = "from-cyan-300 to-blue-500";
    }
  }
  document.body.className = `min-h-screen flex items-center justify-center p-4 bg-gradient-to-br ${backgroundClass} transition-all duration-1000`;


  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          KWeather app
        </h1>
        <p className="text-white/80 mt-2 text-sm sm:text-base">AI-powered weather insights at your fingertips</p>
      </header>

      <main className="flex flex-col items-center w-full">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {isLoading && !weatherData && (
          <div className="mt-12 text-center">
            <svg className="animate-spin h-10 w-10 text-white mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-xl text-white/90">Fetching weather for {currentCity}...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 bg-red-500/30 backdrop-blur-sm text-red-100 p-4 rounded-lg shadow-xl w-full max-w-md text-center">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && weatherData && (
          <>
            <div className="mt-8">
              <CurrentWeatherCard currentWeather={weatherData.current} />
            </div>
            <ForecastDisplay forecast={weatherData.forecast} />
            <GeminiWeatherNarrative narrative={narrative} isLoading={isNarrativeLoading} />
          </>
        )}
         {!isLoading && !weatherData && !error && (
            <div className="mt-12 text-center text-white/80 w-full max-w-md bg-white/5 p-6 rounded-xl shadow-lg">
                <p>Welcome to KWeather app!</p>
                <p>Enter a city name above to get the latest AI-powered weather forecast.</p>
            </div>
        )}
      </main>
      <footer className="mt-12 text-center text-white/60 text-xs">
        <p>Weather data and narratives generated by Google Gemini.</p>
        <p>This is a conceptual application. Weather data may not be real-time or entirely accurate.</p>
      </footer>
    </div>
  );
};

export default App;