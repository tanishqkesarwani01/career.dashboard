import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId, CORECS_SUBJECTS } from '../data/defaults';
import { computeModuleStats } from '../lib/computed';
import { cn } from '@/lib/utils';

export default function CoreCsPage() {
  const { state, dispatch } = useDashboard();
  const [activeTab, setActiveTab] = React.useState(CORECS_SUBJECTS[0].id);
  const [search, setSearch] = React.useState('');

  const subjectData = state.corecs[activeTab] || [];

  const data = subjectData.filter((t: any) => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const getConfClass = (val: string) => {
    if (val === 'High') return 'text-green-500';
    if (val === 'Medium') return 'text-amber-500';
    if (val === 'Low') return 'text-red-500';
    return '';
  };

  const columns = [
    { key: 'name', header: 'Topic', type: 'text' as const, width: 'w-[250px]' },
    { key: 'completed', header: 'Completed', type: 'checkbox' as const },
    { key: 'practice', header: 'Practice', type: 'checkbox' as const },
    { key: 'revision', header: 'Revision', type: 'checkbox' as const },
    { key: 'confidence', header: 'Confidence', type: 'select' as const, options: ['High','Medium','Low'], className: getConfClass, width: 'w-[130px]' },
    { key: 'notes', header: 'Notes', type: 'text' as const, width: 'w-[300px]' },
  ];

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_CORECS_TOPIC', subject: activeTab, id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_CORECS_TOPIC', subject: activeTab, id });
  };

  const onAdd = () => {
    dispatch({ 
      type: 'ADD_CORECS_TOPIC', 
      subject: activeTab,
      payload: {
        id: generateId(`corecs_${activeTab}`),
        name: "New Topic",
        completed: false,
        practice: false,
        revision: false,
        confidence: "Medium",
        notes: ""
      }
    });
  };

  // Compute average of all subjects
  let totalPct = 0;
  CORECS_SUBJECTS.forEach(sub => {
    totalPct += computeModuleStats(state.corecs[sub.id] || []).pct;
  });
  const avgPct = Math.round(totalPct / CORECS_SUBJECTS.length);

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Core CS Subjects</h1>
          <p className="text-muted-foreground mt-1">
            <span className="font-mono text-primary">{avgPct}%</span> avg across {CORECS_SUBJECTS.length} subjects
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CORECS_SUBJECTS.map(sub => {
          const stats = computeModuleStats(state.corecs[sub.id] || []);
          return (
            <button
              key={sub.id}
              onClick={() => setActiveTab(sub.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium border transition-colors",
                activeTab === sub.id 
                  ? "bg-primary text-primary-foreground border-primary" 
                  : "bg-card hover:bg-muted text-card-foreground border-border"
              )}
            >
              {sub.name} <span className="ml-1 opacity-70 font-mono text-xs">{stats.pct}%</span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-4 border-t">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search topics..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add Topic</Button>
      </div>

      <SharedTable 
        columns={columns} 
        data={data} 
        onUpdate={onUpdate} 
        onDelete={onDelete} 
      />
    </div>
  );
}
