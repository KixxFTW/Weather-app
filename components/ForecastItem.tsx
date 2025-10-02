
import React from 'react';
import { ForecastDay } from '../types';
import WeatherIcon from './WeatherIcon';

interface ForecastItemProps {
  day: ForecastDay;
}

const ForecastItem: React.FC<ForecastItemProps> = ({ day }) => {
  const date = new Date(day.date + 'T00:00:00'); // Ensure date is parsed as local
  const dayName = date.toLocaleDateString(undefined, { weekday: 'short' });

  return (
    <div className="flex-none w-28 sm:w-32 bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center text-white shadow-lg mr-3 last:mr-0">
      <p className="font-semibold text-sm">{dayName}</p>
      <WeatherIcon condition={day.condition} className="w-10 h-10 mx-auto my-2" />
      <p className="text-lg">{Math.round(day.maxTempC)}°</p>
      <p className="text-sm text-white/70">{Math.round(day.minTempC)}°</p>
      <p className="text-xs capitalize truncate text-white/80 mt-1" title={day.condition}>{day.condition}</p>
    </div>
  );
};

export default ForecastItem;
