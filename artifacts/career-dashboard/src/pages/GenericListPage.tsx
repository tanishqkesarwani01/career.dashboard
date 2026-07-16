import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { SharedTable } from '../components/SharedTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import { generateId } from '../data/defaults';

export default function GenericListPage({ 
  listKey, title, itemSingular, columns 
}: { 
  listKey: string, 
  title: string, 
  itemSingular: string,
  columns: any[]
}) {
  const { state, dispatch } = useDashboard();
  const [search, setSearch] = React.useState('');

  const listData = state[listKey] || [];

  const data = listData.filter((t: any) => {
    // search across multiple fields naively
    const s = search.toLowerCase();
    if (!s) return true;
    return Object.values(t).some(val => 
      typeof val === 'string' && val.toLowerCase().includes(s)
    );
  });

  const onUpdate = (id: string, field: string, value: any) => {
    dispatch({ type: 'UPDATE_LIST_ITEM', listName: listKey, id, payload: { [field]: value } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_LIST_ITEM', listName: listKey, id });
  };

  const onAdd = () => {
    // Generate empty object based on column keys
    const empty: any = { id: generateId(listKey) };
    columns.forEach(c => {
      if (c.type === 'checkbox') empty[c.key] = false;
      else if (c.type === 'number') empty[c.key] = 0;
      else if (c.type === 'select') empty[c.key] = c.options?.[0] || '';
      else empty[c.key] = '';
    });
    
    // Provide some smart defaults
    if ('date' in empty) empty.date = new Date().toISOString().split('T')[0];
    
    dispatch({ 
      type: 'ADD_LIST_ITEM', 
      listName: listKey,
      payload: empty
    });
  };

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-1">
            {listData.length} {itemSingular}{listData.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button onClick={onAdd}><Plus className="w-4 h-4 mr-2" /> Add {itemSingular}</Button>
      </div>

      <div className="flex items-center bg-card p-4 rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={`Search...`} 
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
        onDelete={onDelete}
      />
    </div>
  );
}
