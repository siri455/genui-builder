import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { PromptInput } from './components/PromptInput';
import { DynamicUIRenderer } from './components/DynamicUIRenderer';
import { SchemaViewerModal } from './components/SchemaViewerModal';
import { AddComponentModal } from './components/AddComponentModal';
import { ComponentEditorModal } from './components/ComponentEditorModal';
import { SavedUIsDrawer } from './components/SavedUIsDrawer';
import { PRESET_TEMPLATES, getFallbackSchemaForPrompt } from './data/presetTemplates';
import { UISchema, UIComponent, SavedSchema } from './types';
import { Sparkles, Info, ShieldCheck, AlertCircle } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('genui_theme') === 'dark';
  });

  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(() => {
    return localStorage.getItem('genui_offline_mode') === 'true' || !navigator.onLine;
  });

  const emptySchema: UISchema = { title: '', description: '', components: [] };
  const [currentSchema, setCurrentSchema] = useState<UISchema>(emptySchema);
  const [activePrompt, setActivePrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generationNotice, setGenerationNotice] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Modals & Drawers state
  const [isSchemaViewerOpen, setIsSchemaViewerOpen] = useState<boolean>(false);
  const [isAddComponentOpen, setIsAddComponentOpen] = useState<boolean>(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);
  const [editingComponentId, setEditingComponentId] = useState<string | null>(null);

  // Saved schemas state
  const [savedSchemas, setSavedSchemas] = useState<SavedSchema[]>(() => {
    try {
      const stored = localStorage.getItem('genui_saved_schemas');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Dark Mode side effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('genui_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('genui_theme', 'light');
    }
  }, [darkMode]);

  // Offline Mode persistence
  useEffect(() => {
    localStorage.setItem('genui_offline_mode', isOfflineMode ? 'true' : 'false');
  }, [isOfflineMode]);

  // Listen to browser online/offline status
  useEffect(() => {
    const handleOffline = () => setIsOfflineMode(true);
    const handleOnline = () => {
      // Keep offline mode if manually set, otherwise auto online
    };
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  // Save savedSchemas to localStorage
  useEffect(() => {
    localStorage.setItem('genui_saved_schemas', JSON.stringify(savedSchemas));
  }, [savedSchemas]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const toggleOfflineMode = () => {
    setIsOfflineMode((prev) => {
      const next = !prev;
      setGenerationNotice({
        message: next
          ? 'Offline Mode Enabled — All UI generation is processed 100% locally on client without API or cloud services.'
          : 'Online API Mode Active — Calls server endpoint or falls back to client engine as needed.',
        type: 'info',
      });
      return next;
    });
  };

  // Core API Handler: Generate UI Schema
  const handleGenerateUI = async (promptText: string) => {
    setIsLoading(true);
    setActivePrompt(promptText);
    setGenerationNotice(null);

    // Direct Offline Generation (0 API or Cloud Services required)
    if (isOfflineMode || !navigator.onLine) {
      setTimeout(() => {
        const offlineSchema = getFallbackSchemaForPrompt(promptText);
        setCurrentSchema(offlineSchema);
        setGenerationNotice({
          message: 'UI generated 100% offline using client-side rule engine (No API / Cloud service used).',
          type: 'info',
        });
        setIsLoading(false);
      }, 400); // realistic slight loading effect
      return;
    }

    try {
      const response = await fetch('/generate-ui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const data = await response.json();
      if (data && data.schema && Array.isArray(data.schema.components)) {
        setCurrentSchema(data.schema);
        setGenerationNotice({
          message: data.message || 'UI layout successfully compiled.',
          type: data.source === 'gemini' ? 'success' : 'info',
        });
      } else {
        throw new Error('Invalid schema structure received');
      }
    } catch (err: any) {
      console.warn('API call failed, serving client fallback schema:', err?.message || err);
      const fallback = getFallbackSchemaForPrompt(promptText);
      setCurrentSchema(fallback);
      setGenerationNotice({
        message: 'Network offline or API unavailable. UI generated using standalone client engine.',
        type: 'info',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Component Management Handlers
  const handleAddComponent = (newComponent: UIComponent) => {
    setCurrentSchema((prev) => ({
      ...prev,
      components: [...prev.components, newComponent],
    }));
  };

  const handleEditComponent = (id: string) => {
    setEditingComponentId(id);
  };

  const handleSaveEditedComponent = (updatedComp: UIComponent) => {
    setCurrentSchema((prev) => ({
      ...prev,
      components: prev.components.map((c) => (c.id === updatedComp.id ? updatedComp : c)),
    }));
    setEditingComponentId(null);
  };

  const handleDeleteComponent = (id: string) => {
    setCurrentSchema((prev) => ({
      ...prev,
      components: prev.components.filter((c) => c.id !== id),
    }));
  };

  const handleMoveComponent = (id: string, direction: 'up' | 'down') => {
    setCurrentSchema((prev) => {
      const comps = [...prev.components];
      const index = comps.findIndex((c) => c.id === id);
      if (index === -1) return prev;

      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= comps.length) return prev;

      const temp = comps[index];
      comps[index] = comps[targetIndex];
      comps[targetIndex] = temp;

      return { ...prev, components: comps };
    });
  };

  const handleUpdateTableRows = (id: string, newRows: Array<Record<string, any>>) => {
    setCurrentSchema((prev) => ({
      ...prev,
      components: prev.components.map((c) => {
        if (c.id === id && c.type === 'table') {
          return { ...c, rows: newRows };
        }
        return c;
      }),
    }));
  };

  const handleUpdateListItems = (id: string, newItems: any[]) => {
    setCurrentSchema((prev) => ({
      ...prev,
      components: prev.components.map((c) => {
        if (c.id === id && c.type === 'list') {
          return { ...c, items: newItems };
        }
        return c;
      }),
    }));
  };

  // Saved UIs Handlers
  const handleSaveCurrentSchema = (name: string) => {
    const newEntry: SavedSchema = {
      id: `saved-${Date.now()}`,
      name,
      prompt: activePrompt,
      createdAt: new Date().toISOString(),
      schema: currentSchema,
    };
    setSavedSchemas((prev) => [newEntry, ...prev]);
  };

  const handleDeleteSavedSchema = (id: string) => {
    setSavedSchemas((prev) => prev.filter((s) => s.id !== id));
  };

  const handleRestoreSchema = (schema: UISchema) => {
    setCurrentSchema(schema);
    setGenerationNotice({
      message: `Loaded saved interface workspace: "${schema.title}"`,
      type: 'info',
    });
  };

  const handleResetCanvas = () => {
    setCurrentSchema({ title: '', description: '', components: [] });
    setActivePrompt('');
    setGenerationNotice({
      message: 'Canvas reset to empty state.',
      type: 'info',
    });
  };

  const handleExportJSON = () => {
    const jsonText = JSON.stringify(currentSchema, null, 2);
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentSchema.title ? currentSchema.title.toLowerCase().replace(/\s+/g, '-') : 'genui-schema'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (schema: any) => {
    if (schema && schema.components && Array.isArray(schema.components)) {
      setCurrentSchema(schema);
      setGenerationNotice({
        message: `Successfully imported schema: "${schema.title || 'Untitled'}"`,
        type: 'success',
      });
    } else {
      alert("The imported JSON does not appear to be a valid GenUI schema.");
    }
  };

  const currentEditingComponent = currentSchema.components.find((c) => c.id === editingComponentId) || null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        isOfflineMode={isOfflineMode}
        onToggleOfflineMode={toggleOfflineMode}
        onOpenSchemaViewer={() => setIsSchemaViewerOpen(true)}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenAddComponent={() => setIsAddComponentOpen(true)}
        savedCount={savedSchemas.length}
        onResetCanvas={handleResetCanvas}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
      />

      {/* Hero Natural Language Prompt Section */}
      <PromptInput
        onGenerate={handleGenerateUI}
        isLoading={isLoading}
        activePrompt={activePrompt}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Status Notice */}
        {generationNotice && (
          <div
            className={`mt-4 p-3 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 animate-fade-in ${
              generationNotice.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {generationNotice.type === 'success' ? (
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              ) : (
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              )}
              <span>{generationNotice.message}</span>
            </div>
            <button
              onClick={() => setGenerationNotice(null)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Dynamic Canvas Renderer */}
        <DynamicUIRenderer
          schema={currentSchema}
          onEditComponent={handleEditComponent}
          onDeleteComponent={handleDeleteComponent}
          onMoveComponent={handleMoveComponent}
          onUpdateTableRows={handleUpdateTableRows}
          onUpdateListItems={handleUpdateListItems}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 GenUI Builder — Declarative Natural Language UI Framework</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>React + Express + Tailwind CSS + Recharts</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <SchemaViewerModal
        isOpen={isSchemaViewerOpen}
        onClose={() => setIsSchemaViewerOpen(false)}
        schema={currentSchema}
        onApplySchema={(newSchema) => setCurrentSchema(newSchema)}
      />

      <AddComponentModal
        isOpen={isAddComponentOpen}
        onClose={() => setIsAddComponentOpen(false)}
        onAddComponent={handleAddComponent}
      />

      <ComponentEditorModal
        isOpen={!!editingComponentId}
        onClose={() => setEditingComponentId(null)}
        component={currentEditingComponent}
        onSave={handleSaveEditedComponent}
      />

      <SavedUIsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedSchemas={savedSchemas}
        onRestore={handleRestoreSchema}
        onDelete={handleDeleteSavedSchema}
        onSaveCurrent={handleSaveCurrentSchema}
        currentSchemaTitle={currentSchema.title}
      />
    </div>
  );
}
