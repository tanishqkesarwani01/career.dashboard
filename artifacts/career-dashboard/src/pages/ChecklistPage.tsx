import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';

export default function ChecklistPage({ listKey, title }: { listKey: string, title: string }) {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');

  const listData = state[listKey] || [];

  const data = listData.filter((t: any) => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const done = listData.filter((t: any) => t.completed).length;
  const total = listData.length;

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_CHECKLIST', listName: listKey, id, payload: { [field]: value } });
  };

  const columns = [
    { key: 'name', header: 'Item', type: 'text' as const, width: 'w-[400px]' },
    { key: 'completed', header: 'Completed', type: 'checkbox' as const },
    { key: 'notes', header: 'Notes', type: 'text' as const, width: 'w-[400px]' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1000px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-1">
            {done} / {total} complete
          </p>
        </div>
      </div>

      <div className="flex items-center bg-card p-4 rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search items..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 max-w-sm"
          />
        </div>
      </div>

      <SharedTable 
        columns={columns} 
        data={data} 
        onUpdate={onUpdate} 
        // No onDelete for standard checklists
      />
    </div>
  );
}
