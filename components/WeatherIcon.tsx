
import React from 'react';
import { WeatherCondition } from '../types';

interface WeatherIconProps {
  condition: string; // Use string to be flexible with API response
  className?: string;
}

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 3.75a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0112 3.75zM17.664 6.336a.75.75 0 01.025 1.06l-1.06 1.06a.75.75 0 01-1.086-1.034l1.06-1.06a.75.75 0 011.06.025zM20.25 12a.75.75 0 01-.75.75H18a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zM17.664 17.664a.75.75 0 01-1.06-.025l-1.06-1.06a.75.75 0 011.034-1.086l1.06 1.06a.75.75 0 01.025 1.06zM12 20.25a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5a.75.75 0 01-.75.75zM6.336 17.664a.75.75 0 01-.025-1.06l1.06-1.06a.75.75 0 111.086 1.034l-1.06 1.06a.75.75 0 01-1.06-.025zM3.75 12a.75.75 0 01.75-.75H6a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75zM6.336 6.336A.75.75 0 017.397 6.31l1.06 1.06a.75.75 0 01-1.035 1.086l-1.06-1.06a.75.75 0 01-.025-1.06zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
  </svg>
);

const CloudIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M4.5 9.75a6 6 0 0111.571-2.012A4.5 4.5 0 0119.5 10.5c0 .54-.092 1.056-.252 1.543A6.001 6.001 0 0113.5 21H6a6 6 0 01-1.5-11.25zM15 9a4.502 4.502 0 00-8.524-2.265 6.002 6.002 0 00-2.348 11.082 4.5 4.5 0 008.372 0 4.502 4.502 0 002.5-8.817z" clipRule="evenodd" />
  </svg>
);

const RainIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.332 2.456a1.5 1.5 0 00-2.664 0l-5.64 9.77a1.5 1.5 0 001.332 2.274h11.28a1.5 1.5 0 001.332-2.274l-5.64-9.77zM12 14.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zm0 3a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0112 17.25zM15.75 15a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5zm-7.5 0a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5z" />
    <path fillRule="evenodd" d="M3.53 15.72a.75.75 0 010-1.06l1.06-1.06a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0zm15.84 0a.75.75 0 01-1.06 0l-1.06-1.06a.75.75 0 111.06-1.06l1.06 1.06a.75.75 0 010 1.06z" clipRule="evenodd" />
  </svg>
);

const SnowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 1.5a.75.75 0 01.75.75V6h-1.5V2.25A.75.75 0 0112 1.5zM12 18h-1.5v3.75a.75.75 0 001.5 0V18zM18 12v-1.5H9.75a.75.75 0 000 1.5H18zM6 12v-1.5h3.75a.75.75 0 010 1.5H6zM7.72 6.22a.75.75 0 011.06-1.06L12 8.44l3.22-3.28a.75.75 0 111.06 1.06L13.06 9.5l3.22 3.22a.75.75 0 11-1.06 1.06L12 10.56l-3.22 3.22a.75.75 0 01-1.06-1.06L10.94 9.5 7.72 6.22z" clipRule="evenodd" />
    <path d="M12 15.75a.75.75 0 01-.75-.75V12h1.5v3a.75.75 0 01-.75.75zM14.25 10.5a.75.75 0 01-.75.75H12V9.75h1.5a.75.75 0 01.75.75zM9.75 10.5a.75.75 0 01.75-.75H12v1.5H10.5a.75.75 0 01-.75-.75z" />
  </svg>
);

const PartlyCloudyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative ${className}`}>
    <SunIcon className="absolute w-3/4 h-3/4 top-0 left-0 text-yellow-400 opacity-90" />
    <CloudIcon className="absolute w-full h-full bottom-0 right-0 text-gray-400" />
  </div>
);

const WindIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h12M6 12l3-3m-3 3l3 3M3.75 6.75h16.5M3.75 17.25h16.5" />
  </svg>
);

const GenericWeatherIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15L5.25 12l3 3L12 9l3 3 3-3 3 3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15V6.75c0-1.015.82-1.835 1.833-1.835h14.834c1.013 0 1.833.82 1.833 1.835V15" />
  </svg>
);


const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = 'w-12 h-12' }) => {
  const lowerCondition = condition.toLowerCase();

  if (lowerCondition.includes("sun") || lowerCondition.includes("clear")) {
    return <SunIcon className={`${className} text-yellow-400`} />;
  }
  if (lowerCondition.includes("partly cloudy") || lowerCondition.includes("partly_cloudy")) {
     return <PartlyCloudyIcon className={`${className}`} />;
  }
  if (lowerCondition.includes("cloud") || lowerCondition.includes("overcast")) {
    return <CloudIcon className={`${className} text-gray-400`} />;
  }
  if (lowerCondition.includes("rain") || lowerCondition.includes("shower")) {
    return <RainIcon className={`${className} text-blue-400`} />;
  }
  if (lowerCondition.includes("snow") || lowerCondition.includes("sleet") || lowerCondition.includes("blizzard")) {
    return <SnowIcon className={`${className} text-white`} />;
  }
  if (lowerCondition.includes("wind")) {
    return <WindIcon className={`${className} text-gray-300`} />;
  }
  if (lowerCondition.includes("mist") || lowerCondition.includes("fog")) {
    return <CloudIcon className={`${className} text-gray-300 opacity-70`} />; // Mist/Fog similar to cloudy but lighter
  }
  if (lowerCondition.includes("thunder")) {
    // A bit more complex, could combine rain and a lightning bolt. For now, use rain.
    return <RainIcon className={`${className} text-purple-400`} />; // Purple for thunder
  }

  return <GenericWeatherIcon className={`${className} text-gray-300`} />; // Default fallback
};

export default WeatherIcon;
