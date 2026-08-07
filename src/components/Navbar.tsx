import React from 'react';
import { Sparkles, Sun, Moon, Code2, Bookmark, Plus, RefreshCw, Download, WifiOff, Wifi } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  onOpenSchemaViewer: () => void;
  onOpenSavedDrawer: () => void;
  onOpenAddComponent: () => void;
  savedCount: number;
  onResetCanvas: () => void;
  onExportJSON: () => void;
  onImportJSON: (schema: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  isOfflineMode,
  onToggleOfflineMode,
  onOpenSchemaViewer,
  onOpenSavedDrawer,
  onOpenAddComponent,
  savedCount,
  onResetCanvas,
  onExportJSON,
  onImportJSON,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const schema = JSON.parse(content);
        onImportJSON(schema);
      } catch (err) {
        console.error("Failed to parse imported JSON:", err);
        alert("Invalid JSON file. Could not import schema.");
      }
      // Reset input so the same file can be selected again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
                GenUI Builder
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60">
                v1
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Generative Natural Language UI Engine
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Offline Mode Toggle Button */}
          <button
            id="btn-toggle-offline-mode"
            onClick={onToggleOfflineMode}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all ${isOfflineMode
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              }`}
            title={isOfflineMode ? 'Offline Mode Active (No Cloud/API required)' : 'Online Mode (Calls API or uses client engine fallback)'}
          >
            {isOfflineMode ? <WifiOff className="w-3.5 h-3.5 shrink-0" /> : <Wifi className="w-3.5 h-3.5 shrink-0" />}
            <span className="hidden sm:inline">
              {isOfflineMode ? 'Offline Mode' : 'Online API'}
            </span>
          </button>

          {/* Add Component */}
          <button
            id="btn-add-component"
            onClick={onOpenAddComponent}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all"
            title="Add a new UI component manually"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Component</span>
          </button>

          {/* Import JSON */}
          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            id="btn-import-json"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
            title="Upload JSON schema"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400 rotate-180" />
            <span className="hidden md:inline">Import</span>
          </button>

          {/* Export JSON */}
          <button
            id="btn-export-json"
            onClick={onExportJSON}
            className="p-2 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
            title="Download JSON schema"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="hidden md:inline">Export</span>
          </button>

          {/* Schema Viewer */}
          <button
            id="btn-schema-viewer"
            onClick={onOpenSchemaViewer}
            className="p-2 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
            title="View or Edit JSON Schema"
          >
            <Code2 className="w-4 h-4 text-indigo-500" />
            <span className="hidden md:inline">JSON Schema</span>
          </button>

          {/* Saved Drawer */}
          <button
            id="btn-saved-drawer"
            onClick={onOpenSavedDrawer}
            className="relative p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="View Saved Interfaces"
          >
            <Bookmark className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white shadow-sm">
                {savedCount}
              </span>
            )}
          </button>

          {/* Reset Canvas */}
          <button
            id="btn-reset-canvas"
            onClick={onResetCanvas}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Reset to default canvas"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            id="btn-toggle-dark-mode"
            onClick={onToggleDarkMode}
            className="p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};

