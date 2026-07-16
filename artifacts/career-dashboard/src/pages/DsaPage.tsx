import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';
import { computeDsaStats } from '../lib/computed';

export default function DsaPage() {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');
  const [filterConf, setFilterConf] = React.useState('All');
  const [filterDiff, setFilterDiff] = React.useState('All');

  const data = state.dsa.filter((t: any) => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterConf !== 'All' && t.confidence !== filterConf) return false;
    if (filterDiff !== 'All' && t.difficulty !== filterDiff) return false;
    return true;
  });

  const stats = computeDsaStats(state.dsa);

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_DSA_TOPIC', id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_DSA_TOPIC', id });
  };

  const onAdd = () => {
    dispatch({ 
      type: 'ADD_DSA_TOPIC', 
      payload: {
        id: generateId('dsa'),
        name: "New Topic",
        difficulty: "Medium",
        importance: "Medium",
        completed: false,
        lecture: "",
        dateLearned: "",
        confidence: "Medium",
        practiceQs: 0,
        rev1: false, rev2: false, rev3: false, rev4: false, rev5: false,
        notes: ""
      }
    });
  };

  const getConfClass = (val: string) => {
    if (val === 'High') return 'text-green-500';
    if (val === 'Medium') return 'text-amber-500';
    if (val === 'Low') return 'text-red-500';
    return '';
  };

  const getDiffClass = (val: string) => {
    if (val === 'Easy') return 'text-green-500';
    if (val === 'Medium') return 'text-amber-500';
    if (val === 'Hard') return 'text-red-500';
    return '';
  };

  const columns = [
    { key: 'name', header: 'Topic', type: 'text' as const, width: 'w-[200px]' },
    { key: 'completed', header: 'Done', type: 'checkbox' as const },
    { key: 'lecture', header: 'Lecture #', type: 'text' as const, width: 'w-[100px]' },
    { key: 'dateLearned', header: 'Date Learned', type: 'date' as const, width: 'w-[130px]' },
    { key: 'confidence', header: 'Confidence', type: 'select' as const, options: ['High','Medium','Low'], className: getConfClass, width: 'w-[120px]' },
    { key: 'practiceQs', header: 'Qs', type: 'number' as const, width: 'w-[80px]' },
    { key: 'rev1', header: 'R1', type: 'checkbox' as const },
    { key: 'rev2', header: 'R2', type: 'checkbox' as const },
    { key: 'rev3', header: 'R3', type: 'checkbox' as const },
    { key: 'rev4', header: 'R4', type: 'checkbox' as const },
    { key: 'rev5', header: 'R5', type: 'checkbox' as const },
    { key: 'difficulty', header: 'Diff', type: 'select' as const, options: ['Easy','Medium','Hard'], className: getDiffClass, width: 'w-[100px]' },
    { key: 'importance', header: 'Imp', type: 'select' as const, options: ['High','Medium','Low'], width: 'w-[100px]' },
    { key: 'notes', header: 'Notes', type: 'text' as const, width: 'w-[200px]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">DSA — Data Structures & Algorithms</h1>
          <p className="text-muted-foreground mt-1">
            {stats.done} / {stats.total} complete <span className="font-mono text-primary ml-2">{stats.pct}%</span>
          </p>
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add Topic</Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-card p-4 rounded-lg border">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search topics..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterConf}
          onChange={(e) => setFilterConf(e.target.value)}
        >
          <option value="All">All Confidence</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterDiff}
          onChange={(e) => setFilterDiff(e.target.value)}
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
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
