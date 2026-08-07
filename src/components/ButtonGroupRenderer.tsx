import React, { useState } from 'react';
import { Pencil, Trash2, Zap, CheckCircle2 } from 'lucide-react';
import { ButtonGroupComponent, ActionButton } from '../types';

interface ButtonGroupRendererProps {
  buttonGroup: ButtonGroupComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const ButtonGroupRenderer: React.FC<ButtonGroupRendererProps> = ({
  buttonGroup,
  onEdit,
  onDelete,
}) => {
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const handleButtonClick = (btn: ActionButton) => {
    const msg = btn.actionMessage || `Action executed: "${btn.label}"`;
    setActiveNotification(msg);
    setTimeout(() => setActiveNotification(null), 3000);
  };

  const BUTTON_VARIANTS = {
    primary:
      'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20 border border-transparent',
    secondary:
      'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 border border-transparent',
    outline:
      'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-500/20 border border-transparent',
  };

  return (
    <div
      id={`component-buttongroup-${buttonGroup.id}`}
      className="relative group rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 p-5 shadow-sm hover:shadow-md transition-all duration-200"
    >
      {/* Component Edit Controls Overlay */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10">
        {onEdit && (
          <button
            onClick={() => onEdit(buttonGroup.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit Button Group"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(buttonGroup.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete Button Group"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {buttonGroup.title && (
        <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight mb-3">
          {buttonGroup.title}
        </h3>
      )}

      {activeNotification && (
        <div className="mb-3 p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>{activeNotification}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        {buttonGroup.buttons.map((btn) => {
          const variantStyle = btn.variant && BUTTON_VARIANTS[btn.variant] ? BUTTON_VARIANTS[btn.variant] : BUTTON_VARIANTS.primary;

          return (
            <button
              key={btn.id}
              onClick={() => handleButtonClick(btn)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all transform active:scale-95 flex items-center gap-1.5 ${variantStyle}`}
            >
              <Zap className="w-3.5 h-3.5 opacity-80" />
              <span>{btn.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
