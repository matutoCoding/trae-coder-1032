import { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (value: T[keyof T] | undefined, row: T, index: number) => ReactNode;
  width?: string | number;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  emptyText?: string;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  loading = false,
  striped = true,
  hoverable = true,
  emptyText = '暂无数据',
  className,
}: DataTableProps<T>) {
  const getValue = (row: T, key: keyof T | string): T[keyof T] | undefined => {
    return row[key as keyof T];
  };

  return (
    <div className={cn('overflow-x-auto rounded-xl border border-grotto-100 bg-white', className)}>
      <table className={cn('grotto-table', hoverable && '')}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(column.className)}
                style={{ width: column.width }}
              >
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-grotto-500 mx-auto mb-2" />
                <p className="text-stone-500 text-sm">加载中...</p>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-12">
                <p className="text-stone-400 text-sm">{emptyText}</p>
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  striped && rowIndex % 2 === 0 ? 'bg-white' : 'bg-grotto-50/30',
                  hoverable && 'transition-colors duration-150'
                )}
              >
                {columns.map((column) => {
                  const value = getValue(row, column.key);
                  return (
                    <td key={String(column.key)} className={cn(column.className)}>
                      {column.render ? column.render(value, row, rowIndex) : String(value ?? '')}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
