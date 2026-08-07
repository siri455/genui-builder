import React from 'react';
import {
  UISchema,
  UIComponent,
  CardComponent,
  ChartComponent,
  TableComponent,
  FormComponent,
  ListComponent,
  BannerComponent,
  ButtonGroupComponent,
} from '../types';
import { CardRenderer } from './CardRenderer';
import { ChartRenderer } from './ChartRenderer';
import { TableRenderer } from './TableRenderer';
import { FormRenderer } from './FormRenderer';
import { ListRenderer } from './ListRenderer';
import { BannerRenderer } from './BannerRenderer';
import { ButtonGroupRenderer } from './ButtonGroupRenderer';
import { ArrowUp, ArrowDown, Sparkles, Layers, Tag } from 'lucide-react';

interface DynamicUIRendererProps {
  schema: UISchema;
  onEditComponent: (id: string) => void;
  onDeleteComponent: (id: string) => void;
  onMoveComponent: (id: string, direction: 'up' | 'down') => void;
  onUpdateTableRows: (id: string, rows: Array<Record<string, any>>) => void;
  onUpdateListItems: (id: string, items: any[]) => void;
}

export const DynamicUIRenderer: React.FC<DynamicUIRendererProps> = ({
  schema,
  onEditComponent,
  onDeleteComponent,
  onMoveComponent,
  onUpdateTableRows,
  onUpdateListItems,
}) => {
  if (!schema || !schema.components || schema.components.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white dark:bg-slate-800/60 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 my-8">
        <Sparkles className="w-10 h-10 text-indigo-400 mx-auto mb-3 animate-bounce" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Empty Canvas</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1">
          Type a request in the prompt box above or select an example preset to generate a dynamic UI interface.
        </p>
      </div>
    );
  }

  // Separate Cards for top KPI grid vs main section components
  const cards = schema.components.filter((c) => c.type === 'card') as CardComponent[];
  const otherComponents = schema.components.filter((c) => c.type !== 'card');

  const renderSingleComponent = (component: UIComponent, index: number, isCardGroup = false) => {
    return (
      <div key={component.id} className="relative group/wrapper">
        {/* Component Reorder & Control Ribbon */}
        <div className="absolute -top-3 left-4 opacity-0 group-hover/wrapper:opacity-100 transition-opacity z-20 flex items-center gap-1 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded-full shadow-md border border-slate-700">
          <span className="font-mono font-bold capitalize">{component.type}</span>
          <span className="opacity-50">|</span>
          <button
            onClick={() => onMoveComponent(component.id, 'up')}
            className="hover:text-indigo-400 transition-colors p-0.5"
            title="Move component up"
          >
            <ArrowUp className="w-3 h-3" />
          </button>
          <button
            onClick={() => onMoveComponent(component.id, 'down')}
            className="hover:text-indigo-400 transition-colors p-0.5"
            title="Move component down"
          >
            <ArrowDown className="w-3 h-3" />
          </button>
        </div>

        {/* Dynamic component rendering */}
        {component.type === 'card' && (
          <CardRenderer
            card={component as CardComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
          />
        )}

        {component.type === 'chart' && (
          <ChartRenderer
            chart={component as ChartComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
          />
        )}

        {component.type === 'table' && (
          <TableRenderer
            table={component as TableComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
            onUpdateTableRows={onUpdateTableRows}
          />
        )}

        {component.type === 'form' && (
          <FormRenderer
            form={component as FormComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
          />
        )}

        {component.type === 'list' && (
          <ListRenderer
            list={component as ListComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
            onUpdateListItems={onUpdateListItems}
          />
        )}

        {component.type === 'banner' && (
          <BannerRenderer
            banner={component as BannerComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
          />
        )}

        {component.type === 'buttonGroup' && (
          <ButtonGroupRenderer
            buttonGroup={component as ButtonGroupComponent}
            onEdit={onEditComponent}
            onDelete={onDeleteComponent}
          />
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 my-6">
      {/* Canvas Meta Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {schema.title || 'Dynamic Interface'}
            </h2>
            {schema.category && (
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60 flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {schema.category}
              </span>
            )}
          </div>
          {schema.description && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {schema.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60 self-start md:self-auto">
          <Layers className="w-4 h-4 text-indigo-500" />
          <span>{schema.components.length} Active UI Components</span>
        </div>
      </div>

      {/* Top Stat Cards KPI Grid */}
      {cards.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, idx) => renderSingleComponent(card, idx, true))}
        </div>
      )}

      {/* Main Grid for Charts, Tables, Forms, Lists, Banners */}
      {otherComponents.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {otherComponents.map((comp, idx) => {
            // Full width for table, large charts, or banners if desired
            const isFullWidth = comp.type === 'table' || comp.type === 'banner' || otherComponents.length === 1;

            return (
              <div
                key={comp.id}
                className={isFullWidth ? 'lg:col-span-2' : 'col-span-1'}
              >
                {renderSingleComponent(comp, idx)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
