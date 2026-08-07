import React, { useState } from 'react';
import { Search, Plus, Trash2, Pencil, Download, Filter } from 'lucide-react';
import { TableComponent } from '../types';

interface TableRendererProps {
  table: TableComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdateTableRows?: (id: string, rows: Array<Record<string, any>>) => void;
}

export const TableRenderer: React.FC<TableRendererProps> = ({
  table,
  onEdit,
  onDelete,
  onUpdateTableRows,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddRowModal, setShowAddRowModal] = useState(false);
  const [newRowData, setNewRowData] = useState<Record<string, string>>({});

  const filteredRows = table.rows.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleDeleteRow = (rowIndex: number) => {
    const updated = table.rows.filter((_, idx) => idx !== rowIndex);
    if (onUpdateTableRows) {
      onUpdateTableRows(table.id, updated);
    }
  };

  const handleAddRowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...table.rows, newRowData];
    if (onUpdateTableRows) {
      onUpdateTableRows(table.id, updated);
    }
    setNewRowData({});
    setShowAddRowModal(false);
  };

  return (
    <div
      id={`component-table-${table.id}`}
      className="relative group rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 p-5 shadow-sm hover:shadow-md transition-all duration-200"
    >
      {/* Component Edit Controls Overlay */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10">
        {onEdit && (
          <button
            onClick={() => onEdit(table.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit Table Schema"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(table.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete Table"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight">
            {table.title}
          </h3>
          {table.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{table.description}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search table..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setShowAddRowModal(true)}
            className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-700/80">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-slate-700">
            <tr>
              {table.columns.map((col, idx) => (
                <th key={idx} className="px-4 py-3 tracking-wider uppercase text-[11px]">
                  {col}
                </th>
              ))}
              <th className="px-4 py-3 w-10 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-700 dark:text-slate-300">
            {filteredRows.length > 0 ? (
              filteredRows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-700/40 transition-colors"
                >
                  {table.columns.map((col, colIndex) => {
                    const cellVal = row[col] !== undefined ? row[col] : row[col.toLowerCase()] || '-';
                    return (
                      <td key={colIndex} className="px-4 py-3 font-medium whitespace-nowrap">
                        {String(cellVal)}
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDeleteRow(rowIndex)}
                      className="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors p-1"
                      title="Delete row"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={table.columns.length + 1}
                  className="px-4 py-8 text-center text-slate-400 dark:text-slate-500 italic text-xs"
                >
                  No matching table rows found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Row Modal */}
      {showAddRowModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">
              Add Row to "{table.title}"
            </h4>
            <form onSubmit={handleAddRowSubmit} className="space-y-3">
              {table.columns.map((col) => (
                <div key={col} className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {col}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={`Enter ${col}...`}
                    value={newRowData[col] || ''}
                    onChange={(e) => setNewRowData({ ...newRowData, [col]: e.target.value })}
                    className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              ))}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddRowModal(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  Save Row
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
