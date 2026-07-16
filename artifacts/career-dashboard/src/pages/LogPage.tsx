import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { generateId } from '../data/defaults';

export default function LogPage({ type }: { type: 'dsa' | 'webdev' }) {
  const { state, dispatch } = useDashboard();
  
  const listKey = type === 'dsa' ? 'dailyLog' : 'webDevDailyLog';
  const data = state[listKey] || [];
  
  // Sort descending by date
  const sortedData = [...data].sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const days = data.length;
  const hours = data.reduce((acc: number, l: any) => acc + (Number(l.hours) || 0), 0);
  const extraStat = type === 'dsa' 
    ? data.reduce((acc: number, l: any) => acc + (Number(l.problemsSolved) || 0), 0)
    : [...new Set(data.map((l: any) => l.project).filter(Boolean))].length;

  const extraStatLabel = type === 'dsa' ? "Problems" : "Projects Touched";

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: type === 'dsa' ? 'UPDATE_DAILY_LOG' : 'UPDATE_WEBDEV_LOG', id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: type === 'dsa' ? 'DELETE_DAILY_LOG' : 'DELETE_WEBDEV_LOG', id });
  };

  const onAdd = () => {
    const empty: any = {
      id: generateId('log'),
      date: new Date().toISOString().split('T')[0],
      lecture: "",
      topic: "",
      hours: 1,
      confidence: "Medium",
      mistakes: "",
      learning: "",
      nextTarget: ""
    };
    if (type === 'dsa') {
      empty.problemsSolved = 0;
      empty.platform = "LeetCode";
    } else {
      empty.project = "";
    }
    
    dispatch({ 
      type: type === 'dsa' ? 'ADD_DAILY_LOG' : 'ADD_WEBDEV_LOG', 
      payload: empty
    });
  };

  const columns = [
    { key: 'date', header: 'Date', type: 'date' as const, width: 'w-[130px]' },
    { key: 'lecture', header: 'Lecture', type: 'text' as const, width: 'w-[100px]' },
    { key: 'topic', header: 'Topic', type: 'text' as const, width: 'w-[150px]' },
    { key: 'hours', header: 'Hours', type: 'number' as const, width: 'w-[80px]' },
  ];

  if (type === 'dsa') {
    columns.push({ key: 'problemsSolved', header: 'Probs', type: 'number' as const, width: 'w-[80px]' });
    columns.push({ key: 'platform', header: 'Platform', type: 'text' as const, width: 'w-[120px]' });
  } else {
    columns.push({ key: 'project', header: 'Project', type: 'select' as const, options: ['', ...state.projects.map((p:any) => p.name)], width: 'w-[150px]' });
  }

  columns.push(
    { key: 'confidence', header: 'Conf', type: 'select' as const, options: ['High','Medium','Low'], width: 'w-[100px]' },
    { key: 'mistakes', header: 'Mistakes', type: 'text' as const, width: 'w-[150px]' },
    { key: 'learning', header: 'Learning', type: 'text' as const, width: 'w-[200px]' },
    { key: 'nextTarget', header: 'Next Target', type: 'text' as const, width: 'w-[150px]' }
  );

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {type === 'dsa' ? 'Daily DSA Log' : 'Daily Web Dev Log'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {days} entries
          </p>
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add Day</Button>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-2xl">
        <div className="bg-card border rounded-lg p-4 flex flex-col justify-center items-center text-center">
          <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Days Logged</div>
          <div className="text-2xl font-bold font-mono">{days}</div>
        </div>
        <div className="bg-card border rounded-lg p-4 flex flex-col justify-center items-center text-center">
          <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Total Hours</div>
          <div className="text-2xl font-bold font-mono text-primary">{hours}</div>
        </div>
        <div className="bg-card border rounded-lg p-4 flex flex-col justify-center items-center text-center">
          <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">{extraStatLabel}</div>
          <div className="text-2xl font-bold font-mono">{extraStat}</div>
        </div>
      </div>

      <SharedTable 
        columns={columns} 
        data={sortedData} 
        onUpdate={onUpdate} 
        onDelete={onDelete} 
      />
    </div>
  );
}
