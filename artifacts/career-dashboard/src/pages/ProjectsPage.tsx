import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';

export default function ProjectsPage() {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('All');
  const [filterPriority, setFilterPriority] = React.useState('All');

  const data = state.projects.filter((p: any) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterStatus !== 'All' && p.status !== filterStatus) return false;
    if (filterPriority !== 'All' && p.priority !== filterPriority) return false;
    return true;
  });

  const total = state.projects.length;
  const inProgress = state.projects.filter((p: any) => p.status === 'In Progress').length;
  const completed = state.projects.filter((p: any) => p.status === 'Completed').length;
  const planned = state.projects.filter((p: any) => p.status === 'Planned').length;

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_PROJECT', id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_PROJECT', id });
  };

  const onAdd = () => {
    dispatch({ 
      type: 'ADD_PROJECT', 
      payload: {
        id: generateId('proj'),
        name: "New Project",
        category: "Personal",
        difficulty: "Medium",
        status: "Planned",
        technologies: "",
        learning: "",
        improvements: "",
        priority: "Medium",
        rating: "",
        githubLink: "",
        liveLink: "",
        startDate: "",
        completionDate: "",
        timeInvested: ""
      }
    });
  };

  const getStatusClass = (val: string) => {
    if (val === 'Completed') return 'text-green-500';
    if (val === 'In Progress') return 'text-amber-500';
    return '';
  };

  const columns = [
    { key: 'name', header: 'Name', type: 'text' as const, width: 'w-[150px]' },
    { key: 'category', header: 'Category', type: 'text' as const, width: 'w-[120px]' },
    { key: 'difficulty', header: 'Difficulty', type: 'select' as const, options: ['Easy','Medium','Hard'], width: 'w-[100px]' },
    { key: 'status', header: 'Status', type: 'select' as const, options: ['Planned','In Progress','Completed','Archived'], className: getStatusClass, width: 'w-[120px]' },
    { key: 'priority', header: 'Priority', type: 'select' as const, options: ['High','Medium','Low'], width: 'w-[100px]' },
    { key: 'technologies', header: 'Tech', type: 'text' as const, width: 'w-[150px]' },
    { key: 'learning', header: 'Learning', type: 'text' as const, width: 'w-[150px]' },
    { key: 'improvements', header: 'Improvements', type: 'text' as const, width: 'w-[150px]' },
    { key: 'githubLink', header: 'GitHub', type: 'text' as const, width: 'w-[120px]' },
    { key: 'liveLink', header: 'Live', type: 'text' as const, width: 'w-[120px]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            {total} projects
          </p>
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add Project</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
        <StatCard label="Total" value={total} />
        <StatCard label="In Progress" value={inProgress} valueClass="text-amber-500 font-mono" />
        <StatCard label="Completed" value={completed} valueClass="text-green-500 font-mono" />
        <StatCard label="Planned" value={planned} valueClass="font-mono text-muted-foreground" />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-card p-4 rounded-lg border">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search projects..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <select 
          className="h-10 px-3 rounded-md border bg-background text-sm"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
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
