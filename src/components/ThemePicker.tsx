import React from 'react';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '@/src/context/ThemeContext';
import { cn } from '@/src/lib/utils';

interface ThemePickerProps {
  isOpen: boolean;
  onClose: () => void;
}

const primaryPresets = [
  '#4338ca', // Indigo
  '#1e40af', // Blue
  '#0f766e', // Teal
  '#15803d', // Green
  '#b45309', // Amber
  '#be123c', // Rose
  '#7c3aed', // Violet
  '#334155', // Slate
  '#000000', // Black
];

const accentPresets = [
  '#6366f1', // Indigo
  '#3b82f6', // Blue
  '#14b8a6', // Teal
  '#22c55e', // Green
  '#f59e0b', // Amber
  '#f43f5e', // Rose
  '#8b5cf6', // Violet
  '#64748b', // Slate
  '#6b7280', // Gray
];

export function ThemePicker({ isOpen, onClose }: ThemePickerProps) {
  const { primaryColor, accentColor, setPrimaryColor, setAccentColor } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 p-6 border-l border-slate-200"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900">Theme Customizer</h3>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-4">Primary Color</label>
                <div className="grid grid-cols-5 gap-3 mb-4">
                  {primaryPresets.map((color) => (
                    <button
                      key={color}
                      onClick={() => setPrimaryColor(color)}
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-110",
                        primaryColor === color && "ring-2 ring-offset-2 ring-slate-900"
                      )}
                      style={{ backgroundColor: color }}
                    >
                      {primaryColor === color && <Check size={14} className="text-white" />}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg border-2 border-slate-200 cursor-pointer p-1"
                  />
                  <span className="text-xs font-mono text-slate-500 uppercase">{primaryColor}</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-4">Accent Color</label>
                <div className="grid grid-cols-5 gap-3 mb-4">
                  {accentPresets.map((color) => (
                    <button
                      key={color}
                      onClick={() => setAccentColor(color)}
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-110",
                        accentColor === color && "ring-2 ring-offset-2 ring-slate-900"
                      )}
                      style={{ backgroundColor: color }}
                    >
                      {accentColor === color && <Check size={14} className="text-white" />}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-10 rounded-lg border-2 border-slate-200 cursor-pointer p-1"
                  />
                  <span className="text-xs font-mono text-slate-500 uppercase">{accentColor}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <button 
                  onClick={() => {
                    setPrimaryColor('#4338ca');
                    setAccentColor('#6366f1');
                  }}
                  className="w-full py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  Reset to Default
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
