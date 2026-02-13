
import React from 'react';
import { TIME_SLOTS } from '../constants';

interface TimeSlotsProps {
  selectedTime: string;
  onTimeChange: (time: string) => void;
}

const TimeSlots: React.FC<TimeSlotsProps> = ({ selectedTime, onTimeChange }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 h-full">
      <h3 className="font-serif text-xl font-bold mb-6 text-blue-950">Verfügbare Zeiten</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {TIME_SLOTS.map(time => (
          <button
            key={time}
            onClick={() => onTimeChange(time)}
            className={`
              py-3 rounded-xl text-sm font-semibold transition-all border
              ${selectedTime === time 
                ? 'bg-blue-950 text-white border-blue-950 shadow-md transform scale-105' 
                : 'bg-white text-stone-700 border-stone-200 hover:border-blue-950'}
            `}
          >
            {time}
          </button>
        ))}
      </div>
      {selectedTime && (
        <p className="mt-6 text-sm text-stone-500 italic">
          <i className="far fa-clock mr-2"></i>
          Dauer: ca. 60 Minuten
        </p>
      )}
    </div>
  );
};

export default TimeSlots;
