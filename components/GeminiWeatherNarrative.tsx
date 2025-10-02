import React from 'react';

interface GeminiWeatherNarrativeProps {
  narrative: string | null;
  isLoading: boolean;
}

const GeminiWeatherNarrative: React.FC<GeminiWeatherNarrativeProps> = ({ narrative, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg text-white/80 mt-8 w-full max-w-md text-sm">
        <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-sky-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>AI is thinking about the weather...</span>
        </div>
      </div>
    );
  }
  
  if (!narrative) {
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg text-white mt-8 w-full max-w-md">
      <h4 className="font-semibold text-sky-300 mb-2 text-sm">AI's Weather Wisdom:</h4>
      <p className="text-sm leading-relaxed italic">"{narrative}"</p>
    </div>
  );
};

export default GeminiWeatherNarrative;