import React, { useState, useEffect } from 'react';
import { Sparkles, Mic, MicOff, Send, HelpCircle, Flame, GraduationCap, Activity, TrendingUp } from 'lucide-react';
import { PRESET_TEMPLATES } from '../data/presetTemplates';

interface PromptInputProps {
  onGenerate: (prompt: string) => Promise<void>;
  isLoading: boolean;
  activePrompt: string;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isLoading, activePrompt }) => {
  const [prompt, setPrompt] = useState(activePrompt || '');
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    if (activePrompt) {
      setPrompt(activePrompt);
    }
  }, [activePrompt]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setSpeechSupported(true);
    }
  }, []);

  const handleVoiceInput = () => {
    if (!speechSupported) {
      alert('Speech recognition is not supported in this browser. Try Chrome or Edge.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
    }
  };

  const handleSelectPreset = (presetPrompt: string) => {
    setPrompt(presetPrompt);
    onGenerate(presetPrompt);
  };

  const presetIcons: Record<string, React.ReactNode> = {
    'burn-rate': <Flame className="w-3.5 h-3.5 text-orange-500" />,
    'student-marks': <GraduationCap className="w-3.5 h-3.5 text-blue-500" />,
    'workout-tracker': <Activity className="w-3.5 h-3.5 text-emerald-500" />,
    'saas-analytics': <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />,
  };

  return (
    <div className="bg-gradient-to-b from-indigo-50/70 via-slate-50/50 to-transparent dark:from-slate-900/80 dark:via-slate-900/40 dark:to-transparent border-b border-slate-200/80 dark:border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Title / Hero prompt header */}
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            What UI do you want to build today?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Describe your dashboard, tracker, form, or portal in natural English. Our AI engine instantly designs and compiles an interactive schema.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative group">
          <div className="relative rounded-2xl bg-white dark:bg-slate-800/90 shadow-lg shadow-indigo-500/5 dark:shadow-black/20 border border-slate-200 dark:border-slate-700/80 p-2 sm:p-2.5 transition-all focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10">
            <textarea
              id="prompt-input-area"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder='e.g., "Create a dashboard to track startup burn rate" or "Student marks and exam performance portal"...'
              rows={2}
              className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base resize-none focus:outline-none px-3 pt-2 pb-1"
            />

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/60 px-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`p-2 rounded-lg flex items-center gap-1.5 transition-colors ${
                    isListening
                      ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400 animate-pulse'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                  title={isListening ? 'Listening... click to stop' : 'Voice Input (Speech-to-Text)'}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span className="hidden sm:inline font-medium">
                    {isListening ? 'Listening...' : 'Voice Input'}
                  </span>
                </button>
                <span className="hidden md:inline text-slate-400">| Press Enter to generate</span>
              </div>

              <button
                type="submit"
                id="btn-generate-ui"
                disabled={isLoading || !prompt.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Architecting UI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate UI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Quick Example Presets */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-400 dark:text-slate-500">
              Instant Example Templates
            </span>
            <span className="hidden sm:inline italic">Click any preset to build instantly</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESET_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                id={`preset-btn-${tmpl.id}`}
                onClick={() => handleSelectPreset(tmpl.prompt)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-500/60 transition-all shadow-xs"
              >
                {presetIcons[tmpl.id] || <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />}
                <span>{tmpl.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
