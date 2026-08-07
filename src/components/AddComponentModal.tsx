import React, { useState } from 'react';
import { X, CreditCard, BarChart2, Table, FormInput, CheckSquare, Megaphone, ToggleRight } from 'lucide-react';
import { ComponentType, UIComponent } from '../types';

interface AddComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddComponent: (component: UIComponent) => void;
}

export const AddComponentModal: React.FC<AddComponentModalProps> = ({
  isOpen,
  onClose,
  onAddComponent,
}) => {
  const [selectedType, setSelectedType] = useState<ComponentType>('card');

  if (!isOpen) return null;

  const COMPONENT_OPTIONS = [
    { type: 'card', name: 'Stat KPI Card', icon: <CreditCard className="w-5 h-5 text-indigo-500" />, desc: 'Display key numerical metrics, changes, and icons' },
    { type: 'chart', name: 'Data Chart', icon: <BarChart2 className="w-5 h-5 text-emerald-500" />, desc: 'Line, Bar, Area, or Pie visualization charts' },
    { type: 'table', name: 'Data Table', icon: <Table className="w-5 h-5 text-amber-500" />, desc: 'Structured columns and searchable data rows' },
    { type: 'form', name: 'Interactive Form', icon: <FormInput className="w-5 h-5 text-purple-500" />, desc: 'Input fields, selects, textareas, and submit triggers' },
    { type: 'list', name: 'Checklist / Todo', icon: <CheckSquare className="w-5 h-5 text-blue-500" />, desc: 'Interactive task items with completion toggles' },
    { type: 'banner', name: 'Alert Banner', icon: <Megaphone className="w-5 h-5 text-rose-500" />, desc: 'Important notices, system alerts, or guidelines' },
    { type: 'buttonGroup', name: 'Action Buttons', icon: <ToggleRight className="w-5 h-5 text-cyan-500" />, desc: 'Interactive button group triggering actions' },
  ];

  const handleCreate = () => {
    const id = `custom-${selectedType}-${Date.now()}`;
    let newComponent: UIComponent;

    switch (selectedType) {
      case 'card':
        newComponent = {
          id,
          type: 'card',
          title: 'Custom Metric',
          value: '$12,450',
          subtitle: 'Active balance',
          change: '+5.2% growth',
          changeType: 'positive',
          icon: 'DollarSign',
          variant: 'primary',
        };
        break;
      case 'chart':
        newComponent = {
          id,
          type: 'chart',
          title: 'Monthly Revenue vs Expenses',
          chartType: 'bar',
          xAxisKey: 'month',
          description: 'Quarterly breakdown',
          dataKeys: [
            { key: 'revenue', label: 'Revenue ($)', color: '#10b981' },
            { key: 'expense', label: 'Expense ($)', color: '#ef4444' },
          ],
          data: [
            { month: 'Q1', revenue: 12000, expense: 8000 },
            { month: 'Q2', revenue: 15000, expense: 9500 },
            { month: 'Q3', revenue: 18000, expense: 11000 },
          ],
        };
        break;
      case 'table':
        newComponent = {
          id,
          type: 'table',
          title: 'Custom Data Records',
          columns: ['ID', 'Item Name', 'Category', 'Status'],
          rows: [
            { ID: '01', 'Item Name': 'Project Alpha', Category: 'Software', Status: 'In Progress' },
            { ID: '02', 'Item Name': 'Project Beta', Category: 'Design', Status: 'Completed' },
          ],
        };
        break;
      case 'form':
        newComponent = {
          id,
          type: 'form',
          title: 'Quick Information Submission',
          submitLabel: 'Send Submission',
          fields: [
            { id: 'f1', name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe', required: true },
            { id: 'f2', name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', required: true },
            { id: 'f3', name: 'notes', label: 'Additional Comments', type: 'textarea', placeholder: 'Type notes here...' },
          ],
        };
        break;
      case 'list':
        newComponent = {
          id,
          type: 'list',
          title: 'Custom Checklist',
          items: [
            { id: 'item-1', text: 'Review quarter targets', status: 'completed', tag: 'High' },
            { id: 'item-2', text: 'Finalize interface designs', status: 'pending', tag: 'Design' },
          ],
        };
        break;
      case 'banner':
        newComponent = {
          id,
          type: 'banner',
          title: 'System Notice',
          message: 'All system services are currently performing at optimal capacity.',
          variant: 'info',
        };
        break;
      case 'buttonGroup':
      default:
        newComponent = {
          id,
          type: 'buttonGroup',
          title: 'Actions',
          buttons: [
            { id: 'btn-1', label: 'Primary Action', variant: 'primary', actionMessage: 'Primary action triggered!' },
            { id: 'btn-2', label: 'Secondary Action', variant: 'outline', actionMessage: 'Secondary action triggered!' },
          ],
        };
        break;
    }

    onAddComponent(newComponent);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Add Component to Canvas
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a component type to manually insert into your dynamic layout.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
          {COMPONENT_OPTIONS.map((opt) => {
            const isSelected = selectedType === opt.type;
            return (
              <div
                key={opt.type}
                onClick={() => setSelectedType(opt.type as ComponentType)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-800/60'
                }`}
              >
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 shrink-0">
                  {opt.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {opt.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {opt.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
          >
            Insert Component
          </button>
        </div>
      </div>
    </div>
  );
};
