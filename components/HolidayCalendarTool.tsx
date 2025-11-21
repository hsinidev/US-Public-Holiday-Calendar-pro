import React, { useState, useEffect, useMemo } from 'react';
import { getUSFederalHolidays, Holiday } from '../services/holidayService';

const HolidayCalendarTool: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number>(currentYear);
  const [holidays, setHolidays] = useState<Holiday[]>([]);

  useEffect(() => {
    setHolidays(getUSFederalHolidays(year));
  }, [year]);
  
  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newYear = parseInt(e.target.value, 10);
    if (!isNaN(newYear) && newYear > 1800 && newYear < 3000) {
        setYear(newYear);
    } else if (e.target.value === '') {
        // allow typing
    }
  };

  const formattedHolidays = useMemo(() => {
    return holidays.map(holiday => ({
      ...holiday,
      dateString: holiday.date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }),
      dayOfWeek: holiday.date.toLocaleDateString('en-US', { weekday: 'long' }),
      isPast: holiday.date < new Date()
    }));
  }, [holidays]);

  return (
    <section id="calendar-tool" className="bg-[#130a21]/70 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 md:p-14 shadow-2xl shadow-purple-900/30 transition-all duration-500 animate-float-medium">
      <div className="text-center mb-14">
        <span className="inline-block py-1.5 px-5 rounded-full bg-pink-500/10 text-pink-300 text-xs font-bold uppercase tracking-wider mb-6 border border-pink-500/20 shadow-lg shadow-pink-900/20">Federal & Public Observances</span>
        <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-6 drop-shadow-xl leading-tight">
            US Federal <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">Holiday Calendar</span>
        </h1>
        <p className="text-xl text-purple-200/70 max-w-2xl mx-auto leading-relaxed font-light">
            Accurate, instant calculation of all 11 official US federal holidays.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center mb-20">
        <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-[2rem] opacity-30 group-hover:opacity-70 transition duration-1000 blur-2xl group-hover:blur-3xl"></div>
            <div className="relative flex items-center bg-[#0f0518] rounded-[2rem] border border-white/10 p-2 shadow-2xl">
                <span className="pl-8 text-gray-500 font-medium text-lg tracking-wide uppercase">Year</span>
                <input
                id="year-input"
                type="number"
                value={year}
                onChange={handleYearChange}
                className="bg-transparent text-white font-black text-5xl p-6 w-56 text-center focus:outline-none focus:ring-0 placeholder-gray-700"
                placeholder="YYYY"
                min="1870"
                max="2999"
                aria-label="Year Input"
                />
            </div>
        </div>
        <p className="mt-6 text-sm text-gray-500 font-medium tracking-wide uppercase">Type a year to travel in time</p>
      </div>

      <div className="grid gap-5">
        {formattedHolidays.map((holiday, index) => (
          <div key={index} className={`relative overflow-hidden group flex flex-col md:flex-row items-center justify-between p-6 md:p-8 rounded-[2.5rem] border transition-all duration-500 
              ${holiday.isPast && year === currentYear 
                ? 'bg-gray-900/20 border-gray-800/50 opacity-60 hover:opacity-100 grayscale-[0.5] hover:grayscale-0' 
                : 'bg-[#1a102e]/50 border-white/5 hover:bg-[#1a102e]/80 hover:border-pink-500/20 hover:shadow-2xl hover:shadow-purple-900/20 hover:-translate-y-1'}`}>
            
            {/* Decorative hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 to-purple-600/0 group-hover:from-pink-600/5 group-hover:to-purple-600/5 transition-all duration-500"></div>

            <div className="relative flex items-center gap-8 w-full md:w-auto">
                <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center text-2xl font-black shrink-0 transition-transform group-hover:scale-110 duration-500 ${holiday.isPast && year === currentYear ? 'bg-gray-800 text-gray-600' : 'bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-900/30'}`}>
                    {index + 1}
                </div>
                <div className="text-left">
                    <p className={`font-bold text-xl md:text-2xl leading-tight mb-1 ${holiday.isPast && year === currentYear ? 'text-gray-500' : 'text-gray-100 group-hover:text-pink-200'}`}>{holiday.name}</p>
                    <p className="text-sm md:hidden text-gray-400 font-medium tracking-wide">{holiday.dateString}</p>
                </div>
            </div>
            
            <div className="relative hidden md:flex flex-col items-end text-right pr-2">
              <p className={`text-3xl font-bold tracking-tight ${holiday.isPast && year === currentYear ? 'text-gray-500' : 'text-white'}`}>{holiday.dateString}</p>
              <p className={`text-sm font-bold uppercase tracking-widest mt-1 ${holiday.isPast && year === currentYear ? 'text-gray-600' : 'text-pink-400'}`}>{holiday.dayOfWeek}</p>
            </div>
            
            {/* Mobile View Details */}
            <div className="relative md:hidden w-full flex justify-between items-center mt-6 pt-6 border-t border-white/5">
                 <span className={`text-sm font-bold uppercase tracking-wider ${holiday.isPast && year === currentYear ? 'text-gray-600' : 'text-pink-400'}`}>{holiday.dayOfWeek}</span>
                 <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Observed Date</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HolidayCalendarTool;