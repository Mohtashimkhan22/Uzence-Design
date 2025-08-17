import React, { useState } from "react";
import { cn } from "../../utils/cn";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [selected, setSelected] = useState<Set<T>>(new Set());

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(col.key);
      setSortAsc(true);
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      if (av < bv) return sortAsc ? -1 : 1;
      if (av > bv) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortAsc]);

  const toggleRow = (row: T) => {
    const newSet = new Set(selected);
    if (newSet.has(row)) newSet.delete(row);
    else newSet.add(row);
    setSelected(newSet);
    onRowSelect?.(Array.from(newSet));
  };

  return (
    <div className="w-full overflow-x-auto border rounded-lg">
      {loading ? (
        <div className="p-4 text-center text-gray-500">Loading...</div>
      ) : data.length === 0 ? (
        <div className="p-4 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              {selectable && <th className="p-2 w-10"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="p-2 text-left text-sm font-medium text-gray-700 cursor-pointer select-none"
                  onClick={() => handleSort(col)}
                >
                  {col.title}
                  {col.sortable && (
                    <span className="ml-1 text-xs">
                      {sortKey === col.key ? (sortAsc ? "▲" : "▼") : "↕"}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "border-t hover:bg-gray-50",
                  selected.has(row) && "bg-blue-50"
                )}
              >
                {selectable && (
                  <td className="p-2 text-center">
                    <input
                      type="checkbox"
                      checked={selected.has(row)}
                      onChange={() => toggleRow(row)}
                      aria-label="Select row"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="p-2 text-sm text-gray-700">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
