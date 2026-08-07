import React, { useState } from 'react';
import { Pencil, Trash2, Send, CheckCircle2 } from 'lucide-react';
import { FormComponent } from '../types';

interface FormRendererProps {
  form: FormComponent;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onSubmitSuccess?: (formTitle: string, data: Record<string, any>) => void;
}

export const FormRenderer: React.FC<FormRendererProps> = ({
  form,
  onEdit,
  onDelete,
  onSubmitSuccess,
}) => {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [submittedStatus, setSubmittedStatus] = useState<string | null>(null);

  const handleChange = (fieldName: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedStatus('Success! Entry recorded in system.');
    if (onSubmitSuccess) {
      onSubmitSuccess(form.title, formData);
    }
    setTimeout(() => setSubmittedStatus(null), 4000);
  };

  return (
    <div
      id={`component-form-${form.id}`}
      className="relative group rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 p-5 shadow-sm hover:shadow-md transition-all duration-200"
    >
      {/* Component Edit Controls Overlay */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xs p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xs z-10">
        {onEdit && (
          <button
            onClick={() => onEdit(form.id)}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md transition-colors"
            title="Edit Form"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(form.id)}
            className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-md transition-colors"
            title="Delete Form"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="mb-4">
        <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight">
          {form.title}
        </h3>
        {form.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{form.description}</p>
        )}
      </div>

      {submittedStatus && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{submittedStatus}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {form.fields.map((field) => {
            const isFullWidth = field.type === 'textarea' || form.fields.length === 1;

            return (
              <div
                key={field.id}
                className={`space-y-1 ${isFullWidth ? 'sm:col-span-2' : 'col-span-1'}`}
              >
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {field.label} {field.required && <span className="text-rose-500">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    required={field.required}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="">-- Select {field.label} --</option>
                    {field.options?.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    required={field.required}
                    placeholder={field.placeholder || ''}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                ) : field.type === 'checkbox' ? (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id={`cb-${field.id}`}
                      checked={!!formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <label
                      htmlFor={`cb-${field.id}`}
                      className="text-xs text-slate-600 dark:text-slate-400 select-none cursor-pointer"
                    >
                      {field.placeholder || 'Enable this setting'}
                    </label>
                  </div>
                ) : (
                  <input
                    type={field.type || 'text'}
                    required={field.required}
                    placeholder={field.placeholder || ''}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{form.submitLabel || 'Submit Form'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
