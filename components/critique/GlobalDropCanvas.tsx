'use client';

/**
 * GlobalDropCanvas.tsx
 *
 * Replaces the containerized UploadZone. 
 * Makes the entire screen a drop target while providing explicit typography affordances.
 */

import React, { useCallback, useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { CritiqueMode, CritiqueStatus } from '@/types/critique';

interface GlobalDropCanvasProps {
  mode: CritiqueMode;
  onAnalysisStart: (status: CritiqueStatus) => void;
  onSuccess: (report: unknown, imageBase64: string, mimeType: string) => void;
  onError: (message: string) => void;
  onUrlInputTrigger?: () => void;
  onDemoTrigger?: () => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

export const GlobalDropCanvas: React.FC<GlobalDropCanvasProps> = ({
  mode,
  onAnalysisStart,
  onSuccess,
  onError,
  onUrlInputTrigger,
  onDemoTrigger,
}) => {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  // Track drag events globally to handle the visual state
  const dragCounter = useRef(0);

  const processFile = useCallback(
    async (file: File) => {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        onError("Unsupported format. Try a JPG, PNG, or WebP under 10 MB.");
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        onError("File too large. Max 10 MB — try compressing or cropping first.");
        return;
      }

      onAnalysisStart('uploading');

      const formData = new FormData();
      formData.append('image', file);
      formData.append('mode', mode);

      try {
        onAnalysisStart('analyzing');
        const res = await fetch('/api/critique', { method: 'POST', body: formData });
        const data = await res.json();

        if (!res.ok) {
          onError(data.error ?? 'Analysis failed. Try again.');
          return;
        }

        onAnalysisStart('structuring');
        // No fake delay here. We just wait for the component to handle the staggered reveal.
        onSuccess(data.report, data.imageBase64, data.mimeType);
      } catch {
        onError('Something went wrong. Check your connection and try again.');
      }
    },
    [mode, onAnalysisStart, onSuccess, onError],
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current += 1;
    if (dragCounter.current === 1) {
      setDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current -= 1;
    if (dragCounter.current === 0) {
      setDragOver(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragOver(false);
      dragCounter.current = 0;
      
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent) => {
      const items = Array.from(e.clipboardData?.items || []);
      const imageItem = items.find((item) => item.kind === 'file' && ACCEPTED_TYPES.includes(item.type));
      if (imageItem) {
        const file = imageItem.getAsFile();
        if (file) processFile(file);
      }
    },
    [processFile],
  );

  // Bind global paste listener
  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handlePaste]);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
      // Reset the input so the same file can be selected again
      if (fileInputRef.current) fileInputRef.current.value = '';
    },
    [processFile],
  );

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center rounded-2xl border border-white/[0.09] bg-[#090B0F]/85 backdrop-blur-md px-6 py-14 sm:px-12 sm:py-16 shadow-[0_24px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="Choose a screenshot file"
        tabIndex={-1}
      />

      {/* Background Glow on Drag Over */}
      <AnimatePresence>
        {dragOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none border border-[rgba(94,139,255,0.55)] rounded-2xl"
            style={{ background: 'radial-gradient(circle at center, rgba(94,139,255,0.16) 0%, transparent 65%)' }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594] mb-4">
          [ LIVE AUDIT STUDIO &middot; &#8984;V PASTE ]
        </p>

        {/* Primary Affordance (h2 to preserve single page h1 in Hero) */}
        <motion.h2
          className="font-display-condensed text-[clamp(32px,4.5vw,52px)] text-[#F3F5F8] tracking-tight mb-5"
          animate={{ y: dragOver ? -8 : 0, scale: dragOver ? 1.04 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          {dragOver ? (
            <span className="text-[#89A8E8]">DROP TO ANALYZE</span>
          ) : (
            'DROP A SCREENSHOT'
          )}
        </motion.h2>

        {/* Secondary Affordances */}
        <motion.div
          className="flex items-center gap-3 text-[14px] text-[#9AA2B0] font-medium"
          animate={{ opacity: dragOver ? 0 : 1, y: dragOver ? 10 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <span>or</span>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-[#E6EDF7] hover:text-[#5E8BFF] transition-colors underline decoration-[rgba(137,168,232,0.35)] underline-offset-4 hover:decoration-[#5E8BFF] cursor-pointer"
          >
            browse files
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={onUrlInputTrigger}
            className="text-[#E6EDF7] hover:text-[#5E8BFF] transition-colors underline decoration-[rgba(137,168,232,0.35)] underline-offset-4 hover:decoration-[#5E8BFF] cursor-pointer"
          >
            paste website URL
          </button>
        </motion.div>

        {/* Hint Text */}
        <motion.p
          className="text-[#9AA2B0] font-normal pointer-events-none mt-6 text-center px-4 text-[13px]"
          animate={{ opacity: dragOver ? 0 : 0.85, y: dragOver ? 10 : 0 }}
          transition={{ duration: 0.2 }}
        >
          Checks contrast, hierarchy, tap targets, and 9 other heuristics
        </motion.p>

        {/* Themed Recruiter Interactive Demo Trigger (Zero API keys used) */}
        {onDemoTrigger && (
          <motion.div
            className="mt-8 flex flex-col items-center gap-2"
            animate={{ opacity: dragOver ? 0 : 1, y: dragOver ? 10 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              onClick={onDemoTrigger}
              className={[
                'group relative inline-flex items-center gap-2.5 rounded-full px-5 py-2.5',
                'bg-[#0F131B] border border-[rgba(94,139,255,0.42)] text-[#F3F5F8]',
                'shadow-[inset_0_1px_0_rgba(230,237,247,0.08),0_12px_30px_-10px_rgba(0,0,0,0.85)]',
                'hover:border-[#89A8E8] hover:bg-[rgba(94,139,255,0.16)]',
                'transition-all duration-200 cursor-pointer text-[13px] font-medium tracking-tight',
              ].join(' ')}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                {!reduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5E8BFF] opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5E8BFF]" />
              </span>
              <span>Try Interactive Demo</span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[rgba(94,139,255,0.14)] text-[#E6EDF7] border border-[rgba(137,168,232,0.28)]">
                No API key needed
              </span>
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
