
import React from 'react';
import { ForecastDay } from '../types';
import ForecastItem from './ForecastItem';

interface ForecastDisplayProps {
  forecast: ForecastDay[];
}

const ForecastDisplay: React.FC<ForecastDisplayProps> = ({ forecast }) => {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-xl mt-8">
      <h3 className="text-2xl font-semibold text-white mb-4 ml-1">5-Day Forecast</h3>
      <div className="flex overflow-x-auto pb-4 forecast-scrollbar">
        {forecast.map((day, index) => (
          <ForecastItem key={index} day={day} />
        ))}
      </div>
    </div>
  );
};

export default ForecastDisplay;
