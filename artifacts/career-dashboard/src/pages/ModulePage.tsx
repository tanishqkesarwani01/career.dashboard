import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';
import { computeModuleStats } from '../lib/computed';

interface ModulePageProps {
  moduleKey: string;
  title: string;
}

export default function ModulePage({ moduleKey, title }: ModulePageProps) {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');
  const [filterConf, setFilterConf] = React.useState('All');
  const [filterProg, setFilterProg] = React.useState('All');

  const moduleData = state.modules[moduleKey] || [];

  const data = moduleData.filter((t: any) => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterConf !== 'All' && t.confidence !== filterConf) return false;
    if (filterProg === 'Completed' && !t.completed) return false;
    if (filterProg === 'Not Completed' && t.completed) return false;
    return true;
  });

  const stats = computeModuleStats(moduleData);

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_MODULE_TOPIC', module: moduleKey, id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_MODULE_TOPIC', module: moduleKey, id });
  };

  const onAdd = () => {
    dispatch({ 
      type: 'ADD_MODULE_TOPIC', 
      module: moduleKey,
      payload: {
        id: generateId(moduleKey),
        name: "New Topic",
        completed: false,
        practice: false,
        miniProject: false,
        revision: false,
        confidence: "Medium",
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

  const columns = [
    { key: 'name', header: 'Topic', type: 'text' as const, width: 'w-[250px]' },
    { key: 'completed', header: 'Completed', type: 'checkbox' as const },
    { key: 'practice', header: 'Practice', type: 'checkbox' as const },
    { key: 'miniProject', header: 'Mini Project', type: 'checkbox' as const },
    { key: 'revision', header: 'Revision', type: 'checkbox' as const },
    { key: 'confidence', header: 'Confidence', type: 'select' as const, options: ['High','Medium','Low'], className: getConfClass, width: 'w-[130px]' },
    { key: 'notes', header: 'Notes', type: 'text' as const, width: 'w-[300px]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1200px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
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
          value={filterProg}
          onChange={(e) => setFilterProg(e.target.value)}
        >
          <option value="All">All Progress</option>
          <option value="Completed">Completed</option>
          <option value="Not Completed">Not Completed</option>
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
