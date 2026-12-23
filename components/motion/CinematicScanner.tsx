'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CinematicScanner: React.FC<{ isScanning: boolean }> = ({ isScanning }) => {
  const reduced = useReducedMotion();

  if (!isScanning) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <motion.div
        initial={{ top: reduced ? '50%' : '0%' }}
        animate={reduced ? { top: '50%' } : { top: ['0%', '98%', '0%'] }}
        transition={reduced ? { duration: 0 } : { duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
        className="absolute left-0 right-0 h-[2px] bg-[#5E8BFF] shadow-[0_0_16px_2px_rgba(94,139,255,0.85)]"
      />
    </div>
  );
};
