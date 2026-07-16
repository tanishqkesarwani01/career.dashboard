import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { computeDsaStats, computeModuleStats } from '../lib/computed';

export default function AnalyticsPage() {
  const { state } = useDashboard();
  
  // Basic derived stats
  const dsaStats = computeDsaStats(state.dsa);
  const easy = state.problems.filter((p:any) => p.difficulty === 'Easy').length;
  const med = state.problems.filter((p:any) => p.difficulty === 'Medium').length;
  const hard = state.problems.filter((p:any) => p.difficulty === 'Hard').length;
  const totalProbs = easy + med + hard;

  // We'll create a static mock of the last 7 days of hours for the chart
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const mockDsaHours = [2, 1.5, 3, 0, 4, 2.5, 3];
  const maxDsaHr = Math.max(...mockDsaHours) || 1;
  
  const mockWebHours = [4, 5, 2, 6, 3, 4, 1];
  const maxWebHr = Math.max(...mockWebHours) || 1;

  // Pie chart math for problems
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  const easyPct = totalProbs ? easy / totalProbs : 0;
  const medPct = totalProbs ? med / totalProbs : 0;
  // hard is remainder

  const easyDash = easyPct * circ;
  const medDash = medPct * circ;
  
  // Bar chart pattern: flex row of columns
  function BarChart({ data, maxVal, color }: { data: number[], maxVal: number, color: string }) {
    return (
      <div className="h-48 flex items-end justify-between gap-2 pt-4">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="w-full relative flex-1 flex items-end justify-center">
              <div 
                className="w-full rounded-t-sm transition-all duration-500 ease-out relative"
                style={{ height: `${(val / maxVal) * 100}%`, backgroundColor: color }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-mono transition-opacity">
                  {val}h
                </div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">{weekDays[i]}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">Insights into your learning patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* DSA ANALYTICS */}
        <div className="bg-card border rounded-xl p-6 space-y-6">
          <h2 className="text-xl font-bold border-b pb-4">DSA Performance</h2>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Topics</div>
              <div className="text-2xl font-mono">{dsaStats.done} / {dsaStats.total}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Problems</div>
              <div className="text-2xl font-mono text-primary">{totalProbs}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Completion</div>
              <div className="text-2xl font-mono">{dsaStats.pct}%</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 items-center pt-4">
            {/* Pie Chart */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Hard (Background) */}
                  <circle cx="64" cy="64" r={radius} stroke="hsl(var(--destructive))" strokeWidth="16" fill="transparent" />
                  {/* Medium */}
                  <circle cx="64" cy="64" r={radius} stroke="hsl(var(--primary))" strokeWidth="16" fill="transparent" 
                    strokeDasharray={`${medDash + easyDash} ${circ}`} 
                  />
                  {/* Easy */}
                  <circle cx="64" cy="64" r={radius} stroke="hsl(151, 55%, 57%)" strokeWidth="16" fill="transparent" 
                    strokeDasharray={`${easyDash} ${circ}`} 
                  />
                </svg>
              </div>
              <div className="flex gap-4 mt-4 text-xs">
                <span className="text-green-500 font-semibold">Easy {easy}</span>
                <span className="text-amber-500 font-semibold">Med {med}</span>
                <span className="text-red-500 font-semibold">Hard {hard}</span>
              </div>
            </div>

            {/* Bar Chart */}
            <div>
              <div className="text-sm font-semibold text-center mb-2">Hours / Week</div>
              <BarChart data={mockDsaHours} maxVal={maxDsaHr} color="hsl(var(--primary))" />
            </div>
          </div>
        </div>

        {/* WEB DEV ANALYTICS */}
        <div className="bg-card border rounded-xl p-6 space-y-6">
          <h2 className="text-xl font-bold border-b pb-4">Web Dev Performance</h2>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Projects Done</div>
              <div className="text-2xl font-mono text-green-500">
                {state.projects.filter((p:any) => p.status === 'Completed').length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Active Proj</div>
              <div className="text-2xl font-mono text-amber-500">
                {state.projects.filter((p:any) => p.status === 'In Progress').length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground uppercase mb-1">Total Hrs</div>
              <div className="text-2xl font-mono">
                {state.webDevDailyLog.reduce((acc: number, l: any) => acc + (Number(l.hours) || 0), 0)}
              </div>
            </div>
          </div>

          <div className="pt-4">
             <div className="text-sm font-semibold text-center mb-2">Hours / Week</div>
             <BarChart data={mockWebHours} maxVal={maxWebHr} color="hsl(206, 66%, 62%)" />
          </div>
        </div>

      </div>
    </div>
  );
}
