import React from 'react';
import { Info, CheckCircle, AlertTriangle, AlertOctagon, Pencil, Trash2 } from 'lucide-react';
import { BannerComponent } from '../types';

interface BannerRendererProps {
  banner: BannerComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const VARIANT_CONFIGS = {
  info: {
    bg: 'bg-blue-50 dark:bg-blue-950/60',
    border: 'border-blue-200 dark:border-blue-800/80',
    text: 'text-blue-900 dark:text-blue-200',
    icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />,
  },
  success: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/60',
    border: 'border-emerald-200 dark:border-emerald-800/80',
    text: 'text-emerald-900 dark:text-emerald-200',
    icon: <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
  },
  warning: {
    bg: 'bg-amber-50 dark:bg-amber-950/60',
    border: 'border-amber-200 dark:border-amber-800/80',
    text: 'text-amber-900 dark:text-amber-200',
    icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />,
  },
  danger: {
    bg: 'bg-rose-50 dark:bg-rose-950/60',
    border: 'border-rose-200 dark:border-rose-800/80',
    text: 'text-rose-900 dark:text-rose-200',
    icon: <AlertOctagon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />,
  },
};

export const BannerRenderer: React.FC<BannerRendererProps> = ({ banner, onEdit, onDelete }) => {
  const config = banner.variant && VARIANT_CONFIGS[banner.variant] ? VARIANT_CONFIGS[banner.variant] : VARIANT_CONFIGS.info;

  return (
    <div
      id={`component-banner-${banner.id}`}
      className={`relative group rounded-2xl border ${config.border} ${config.bg} p-4 shadow-sm transition-all duration-200 flex items-start justify-between gap-3`}
    >
      <div className="flex items-start gap-3">
        {config.icon}
        <div className={config.text}>
          <h4 className="font-bold text-sm sm:text-base tracking-tight">{banner.title}</h4>
          <p className="text-xs sm:text-sm opacity-90 mt-0.5 leading-relaxed">{banner.message}</p>
        </div>
      </div>

      {/* Component Edit Controls Overlay */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10 shrink-0">
        {onEdit && (
          <button
            onClick={() => onEdit(banner.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit Banner"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(banner.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete Banner"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
