import React, { useState } from 'react';
import { Pencil, Trash2, CheckCircle2, Circle, Clock, Plus, Tag } from 'lucide-react';
import { ListComponent, ListItem } from '../types';

interface ListRendererProps {
  list: ListComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdateListItems?: (id: string, items: ListItem[]) => void;
}

export const ListRenderer: React.FC<ListRendererProps> = ({
  list,
  onEdit,
  onDelete,
  onUpdateListItems,
}) => {
  const [newItemText, setNewItemText] = useState('');
  const [newItemTag, setNewItemTag] = useState('');

  const handleToggleItem = (itemId: string) => {
    const updated = list.items.map((item) => {
      if (item.id === itemId) {
        const nextStatus = item.status === 'completed' ? 'pending' : 'completed';
        return { ...item, status: nextStatus };
      }
      return item;
    });

    if (onUpdateListItems) {
      onUpdateListItems(list.id, updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    const newItem: ListItem = {
      id: `item-${Date.now()}`,
      text: newItemText.trim(),
      status: 'pending',
      tag: newItemTag.trim() || undefined,
    };

    const updated = [...list.items, newItem];
    if (onUpdateListItems) {
      onUpdateListItems(list.id, updated);
    }

    setNewItemText('');
    setNewItemTag('');
  };

  const handleDeleteItem = (itemId: string) => {
    const updated = list.items.filter((item) => item.id !== itemId);
    if (onUpdateListItems) {
      onUpdateListItems(list.id, updated);
    }
  };

  return (
    <div
      id={`component-list-${list.id}`}
      className="relative group rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 p-5 shadow-sm hover:shadow-md transition-all duration-200"
    >
      {/* Component Edit Controls Overlay */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10">
        {onEdit && (
          <button
            onClick={() => onEdit(list.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit List Schema"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(list.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete List"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight">
          {list.title}
        </h3>
      </div>

      {/* Items List */}
      <div className="space-y-2 mb-4">
        {list.items.length > 0 ? (
          list.items.map((item) => {
            const isCompleted = item.status === 'completed';
            const isInProgress = item.status === 'in_progress';

            return (
              <div
                key={item.id}
                className={`flex items-start justify-between gap-3 p-3 rounded-xl border transition-all ${
                  isCompleted
                    ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200/60 dark:border-slate-800 opacity-80'
                    : 'bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700/80'
                }`}
              >
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <button
                    onClick={() => handleToggleItem(item.id)}
                    className="mt-0.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    title={isCompleted ? 'Mark pending' : 'Mark completed'}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                    ) : isInProgress ? (
                      <Clock className="w-5 h-5 text-amber-500" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium text-slate-800 dark:text-slate-200 ${
                        isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''
                      }`}
                    >
                      {item.text}
                    </p>
                    {item.subtitle && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.tag && (
                    <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {item.tag}
                    </span>
                  )}
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-xs text-slate-400 dark:text-slate-500 italic py-2">
            No items in list. Add an item below.
          </p>
        )}
      </div>

      {/* Add New Item Form */}
      <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
        <input
          type="text"
          placeholder="Add new list item..."
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          className="flex-1 px-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
        <input
          type="text"
          placeholder="Tag (optional)"
          value={newItemTag}
          onChange={(e) => setNewItemTag(e.target.value)}
          className="w-full sm:w-32 px-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          disabled={!newItemText.trim()}
          className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};
