import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { computeStudyStreak } from '../lib/computed';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  const { state } = useDashboard();
  const streak = computeStudyStreak(state);
  
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  // Aggregate all activity dates
  const activityDates = new Set<string>();
  state.dailyLog.forEach((l: any) => activityDates.add(l.date));
  state.webDevDailyLog.forEach((l: any) => activityDates.add(l.date));
  state.problems.forEach((p: any) => activityDates.add(p.date));

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (d: number) => {
    return today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
  };

  const hasActivity = (d: number) => {
    // Format YYYY-MM-DD local time
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    return activityDates.has(dateStr);
  };

  return (
    <div className="p-6 space-y-6 max-w-[1200px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Calendar & Streaks</h1>
          <p className="text-muted-foreground mt-1">
            Current Streak: <span className="font-mono text-primary font-bold">{streak} days</span>
          </p>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-6 shadow-sm max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h2 className="text-xl font-bold">
            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-sm font-semibold text-muted-foreground">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) => (
            <div 
              key={i} 
              className={`
                aspect-square rounded-md flex items-center justify-center relative border
                ${d === null ? 'border-transparent bg-transparent' : 'bg-background hover:border-primary transition-colors cursor-default'}
                ${d && isToday(d) ? 'ring-2 ring-primary border-primary font-bold text-primary' : ''}
              `}
            >
              {d && (
                <>
                  <span className="z-10">{d}</span>
                  {hasActivity(d) && (
                    <div className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-green-500" />
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" /> Study Activity
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm border-2 border-primary" /> Today
          </div>
        </div>
      </div>
    </div>
  );
}
