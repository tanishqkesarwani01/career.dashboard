import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function WeeklyReviewPage() {
  const { state } = useDashboard();
  
  // Calculate basic week stats naively
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  let dsaHoursWk = 0;
  let webHoursWk = 0;
  let probsWk = 0;

  state.dailyLog.forEach((l: any) => {
    if (new Date(l.date) >= oneWeekAgo) {
      dsaHoursWk += (Number(l.hours) || 0);
      probsWk += (Number(l.problemsSolved) || 0);
    }
  });

  state.webDevDailyLog.forEach((l: any) => {
    if (new Date(l.date) >= oneWeekAgo) {
      webHoursWk += (Number(l.hours) || 0);
    }
  });

  const totalWk = dsaHoursWk + webHoursWk;
  const focusTrack = dsaHoursWk > webHoursWk ? "DSA" : webHoursWk > dsaHoursWk ? "Web Dev" : "Balanced";

  return (
    <div className="p-6 space-y-6 max-w-[1200px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Weekly Review</h1>
          <p className="text-muted-foreground mt-1">
            {oneWeekAgo.toLocaleDateString()} — {now.toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground border rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-md">
        <h2 className="text-xl opacity-90 mb-2 font-medium">Total Focus Time</h2>
        <div className="text-6xl font-black font-mono mb-4">{totalWk}h</div>
        <div className="px-4 py-1.5 bg-background/20 rounded-full text-sm font-semibold tracking-wide">
          Dominant Track: {focusTrack}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="DSA Hours" value={dsaHoursWk} />
        <StatCard label="Web Dev Hours" value={webHoursWk} />
        <StatCard label="Problems Solved" value={probsWk} />
        <StatCard 
          label="Projects Done" 
          value={state.projects.filter((p:any) => p.status === 'Completed').length} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4 text-green-500">Wins This Week</h3>
          <ul className="space-y-3 list-disc list-inside text-muted-foreground ml-4">
            {probsWk > 0 ? <li>Solved {probsWk} new problems</li> : <li>Take some time for coding problems next week</li>}
            {totalWk > 10 ? <li>Great consistency with {totalWk} hours logged</li> : <li>Focus on increasing daily study hours</li>}
            {state.projects.find((p:any) => p.status === 'Completed') && <li>Made progress on portfolio projects</li>}
          </ul>
        </div>
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4 text-amber-500">Next Week Focus</h3>
          <ul className="space-y-3 list-disc list-inside text-muted-foreground ml-4">
            <li>Review Low confidence DSA topics</li>
            <li>Push active project closer to completion</li>
            <li>Update your resume if you learned new skills</li>
          </ul>
        </div>
      </div>
      
      <div className="flex gap-4 justify-center pt-8 border-t">
        <Link href="/log/dsa"><Button>Log DSA Time</Button></Link>
        <Link href="/log/webdev"><Button variant="secondary">Log Web Dev</Button></Link>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="bg-card border rounded-lg p-6 flex flex-col justify-center items-center text-center">
      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">{label}</div>
      <div className="text-3xl font-bold font-mono">{value}</div>
    </div>
  );
}
