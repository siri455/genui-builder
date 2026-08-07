import React, { useState } from 'react';
import { X, Bookmark, Trash2, RotateCcw, Clock, Sparkles, Download, Upload } from 'lucide-react';
import { SavedSchema, UISchema } from '../types';

interface SavedUIsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedSchemas: SavedSchema[];
  onRestore: (schema: UISchema) => void;
  onDelete: (id: string) => void;
  onSaveCurrent: (name: string) => void;
  currentSchemaTitle: string;
}

export const SavedUIsDrawer: React.FC<SavedUIsDrawerProps> = ({
  isOpen,
  onClose,
  savedSchemas,
  onRestore,
  onDelete,
  onSaveCurrent,
  currentSchemaTitle,
}) => {
  const [saveName, setSaveName] = useState(currentSchemaTitle || 'Saved Workspace');

  if (!isOpen) return null;

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (saveName.trim()) {
      onSaveCurrent(saveName.trim());
      setSaveName('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 w-full max-w-md h-full flex flex-col shadow-2xl animate-slide-left">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Saved Interfaces ({savedSchemas.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Save Current Form */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
          <form onSubmit={handleSaveSubmit} className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Save Active Workspace
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                placeholder="Name your interface snapshot..."
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={!saveName.trim()}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white shadow-sm transition-colors"
              >
                Save
              </button>
            </div>
          </form>
        </div>

        {/* List of saved interfaces */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {savedSchemas.length > 0 ? (
            savedSchemas.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500/80 transition-all shadow-xs group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1 italic">
                      "{item.prompt}"
                    </p>
                  </div>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete snapshot"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>

                  <button
                    onClick={() => {
                      onRestore(item.schema);
                      onClose();
                    }}
                    className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Load UI</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 px-4 space-y-2">
              <Bookmark className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                No saved interfaces yet
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Save your generated dashboard or form above to restore it anytime.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
