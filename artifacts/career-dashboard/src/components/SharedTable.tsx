import React from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ColumnDef {
  key: string;
  header: string;
  type: 'text' | 'checkbox' | 'select' | 'number' | 'date';
  options?: string[];
  width?: string;
  className?: (val: any) => string;
}

interface SharedTableProps {
  columns: ColumnDef[];
  data: any[];
  onUpdate: (id: string, field: string, value: any) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

export function SharedTable({ columns, data, onUpdate, onDelete, className }: SharedTableProps) {
  return (
    <div className={cn("rounded-md border bg-card text-card-foreground", className)}>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map(col => (
                <TableHead key={col.key} className={col.width}>{col.header}</TableHead>
              ))}
              {onDelete && <TableHead className="w-10"></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id}>
                {columns.map(col => (
                  <TableCell key={col.key} className={col.width}>
                    {renderCell(col, row, onUpdate)}
                  </TableCell>
                ))}
                {onDelete && (
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => onDelete(row.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length + (onDelete ? 1 : 0)} className="h-24 text-center text-muted-foreground">
                  No data found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Stack */}
      <div className="md:hidden space-y-4 p-4">
        {data.map((row) => (
          <div key={row.id} className="border rounded-md p-4 space-y-3 bg-background relative">
            {onDelete && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => onDelete(row.id)} 
                className="absolute top-2 right-2 h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
            {columns.map(col => (
              <div key={col.key} className={cn("flex flex-col gap-1", col.type === 'checkbox' && "flex-row items-center gap-3")}>
                <span className="text-xs font-semibold text-muted-foreground uppercase">{col.header}</span>
                {renderCell(col, row, onUpdate)}
              </div>
            ))}
          </div>
        ))}
        {data.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No data found.
          </div>
        )}
      </div>
    </div>
  );
}

function renderCell(col: ColumnDef, row: any, onUpdate: (id: string, field: string, value: any) => void) {
  const value = row[col.key];

  switch (col.type) {
    case 'text':
    case 'number':
    case 'date':
      return (
        <Input 
          type={col.type === 'number' ? 'number' : col.type === 'date' ? 'date' : 'text'}
          value={value || ''}
          onChange={(e) => onUpdate(row.id, col.key, col.type === 'number' ? Number(e.target.value) : e.target.value)}
          className={cn("h-8 border-transparent hover:border-input focus:border-input bg-transparent", col.className?.(value))}
        />
      );
    case 'checkbox':
      return (
        <Checkbox 
          checked={!!value}
          onCheckedChange={(checked) => onUpdate(row.id, col.key, checked)}
        />
      );
    case 'select':
      return (
        <Select value={value || ''} onValueChange={(val) => onUpdate(row.id, col.key, val)}>
          <SelectTrigger className={cn("h-8 border-transparent hover:border-input bg-transparent", col.className?.(value))}>
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            {col.options?.map(opt => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    default:
      return <span>{value}</span>;
  }
}
