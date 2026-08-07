import React from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Activity,
  Flame,
  Award,
  CheckCircle,
  AlertCircle,
  Heart,
  Zap,
  Target,
  BarChart2,
  BookOpen,
  Layers,
  HelpCircle,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { CardComponent } from '../types';

interface CardRendererProps {
  card: CardComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Clock: <Clock className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  CheckCircle: <CheckCircle className="w-5 h-5" />,
  AlertCircle: <AlertCircle className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  BarChart2: <BarChart2 className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
};

const VARIANT_STYLES = {
  default: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-slate-200/80 dark:border-slate-700/80',
    iconBg: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  },
  primary: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-indigo-200 dark:border-indigo-800/80',
    iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-400',
  },
  success: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-emerald-200 dark:border-emerald-800/80',
    iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400',
  },
  warning: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-amber-200 dark:border-amber-800/80',
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400',
  },
  danger: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-rose-200 dark:border-rose-800/80',
    iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400',
  },
  purple: {
    bg: 'bg-white dark:bg-slate-800/90',
    border: 'border-purple-200 dark:border-purple-800/80',
    iconBg: 'bg-purple-50 text-purple-600 dark:bg-purple-950/80 dark:text-purple-400',
  },
};

export const CardRenderer: React.FC<CardRendererProps> = ({ card, onEdit, onDelete }) => {
  const variant = card.variant && VARIANT_STYLES[card.variant] ? VARIANT_STYLES[card.variant] : VARIANT_STYLES.default;
  const IconComponent = (card.icon && ICON_MAP[card.icon]) || <Activity className="w-5 h-5" />;

  return (
    <div
      id={`component-card-${card.id}`}
      className={`relative group rounded-2xl border ${variant.border} ${variant.bg} p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
    >
      {/* Component Edit Controls Overlay */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10">
        {onEdit && (
          <button
            onClick={() => onEdit(card.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit Card"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(card.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete Card"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {card.title}
          </span>
          <div className={`p-2.5 rounded-xl ${variant.iconBg}`}>{IconComponent}</div>
        </div>

        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">
          {card.value}
        </div>

        {card.subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{card.subtitle}</p>
        )}
      </div>

      {card.change && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-1.5 text-xs font-semibold">
          {card.changeType === 'positive' && (
            <span className="inline-flex items-center text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200/50 dark:border-emerald-800/50">
              <ArrowUp className="w-3 h-3 mr-0.5" />
              {card.change}
            </span>
          )}
          {card.changeType === 'negative' && (
            <span className="inline-flex items-center text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md border border-rose-200/50 dark:border-rose-800/50">
              <ArrowDown className="w-3 h-3 mr-0.5" />
              {card.change}
            </span>
          )}
          {card.changeType === 'neutral' && (
            <span className="inline-flex items-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded-md">
              {card.change}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
