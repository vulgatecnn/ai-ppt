import React from 'react';

interface ControlsProps {
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  canPrev: boolean;
  current: number;
  total: number;
}

const Controls: React.FC<ControlsProps> = ({ onNext, onPrev, canNext, canPrev, current, total }) => {
  return (
    <div className="flex items-center justify-between w-full max-w-4xl mx-auto mt-6 px-4">
      <button
        onClick={onPrev}
        disabled={!canPrev}
        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2
          ${!canPrev 
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed' 
            : 'bg-dark-card text-brand-100 hover:bg-brand-900 hover:text-white border border-gray-700 shadow-lg'
          }`}
      >
        <span>←</span>
        <span>上一页</span>
      </button>

      <div className="flex space-x-2">
        {Array.from({ length: total }).map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === current ? 'w-8 bg-brand-500' : 'w-2 bg-gray-700'
            }`}
          />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!canNext}
        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2
          ${!canNext 
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed' 
            : 'bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-900/50'
          }`}
      >
        <span>下一页</span>
        <span>→</span>
      </button>
    </div>
  );
};

export default Controls;