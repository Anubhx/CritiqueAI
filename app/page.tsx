'use client';

/**
 * page.tsx — CritiqueAI V3
 *
 * "Quiet Confidence" architecture.
 * Global drop target + zero-API-key Interactive Demo flow for recruiters.
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import { GlobalDropCanvas } from '@/components/critique/GlobalDropCanvas';
import { UrlInputForm } from '@/components/critique/UrlInputForm';
import { ActionMenu } from '@/components/critique/ActionMenu';
import { CritiqueReportView } from '@/components/critique/CritiqueReport';
import { CinematicScanner } from '@/components/motion';
import { BelowFold } from '@/components/critique/BelowFold';
import { DEMO_AUDITS, getDemoPresetById, getDemoPresetByMode, type DemoAuditPreset } from '@/lib/demo-audits';
import type { CritiqueMode, CritiqueReport, CritiqueStatus } from '@/types/critique';

export default function HomePage() {
  const [mode, setMode]               = useState<CritiqueMode>('full_audit');
  const [status, setStatus]           = useState<CritiqueStatus>('idle');
  const [error, setError]             = useState<string | null>(null);
  const [report, setReport]           = useState<CritiqueReport | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [mimeType, setMimeType]       = useState<string>('image/png');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [activeDemoPreset, setActiveDemoPreset] = useState<DemoAuditPreset | null>(null);
  const demoTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduced = useReducedMotion();

  const isAnalyzing = ['capturing', 'uploading', 'analyzing', 'structuring'].includes(status);

  const clearDemoTimers = useCallback(() => {
    demoTimersRef.current.forEach((id) => clearTimeout(id));
    demoTimersRef.current = [];
  }, []);

  useEffect(() => clearDemoTimers, [clearDemoTimers]);

  const applyDemoResult = useCallback((preset: DemoAuditPreset) => {
    setActiveDemoPreset(preset);
    setMode(preset.report.mode);
    setReport(preset.report);
    setImageBase64(preset.imagePath);
    setMimeType(preset.mimeType);
    setStatus('done');
    setShowUrlInput(false);
  }, []);

  const handleAnalysisStart = useCallback((s: CritiqueStatus) => {
    clearDemoTimers();
    setActiveDemoPreset(null);
    setStatus(s);
    setError(null);
    setReport(null);
  }, [clearDemoTimers]);

  const handleSuccess = useCallback((incoming: unknown, img: string, mime: string) => {
    setActiveDemoPreset(null);
    setReport(incoming as CritiqueReport);
    setImageBase64(img);
    setMimeType(mime);
    setStatus('done');
    setShowUrlInput(false);
  }, []);

  const handleError = useCallback((msg: string) => {
    clearDemoTimers();
    setError(msg);
    setStatus('error');
  }, [clearDemoTimers]);

  const handleReset = useCallback(() => {
    clearDemoTimers();
    setActiveDemoPreset(null);
    setStatus('idle');
    setError(null);
    setReport(null);
    setImageBase64('');
    setShowUrlInput(false);
    if (typeof window !== 'undefined' && window.location.search.includes('demo=')) {
      const next = new URL(window.location.href);
      next.searchParams.delete('demo');
      window.history.replaceState({}, '', next.toString());
    }
  }, [clearDemoTimers]);

  const handleStartDemo = useCallback(
    (presetOverride?: DemoAuditPreset) => {
      clearDemoTimers();
      const preset = presetOverride ?? getDemoPresetByMode(mode);
      setActiveDemoPreset(preset);
      setShowUrlInput(false);
      setError(null);
      setReport(null);

      if (reduced) {
        applyDemoResult(preset);
        return;
      }

      setStatus('capturing');
      demoTimersRef.current.push(
        setTimeout(() => setStatus('uploading'), 550),
        setTimeout(() => setStatus('analyzing'), 1050),
        setTimeout(() => setStatus('structuring'), 1850),
        setTimeout(() => applyDemoResult(preset), 2350),
      );
    },
    [clearDemoTimers, mode, reduced, applyDemoResult],
  );

  // Support deep links like /?demo=accessibility-dashboard directly into Demo Mode
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const demoParam = new URLSearchParams(window.location.search).get('demo');
    if (demoParam) {
      applyDemoResult(getDemoPresetById(demoParam));
    }
  }, [applyDemoResult]);

  return (
    <>
      <main className="relative min-h-screen bg-[#000000] flex flex-col items-center justify-center overflow-x-hidden selection:bg-[#F2C14E] selection:text-black">
        {/* ── GLOBAL DECORATIONS ── */}
        {status === 'idle' && (
          <>
            <div
              className="absolute z-50 flex items-center gap-2 font-mono text-white pointer-events-none"
              style={{ top: 24, left: 24, fontSize: 13, opacity: 0.75 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" width={24} height={24} />
              CritiqueAI
            </div>

            <div
              className="absolute z-50 whitespace-nowrap text-white pointer-events-none"
              style={{
                bottom: 24,
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 12,
                opacity: 0.6,
              }}
            >
              ⌘V to paste from clipboard
            </div>
          </>
        )}

        {/* ── ERROR TOAST ── */}
        <AnimatePresence>
          {status === 'error' && error && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              className="fixed top-6 left-1/2 z-50 px-5 py-3 rounded-lg bg-[#2A1416] border border-[rgba(239,68,68,0.2)]"
            >
              <p className="text-[14px] text-[#FCA5A5] font-medium flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {error}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── URL INPUT OVERLAY ── */}
        <AnimatePresence>
          {showUrlInput && status === 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-24 w-full max-w-md z-40 px-6"
            >
              <div className="p-4 rounded-2xl bg-[#111113] border border-[rgba(255,255,255,0.08)] relative">
                <button
                  onClick={() => setShowUrlInput(false)}
                  className="absolute top-2 right-2 p-2 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                  aria-label="Close URL input"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
                <UrlInputForm mode={mode} onAnalysisStart={handleAnalysisStart} onSuccess={handleSuccess} onError={handleError} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── MAIN VIEWS ── */}
        <AnimatePresence mode="wait">
          {/* IDLE / GLOBAL CANVAS */}
          {status === 'idle' && (
            <motion.div
              key="canvas"
              className="absolute inset-0 z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(10px)', scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <GlobalDropCanvas
                mode={mode}
                onAnalysisStart={handleAnalysisStart}
                onSuccess={handleSuccess}
                onError={handleError}
                onUrlInputTrigger={() => setShowUrlInput(true)}
                onDemoTrigger={() => handleStartDemo()}
              />
            </motion.div>
          )}

          {/* SCANNING STATE (Authentic wait) */}
          {isAnalyzing && (
            <motion.div
              key="scanning"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 px-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative w-24 h-24 rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.02)] overflow-hidden">
                <CinematicScanner isScanning={true} />
              </div>
              <div className="space-y-2">
                <motion.p role="status" className="text-[14px] text-[#E4E4E7] font-mono">
                  {status === 'capturing'
                    ? activeDemoPreset
                      ? `Capturing ${activeDemoPreset.targetUrl}…`
                      : 'Capturing the page…'
                    : status === 'uploading'
                      ? 'Preparing screenshot buffer…'
                      : status === 'structuring'
                        ? 'Ranking severity & pin coordinates…'
                        : activeDemoPreset
                          ? 'Running Nielsen + WCAG 2.1 AA pass…'
                          : 'Reviewing the interface…'}
                </motion.p>
                {activeDemoPreset && (
                  <p className="text-[12px] text-[#F6D27A]/85 font-mono">
                    Interactive Demo Mode &middot; Simulated locally (0 API credits used)
                  </p>
                )}
              </div>
              {activeDemoPreset && (
                <button
                  type="button"
                  onClick={() => {
                    clearDemoTimers();
                    applyDemoResult(activeDemoPreset);
                  }}
                  className="text-[12px] font-mono text-[#A1A1AA] hover:text-[#F2C14E] underline underline-offset-4 cursor-pointer transition-colors"
                >
                  Skip scanner
                </button>
              )}
            </motion.div>
          )}

          {/* DONE / REPORT VIEW */}
          {status === 'done' && report && (
            <motion.div
              key="report"
              className="content-container py-12 md:py-16 w-full relative z-30 min-h-screen"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: 'blur(10px)', y: 20 }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Top Toolbar */}
              <motion.div
                className="flex justify-between items-center mb-8 gap-3 flex-wrap"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[#FAFAFA] font-medium text-[14px]">CritiqueAI</span>
                  {activeDemoPreset && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(242,193,78,0.35)] bg-[rgba(242,193,78,0.10)] px-3 py-1 font-mono text-[11px] text-[#F6D27A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2C14E]" aria-hidden="true" />
                      Demo Mode &middot; No Gemini key used
                    </span>
                  )}
                </div>

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 rounded-md border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] text-[13px] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                  aria-label="Start a new critique"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  New critique
                </button>
              </motion.div>

              {/* Sample Preset Switcher inside Demo Mode */}
              {activeDemoPreset && (
                <div
                  role="region"
                  aria-label="Demo scenario switcher"
                  className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111113] p-3.5"
                >
                  <p className="text-[12px] text-[#A1A1AA]">
                    Switch sample screens to explore all audit capabilities without burning API quota:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {DEMO_AUDITS.map((preset) => {
                      const active = preset.id === activeDemoPreset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => applyDemoResult(preset)}
                          aria-pressed={active}
                          className={[
                            'px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer border',
                            active
                              ? 'bg-[#F2C14E] text-[#09090B] border-[#F2C14E]'
                              : 'bg-[rgba(255,255,255,0.03)] text-[#E4E4E7] border-[rgba(255,255,255,0.08)] hover:border-[rgba(242,193,78,0.4)] hover:text-[#F6D27A]',
                          ].join(' ')}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <CritiqueReportView
                report={report}
                imageBase64={imageBase64}
                mimeType={mimeType}
                demoPresetId={activeDemoPreset?.id}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── ACTION MENU (Gear icon for settings) ── */}
        {status === 'idle' && (
          <ActionMenu mode={mode} onModeChange={setMode} disabled={isAnalyzing} />
        )}
      </main>
      {status === 'idle' && <BelowFold />}
    </>
  );
}
