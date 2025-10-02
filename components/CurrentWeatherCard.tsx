
import React from 'react';
import { CurrentWeather } from '../types';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherCardProps {
  currentWeather: CurrentWeather | null;
}

const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ currentWeather }) => {
  if (!currentWeather) {
    return (
      <div className="bg-white/10 p-6 rounded-xl shadow-xl text-center text-white/80">
        Search for a city to see the current weather.
      </div>
    );
  }

  const { city, country, tempC, conditionText, humidity, windKph, feelsLikeC, localTime, uvIndex } = currentWeather;
  
  // Format date for better readability
  let displayTime = localTime;
  try {
    const dateObj = new Date(localTime.replace(' ', 'T')); // Ensure ISO format for Date constructor
    if (!isNaN(dateObj.getTime())) {
       displayTime = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + dateObj.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    }
  } catch(e) {
    // keep original localTime if parsing fails
  }


  return (
    <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl text-white w-full max-w-md">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold">{city}</h2>
          <p className="text-lg text-white/80">{country}</p>
          <p className="text-sm text-white/70 mt-1">{displayTime}</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <WeatherIcon condition={currentWeather.condition} className="w-20 h-20 sm:w-24 sm:h-24" />
        </div>
      </div>

      <div className="text-center mb-6">
        <p className="text-6xl sm:text-7xl font-light">{Math.round(tempC)}°<span className="text-4xl">C</span></p>
        <p className="text-xl text-white/90 capitalize mt-2">{conditionText}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-white/5 p-3 rounded-lg">
          <p className="text-sm text-white/70">Feels Like</p>
          <p className="text-lg font-semibold">{Math.round(feelsLikeC)}°C</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg">
          <p className="text-sm text-white/70">Humidity</p>
          <p className="text-lg font-semibold">{humidity}%</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg">
          <p className="text-sm text-white/70">Wind</p>
          <p className="text-lg font-semibold">{windKph} kph</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg">
          <p className="text-sm text-white/70">UV Index</p>
          <p className="text-lg font-semibold">{uvIndex}</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;