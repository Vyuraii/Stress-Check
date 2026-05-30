import React, { useContext, useMemo, memo } from 'react';
import { AppContext } from '../../../context/AppContext';

const SidebarMoodChart = memo(function SidebarMoodChart() {
  const { history } = useContext(AppContext);
  
  const days = useMemo(() => ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'], []);
  
  // Get last 7 days including today
  const recentDates = useMemo(() => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }
    return dates;
  }, []);

  const moodMap = useMemo(() => ({
    happy: '😊',
    sad: '😢',
    angry: '😠',
    neutral: '😐'
  }), []);

  return (
    <div className="bg-[#F0F5EC] rounded-3xl p-3 border border-[rgba(45,80,22,0.12)] shadow-sm w-full overflow-hidden">
      <h3 className="text-[10px] font-bold text-[#2D5016] uppercase tracking-[0.2em] mb-2.5 px-1">
        Mood 7 Hari
      </h3>
      <div className="grid grid-cols-7 gap-0 w-full">
        {recentDates.map((date) => {
          const session = history.find(s => s.date === date);
          const dateObj = new Date(date);
          const dayIndex = dateObj.getDay() === 0 ? 6 : dateObj.getDay() - 1;
          const dayLabel = days[dayIndex];
          
          return (
            <div key={date} className="flex flex-col items-center justify-center">
              <div className="h-[24px] flex items-center justify-center mb-1">
                {session ? (
                  <span className="text-[18px] leading-none">
                    {moodMap[session.mood] || '😐'}
                  </span>
                ) : (
                  <div 
                    className="w-[20px] h-[20px] rounded-full border-[1.5px] border-mindcare-forestMoss/25 bg-transparent" 
                    title="No data"
                  />
                )}
              </div>
              <span className="text-[9px] font-bold text-mindcare-textSecondary uppercase tracking-tighter text-center leading-none">
                {dayLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default SidebarMoodChart;
