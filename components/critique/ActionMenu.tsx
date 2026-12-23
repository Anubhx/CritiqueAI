'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CritiqueMode } from '@/types/critique';
import { ModeSelector } from './ModeSelector';

interface ActionMenuProps {
  mode: CritiqueMode;
  onModeChange: (m: CritiqueMode) => void;
  disabled?: boolean;
}

export const ActionMenu: React.FC<ActionMenuProps> = ({ mode, onModeChange, disabled }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute bottom-12 right-0 mb-2 p-3 bg-[#090B0F]/95 backdrop-blur-md border border-[rgba(255,255,255,0.10)] rounded-2xl origin-bottom-right w-[290px] shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
          >
            <div className="mb-2 px-1">
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#7C8594] uppercase">[ AUDIT MODE ]</span>
            </div>
            <ModeSelector selected={mode} onChange={(m) => { onModeChange(m); setIsOpen(false); }} disabled={disabled} />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-10 h-10 rounded-full bg-[#090B0F]/90 backdrop-blur-md border border-[rgba(255,255,255,0.12)] text-[#9AA2B0] hover:text-[#F3F5F8] hover:border-[#5E8BFF]/50 flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
        aria-label="Settings"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>
    </div>
  );
};
