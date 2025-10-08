
'use client';

import { useState } from 'react';

interface DatePickerProps {
  pickupDate: string;
  returnDate: string;
  onPickupChange: (date: string) => void;
  onReturnChange: (date: string) => void;
}

export default function DatePicker({ 
  pickupDate, 
  returnDate, 
  onPickupChange, 
  onReturnChange 
}: DatePickerProps) {
  const [showPickupCalendar, setShowPickupCalendar] = useState(false);
  const [showReturnCalendar, setShowReturnCalendar] = useState(false);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="space-y-4">
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <i className="ri-calendar-line mr-2"></i>
          Rental Period
        </label>
        
        <div className="grid grid-cols-2 gap-3">
          {/* Pickup Date */}
          <div className="relative">
            <button
              onClick={() => setShowPickupCalendar(!showPickupCalendar)}
              className="w-full px-4 py-3 bg-gray-50/80 rounded-xl border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-left"
            >
              <div className="text-xs text-gray-500 mb-1">Pickup</div>
              <div className={pickupDate ? 'text-gray-900' : 'text-gray-400'}>
                {formatDate(pickupDate) || 'Select date'}
              </div>
            </button>
            
            {showPickupCalendar && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 z-20 p-4">
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.slice(0, 21).map((date) => (
                    <button
                      key={date.toISOString()}
                      onClick={() => {
                        onPickupChange(date.toISOString().split('T')[0]);
                        setShowPickupCalendar(false);
                      }}
                      className="p-2 text-sm hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <div className="text-xs text-gray-500">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                      <div className="font-medium">{date.getDate()}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Return Date */}
          <div className="relative">
            <button
              onClick={() => setShowReturnCalendar(!showReturnCalendar)}
              className="w-full px-4 py-3 bg-gray-50/80 rounded-xl border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-left"
            >
              <div className="text-xs text-gray-500 mb-1">Return</div>
              <div className={returnDate ? 'text-gray-900' : 'text-gray-400'}>
                {formatDate(returnDate) || 'Select date'}
              </div>
            </button>
            
            {showReturnCalendar && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 z-20 p-4">
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.slice(0, 21).map((date) => (
                    <button
                      key={date.toISOString()}
                      onClick={() => {
                        onReturnChange(date.toISOString().split('T')[0]);
                        setShowReturnCalendar(false);
                      }}
                      className="p-2 text-sm hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <div className="text-xs text-gray-500">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                      <div className="font-medium">{date.getDate()}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
