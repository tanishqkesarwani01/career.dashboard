import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { computeStudyStreak } from '../lib/computed';
import { cn } from '@/lib/utils';

export default function AchievementsPage() {
  const { state } = useDashboard();
  
  const streak = computeStudyStreak(state);
  const totalLectures = state.dailyLog.length + state.webDevDailyLog.length;
  const problems = state.problems.filter((p:any) => p.solved).length;
  const hasCompletedProject = state.projects.some((p:any) => p.status === 'Completed');
  const hasReactProject = state.projects.some((p:any) => p.status === 'Completed' && (p.technologies || '').toLowerCase().includes('react'));
  const hasInternship = state.internships.some((i:any) => i.result === 'Selected' || i.status === 'Offer');
  const commits = state.githubRepos.reduce((acc: number, r: any) => acc + (Number(r.commits) || 0), 0);

  const badges = [
    { id: 'first_lec', icon: '🎬', title: 'First Lecture', desc: 'Log your first lecture', unlocked: totalLectures >= 1 },
    { id: 'ten_lec', icon: '📼', title: '10 Lectures', desc: 'Log 10 lectures', unlocked: totalLectures >= 10 },
    { id: '100_prob', icon: '💯', title: '100 Problems', desc: 'Solve 100 problems', unlocked: problems >= 100 },
    { id: '250_prob', icon: '🏅', title: '250 Problems', desc: 'Solve 250 problems', unlocked: problems >= 250 },
    { id: '500_prob', icon: '🏆', title: '500 Problems', desc: 'Solve 500 problems', unlocked: problems >= 500 },
    { id: 'first_proj', icon: '🛠️', title: 'First Project', desc: 'Complete first project', unlocked: hasCompletedProject },
    { id: 'react_proj', icon: '⚛️', title: 'First React Project', desc: 'Complete a React project', unlocked: hasReactProject },
    { id: 'internship', icon: '💼', title: 'First Internship', desc: 'Get selected for an internship', unlocked: hasInternship },
    { id: 'git_commits', icon: '🐙', title: 'GitHub 100 Commits', desc: 'Reach 100 total commits', unlocked: commits >= 100 },
    { id: 'streak_30', icon: '🔥', title: '30-Day Streak', desc: 'Maintain a 30-day streak', unlocked: streak >= 30 },
    { id: 'streak_100', icon: '🌟', title: '100-Day Streak', desc: 'Maintain a 100-day streak', unlocked: streak >= 100 },
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Achievements</h1>
          <p className="text-muted-foreground mt-1">
            {unlockedCount} / {badges.length} unlocked
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {badges.map(b => (
          <div 
            key={b.id} 
            className={cn(
              "flex flex-col items-center text-center p-6 rounded-xl border bg-card transition-all",
              b.unlocked 
                ? "border-amber-500/50 shadow-[0_0_15px_rgba(232,163,61,0.1)] hover-elevate" 
                : "opacity-45 grayscale"
            )}
          >
            <div className="text-5xl mb-4 filter drop-shadow-md">{b.icon}</div>
            <h3 className="font-bold mb-1">{b.title}</h3>
            <p className="text-xs text-muted-foreground mb-4">{b.desc}</p>
            <div className={cn(
              "text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider font-mono",
              b.unlocked ? "bg-green-500/20 text-green-500" : "bg-muted text-muted-foreground"
            )}>
              {b.unlocked ? 'Unlocked' : 'Locked'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
