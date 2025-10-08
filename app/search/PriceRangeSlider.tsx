
'use client';

import { useState } from 'react';

interface PriceRangeSliderProps {
  range: [number, number];
  onRangeChange: (range: [number, number]) => void;
}

export default function PriceRangeSlider({ range, onRangeChange }: PriceRangeSliderProps) {
  const [isDragging, setIsDragging] = useState<'min' | 'max' | null>(null);

  const handleSliderChange = (type: 'min' | 'max', value: number) => {
    if (type === 'min') {
      onRangeChange([Math.min(value, range[1] - 10), range[1]]);
    } else {
      onRangeChange([range[0], Math.max(value, range[0] + 10)]);
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        <i className="ri-money-dollar-circle-line mr-2"></i>
        Price Range (per day)
      </label>
      
      <div className="px-2">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-gray-600">\${range[0]}</span>
          <span className="text-sm font-medium text-gray-600">\${range[1]}</span>
        </div>
        
        <div className="relative">
          {/* Track */}
          <div className="w-full h-2 bg-gray-200 rounded-full"></div>
          
          {/* Active track */}
          <div 
            className="absolute top-0 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            style={{
              left: `${(range[0] / 500) * 100}%`,
              width: `${((range[1] - range[0]) / 500) * 100}%`
            }}
          ></div>
          
          {/* Min handle */}
          <div 
            className="absolute top-0 w-6 h-6 bg-white border-2 border-blue-500 rounded-full -mt-2 cursor-pointer shadow-lg"
            style={{ left: `${(range[0] / 500) * 100}%`, marginLeft: '-12px' }}
            onMouseDown={() => setIsDragging('min')}
          ></div>
          
          {/* Max handle */}
          <div 
            className="absolute top-0 w-6 h-6 bg-white border-2 border-purple-500 rounded-full -mt-2 cursor-pointer shadow-lg"
            style={{ left: `${(range[1] / 500) * 100}%`, marginLeft: '-12px' }}
            onMouseDown={() => setIsDragging('max')}
          ></div>
          
          {/* Hidden range inputs for functionality */}
          <input
            type="range"
            min="0"
            max="500"
            value={range[0]}
            onChange={(e) => handleSliderChange('min', parseInt(e.target.value))}
            className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="500"
            value={range[1]}
            onChange={(e) => handleSliderChange('max', parseInt(e.target.value))}
            className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>\$0</span>
          <span>\$500+</span>
        </div>
      </div>
    </div>
  );
}
