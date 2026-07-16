import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';

export default function ProblemsPage() {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');
  const [filterDiff, setFilterDiff] = React.useState('All');
  const [filterSolved, setFilterSolved] = React.useState('All');

  const data = state.problems.filter((p: any) => {
    if (search && !p.problemName?.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterDiff !== 'All' && p.difficulty !== filterDiff) return false;
    if (filterSolved === 'Solved' && !p.solved) return false;
    if (filterSolved === 'Unsolved' && p.solved) return false;
    return true;
  });

  const total = state.problems.length;
  const easy = state.problems.filter((p: any) => p.difficulty === 'Easy').length;
  const medium = state.problems.filter((p: any) => p.difficulty === 'Medium').length;
  const hard = state.problems.filter((p: any) => p.difficulty === 'Hard').length;
  const solved = state.problems.filter((p: any) => p.solved).length;
  const pct = total ? Math.round((solved / total) * 100) : 0;
  
  let totalTime = 0;
  state.problems.forEach((p: any) => totalTime += (Number(p.timeTaken) || 0));
  const avgTime = total ? Math.round(totalTime / total) : 0;

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_PROBLEM', id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_PROBLEM', id });
  };

  const onAdd = () => {
    dispatch({ 
      type: 'ADD_PROBLEM', 
      payload: {
        id: generateId('prob'),
        date: new Date().toISOString().split('T')[0],
        platform: "LeetCode",
        problemName: "New Problem",
        difficulty: "Medium",
        topic: "",
        timeTaken: 0,
        solved: false,
        hintUsed: false,
        optimalLearned: false,
        revisionRequired: false,
        bookmark: false,
        link: ""
      }
    });
  };

  const getDiffClass = (val: string) => {
    if (val === 'Easy') return 'text-green-500';
    if (val === 'Medium') return 'text-amber-500';
    if (val === 'Hard') return 'text-red-500';
    return '';
  };

  const columns = [
    { key: 'date', header: 'Date', type: 'date' as const, width: 'w-[130px]' },
    { key: 'platform', header: 'Platform', type: 'text' as const, width: 'w-[120px]' },
    { key: 'problemName', header: 'Problem', type: 'text' as const, width: 'w-[200px]' },
    { key: 'difficulty', header: 'Difficulty', type: 'select' as const, options: ['Easy','Medium','Hard'], className: getDiffClass, width: 'w-[120px]' },
    { key: 'topic', header: 'Topic', type: 'text' as const, width: 'w-[150px]' },
    { key: 'timeTaken', header: 'Time(min)', type: 'number' as const, width: 'w-[100px]' },
    { key: 'solved', header: 'Solved', type: 'checkbox' as const },
    { key: 'hintUsed', header: 'Hint', type: 'checkbox' as const },
    { key: 'optimalLearned', header: 'Optimal', type: 'checkbox' as const },
    { key: 'revisionRequired', header: 'Revise', type: 'checkbox' as const },
    { key: 'bookmark', header: '★', type: 'checkbox' as const },
    { key: 'link', header: 'Link', type: 'text' as const, width: 'w-[150px]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Coding Problem Tracker</h1>
          <p className="text-muted-foreground mt-1">
            {total} problems logged
          </p>
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add Problem</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <StatCard label="Total" value={total} />
        <StatCard label="Solved %" value={`${pct}%`} valueClass="text-primary font-mono" />
        <StatCard label="Easy" value={easy} valueClass="text-green-500 font-mono" />
        <StatCard label="Medium" value={medium} valueClass="text-amber-500 font-mono" />
        <StatCard label="Hard" value={hard} valueClass="text-red-500 font-mono" />
        <StatCard label="Avg Time" value={`${avgTime}m`} />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-card p-4 rounded-lg border">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search problems..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterDiff}
          onChange={(e) => setFilterDiff(e.target.value)}
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterSolved}
          onChange={(e) => setFilterSolved(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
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

function StatCard({ label, value, valueClass }: { label: string, value: string | number, valueClass?: string }) {
  return (
    <div className="bg-card border rounded-lg p-4 flex flex-col justify-center items-center text-center">
      <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-2xl font-bold ${valueClass || 'font-mono'}`}>{value}</div>
    </div>
  );
}
