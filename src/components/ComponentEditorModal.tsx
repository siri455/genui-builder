import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { UIComponent } from '../types';

interface ComponentEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  component: UIComponent | null;
  onSave: (updatedComponent: UIComponent) => void;
}

export const ComponentEditorModal: React.FC<ComponentEditorModalProps> = ({
  isOpen,
  onClose,
  component,
  onSave,
}) => {
  const [editedComponent, setEditedComponent] = useState<UIComponent | null>(null);

  useEffect(() => {
    if (component) {
      setEditedComponent(JSON.parse(JSON.stringify(component)));
    }
  }, [component, isOpen]);

  if (!isOpen || !editedComponent) return null;

  const handleTitleChange = (newTitle: string) => {
    setEditedComponent((prev: any) => ({ ...prev, title: newTitle }));
  };

  const handleCardValueChange = (val: string) => {
    if (editedComponent.type === 'card') {
      setEditedComponent((prev: any) => ({ ...prev, value: val }));
    }
  };

  const handleCardSubtitleChange = (sub: string) => {
    if (editedComponent.type === 'card') {
      setEditedComponent((prev: any) => ({ ...prev, subtitle: sub }));
    }
  };

  const handleCardVariantChange = (varStyle: any) => {
    if (editedComponent.type === 'card') {
      setEditedComponent((prev: any) => ({ ...prev, variant: varStyle }));
    }
  };

  const handleBannerMessageChange = (msg: string) => {
    if (editedComponent.type === 'banner') {
      setEditedComponent((prev: any) => ({ ...prev, message: msg }));
    }
  };

  const handleBannerVariantChange = (varStyle: any) => {
    if (editedComponent.type === 'banner') {
      setEditedComponent((prev: any) => ({ ...prev, variant: varStyle }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editedComponent) {
      onSave(editedComponent);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white capitalize">
              Edit {editedComponent.type} Component
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ID: {editedComponent.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Title / Header Label
            </label>
            <input
              type="text"
              required
              value={editedComponent.title || ''}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Specific field edits based on type */}
          {editedComponent.type === 'card' && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Value / Primary Metric
                </label>
                <input
                  type="text"
                  value={editedComponent.value || ''}
                  onChange={(e) => handleCardValueChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Subtitle / Note
                </label>
                <input
                  type="text"
                  value={editedComponent.subtitle || ''}
                  onChange={(e) => handleCardSubtitleChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Color Theme Variant
                </label>
                <select
                  value={editedComponent.variant || 'default'}
                  onChange={(e) => handleCardVariantChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="default">Default Neutral</option>
                  <option value="primary">Indigo Primary</option>
                  <option value="success">Emerald Success</option>
                  <option value="warning">Amber Warning</option>
                  <option value="danger">Rose Danger</option>
                  <option value="purple">Purple Accent</option>
                </select>
              </div>
            </>
          )}

          {editedComponent.type === 'banner' && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Message Content
                </label>
                <textarea
                  rows={3}
                  value={editedComponent.message || ''}
                  onChange={(e) => handleBannerMessageChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Banner Variant
                </label>
                <select
                  value={editedComponent.variant || 'info'}
                  onChange={(e) => handleBannerVariantChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="info">Info (Blue)</option>
                  <option value="success">Success (Emerald)</option>
                  <option value="warning">Warning (Amber)</option>
                  <option value="danger">Danger (Rose)</option>
                </select>
              </div>
            </>
          )}

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
