
import React, { useState } from 'react';

interface CalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateChange }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const days = daysInMonth(year, month);
  const offset = (firstDayOfMonth(year, month) + 6) % 7; // Adjust for Monday start

  const monthNames = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember"
  ];

  const weekDays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

  const handlePrevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const isToday = (day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSelected = (day: number) => {
    return selectedDate.getDate() === day && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
  };

  const isPast = (day: number) => {
    const d = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const isClosed = (day: number) => {
    const d = new Date(year, month, day);
    const dayOfWeek = d.getDay();
    // 0 = Sunday, 1 = Monday
    return dayOfWeek === 0 || dayOfWeek === 1;
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-serif text-xl font-bold text-blue-950">{monthNames[month]} {year}</h3>
        <div className="flex space-x-2">
          <button onClick={handlePrevMonth} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-blue-950">
            <i className="fas fa-chevron-left"></i>
          </button>
          <button onClick={handleNextMonth} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-blue-950">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="calendar-grid gap-1 mb-2">
        {weekDays.map(d => (
          <div key={d} className="text-center text-xs font-bold text-stone-400 uppercase pb-2">{d}</div>
        ))}
        {Array.from({ length: offset }).map((_, i) => (
          <div key={`offset-${i}`} className="p-3"></div>
        ))}
        {Array.from({ length: days }).map((_, i) => {
          const day = i + 1;
          const past = isPast(day);
          const closed = isClosed(day);
          const disabled = past || closed;
          
          return (
            <button
              key={day}
              disabled={disabled}
              onClick={() => onDateChange(new Date(year, month, day))}
              className={`
                p-3 rounded-lg text-sm font-medium transition-all
                ${disabled ? 'text-stone-200 cursor-not-allowed bg-stone-50/50' : 'hover:bg-blue-950 hover:text-white text-stone-700'}
                ${isSelected(day) && !disabled ? 'bg-blue-950 text-white shadow-md' : ''}
                ${isToday(day) && !isSelected(day) && !disabled ? 'border-2 border-stone-200' : ''}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold text-stone-400 border-t border-stone-50 pt-4">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-stone-100 rounded-full mr-2"></div>
          <span>Geschlossen</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-blue-950 rounded-full mr-2"></div>
          <span>Ausgewählt</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
