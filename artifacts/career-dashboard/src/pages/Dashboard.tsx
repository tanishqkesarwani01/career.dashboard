import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  computeDsaStats, 
  computeProjectStats, 
  computeReadinessScore,
  computeStudyStreak,
  getDueRevisions,
  computeModuleStats
} from '../lib/computed';
import { Link, useLocation } from 'wouter';
import { CheckCircle2, ChevronRight, Download, Upload, Info, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// Quick circular progress component using SVG
function ReadinessRing({ pct }: { pct: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;
  
  let color = "var(--primary)";
  if (pct >= 70) color = "hsl(142, 70%, 45%)";
  else if (pct < 40) color = "hsl(0, 70%, 50%)";

  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90">
        <circle cx="72" cy="72" r="60" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-muted/30" />
        <circle 
          cx="72" cy="72" r="60" 
          stroke={color} strokeWidth="12" fill="transparent" 
          strokeDasharray={circumference} 
          strokeDashoffset={strokeDashoffset} 
          className="transition-all duration-1000 ease-out"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold font-mono">{pct}%</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { state, dispatch } = useDashboard();
  const [, setLocation] = useLocation();

  const dsaStats = computeDsaStats(state.dsa);
  const projStats = computeProjectStats(state.projects);
  const readinessPct = computeReadinessScore(state);
  const streak = computeStudyStreak(state);

  const getStatusText = (pct: number) => {
    if (pct < 40) return "Early Stage";
    if (pct < 70) return "Building Momentum";
    if (pct < 90) return "Interview Ready";
    return "Placement Ready";
  };

  // Find next tasks
  const dueRevs = getDueRevisions(state.dsa);
  const nextDsa = state.dsa.find((t: any) => !t.completed && t.importance === 'High') 
               || state.dsa.find((t: any) => !t.completed);
  
  const activeProj = state.projects.find((p: any) => p.status === 'In Progress');

  const onProfileUpdate = (field: string, val: string) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: { [field]: val } });
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const node = document.createElement('a');
    node.setAttribute("href", dataStr);
    node.setAttribute("download", `career-dashboard-backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(node);
    node.click();
    node.remove();
    dispatch({ type: 'UPDATE_PROFILE', payload: { lastBackupAt: new Date().toISOString() } });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (window.confirm("Are you sure you want to replace all current data with this backup?")) {
          dispatch({ type: 'SET_STATE', payload: json });
        }
      } catch (err) {
        alert("Invalid backup file.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Top Grid: Hero + Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* HERO CARD */}
        <div className="lg:col-span-2 bg-card border rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-8 items-center">
          <div className="flex flex-col items-center justify-center shrink-0">
            <ReadinessRing pct={readinessPct} />
            <div className="mt-4 font-semibold text-lg text-center">Placement Readiness</div>
            <div className="text-sm text-muted-foreground">{getStatusText(readinessPct)}</div>
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Your Cockpit</h2>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold font-mono flex items-center gap-2">
                🔥 {streak} Day Streak
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase">Current Phase</label>
                <Input 
                  value={state.profile?.phase || ''} 
                  onChange={(e) => onProfileUpdate('phase', e.target.value)}
                  className="h-8 bg-transparent border-transparent hover:border-input px-1 focus-visible:ring-0 shadow-none font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase">Current Focus</label>
                <Input 
                  value={state.profile?.focus || ''} 
                  onChange={(e) => onProfileUpdate('focus', e.target.value)}
                  className="h-8 bg-transparent border-transparent hover:border-input px-1 focus-visible:ring-0 shadow-none font-medium"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button size="sm" onClick={() => setLocation('/log/dsa')}>Log DSA</Button>
              <Button size="sm" variant="secondary" onClick={() => setLocation('/log/webdev')}>Log Web Dev</Button>
              <Button size="sm" variant="outline" onClick={() => setLocation('/problems')}>Add Problem</Button>
            </div>
          </div>
        </div>

        {/* TODAY'S FOCUS QUEUE */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <TargetIcon className="w-5 h-5 text-primary" /> Today's Focus
          </h3>
          <div className="space-y-3 flex-1">
            {dueRevs.length > 0 && (
              <FocusButton 
                label={`Revise: ${dueRevs[0].name}`} 
                sub="DSA Spaced Repetition" 
                onClick={() => setLocation('/dsa')}
                priority="high"
              />
            )}
            {nextDsa && (
              <FocusButton 
                label={`Learn: ${nextDsa.name}`} 
                sub="Next DSA Topic" 
                onClick={() => setLocation('/dsa')}
              />
            )}
            {activeProj && (
              <FocusButton 
                label={`Build: ${activeProj.name}`} 
                sub="Active Project" 
                onClick={() => setLocation('/projects')}
              />
            )}
            {!activeProj && !nextDsa && dueRevs.length === 0 && (
              <div className="text-muted-foreground text-sm p-4 text-center border border-dashed rounded-lg">
                Queue is clear. Take a break or find a new project!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TRACK CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TrackCard 
          title="DSA Progress" 
          value={`${dsaStats.pct}%`} 
          desc={`${dsaStats.done} of ${dsaStats.total} topics`}
          path="/dsa"
        />
        <TrackCard 
          title="Projects" 
          value={`${projStats.pct}%`} 
          desc={`${projStats.done} completed`}
          path="/projects"
        />
        <TrackCard 
          title="Problems Solved" 
          value={state.problems.filter((p:any) => p.solved).length} 
          desc="LeetCode & others"
          path="/problems"
        />
        <TrackCard 
          title="Active Internships" 
          value={state.internships.filter((i:any) => !['Rejected','Offered'].includes(i.status)).length} 
          desc="applications pending"
          path="/internships"
        />
      </div>

      {/* MODULE OVERVIEW */}
      <div>
        <h3 className="text-xl font-bold mb-4">Web Development Modules</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {['html', 'css', 'js', 'react', 'node', 'express', 'mongo', 'gitgithub'].map(mod => {
            const mData = state.modules[mod] || [];
            const st = computeModuleStats(mData);
            return (
              <Link key={mod} href={`/module/${mod}`}>
                <div className="bg-card border rounded-lg p-4 hover:border-primary cursor-pointer transition-colors hover-elevate">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold uppercase text-sm tracking-wide">{mod}</span>
                    <span className="font-mono text-sm">{st.pct}%</span>
                  </div>
                  <Progress value={st.pct} className="h-2" />
                  <div className="text-xs text-muted-foreground mt-2">{st.done} / {st.total} complete</div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* REVISION AND SETTINGS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4">Due for Revision</h3>
          {dueRevs.length > 0 ? (
            <div className="space-y-2">
              {dueRevs.slice(0,5).map((r, i) => (
                <div key={i} className="flex justify-between items-center p-3 border rounded-md">
                  <div>
                    <div className="font-medium text-sm">{r.name}</div>
                    <div className="text-xs text-muted-foreground">Day {r.day} revision</div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => setLocation('/dsa')}>Go</Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-muted-foreground text-sm">No revisions due today. You're caught up!</div>
          )}
        </div>

        <div className="bg-card border rounded-xl p-6 flex flex-col justify-center">
          <h3 className="font-bold text-lg mb-4">Data & Backup</h3>
          <p className="text-sm text-muted-foreground mb-4">
            All your data is stored locally in your browser, tied to your account. Export it regularly to avoid losing progress.
            {state.profile?.lastBackupAt && <span className="block mt-2">Last backup: {new Date(state.profile.lastBackupAt).toLocaleDateString()}</span>}
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            <Button onClick={handleExport}><Download className="w-4 h-4 mr-2" /> Export JSON</Button>
            <div className="relative">
              <Button variant="secondary"><Upload className="w-4 h-4 mr-2" /> Import JSON</Button>
              <input 
                type="file" 
                accept=".json" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleImport} 
              />
            </div>
          </div>
          <div className="border-t pt-5 mt-1">
            <div className="flex items-start gap-3 mb-3">
              <Trash2 className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-destructive">Reset All Data</p>
                <p className="text-xs text-muted-foreground mt-0.5">Permanently erases all your progress and resets the dashboard to its default state. This cannot be undone.</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-destructive text-destructive hover:bg-destructive hover:text-white transition-colors"
              onClick={() => {
                if (window.confirm('⚠️ Reset ALL data?\n\nThis will permanently erase all your DSA progress, logs, projects, and settings. This action cannot be undone.\n\nType OK to confirm.')) {
                  dispatch({ type: 'RESET_STATE' });
                }
              }}
            >
              <Trash2 className="w-4 h-4 mr-2" /> Reset All Data
            </Button>
          </div>
        </div>
      </div>

    </div>
  );
}

function TargetIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  );
}

function FocusButton({ label, sub, onClick, priority }: any) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "flex items-center justify-between p-3 rounded-md border cursor-pointer transition-colors group hover-elevate",
        priority === 'high' ? "border-primary/50 bg-primary/5" : "bg-background"
      )}
    >
      <div>
        <div className="font-medium text-sm group-hover:text-primary transition-colors">{label}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
    </div>
  );
}

function TrackCard({ title, value, desc, path }: any) {
  const [, setLocation] = useLocation();
  return (
    <div 
      onClick={() => setLocation(path)}
      className="bg-card border rounded-xl p-5 cursor-pointer hover:border-primary transition-colors hover-elevate"
    >
      <div className="text-muted-foreground font-semibold uppercase tracking-wider text-xs mb-2">{title}</div>
      <div className="text-3xl font-bold font-mono">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
    </div>
  );
}
