'use client';

/**
 * page.tsx — CritiqueAI
 *
 * Orchestrates the kinetic swirling particle vortex landing page, narrative sequence,
 * glowing 3-column capability grid, innovation marquee, and the interactive
 * CritiqueAI Audit Studio + zero-API-key Recruiter Demo Mode.
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import { ParticleVortexCanvas } from '@/components/landing/ParticleVortexCanvas';
import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { NarrativeSection } from '@/components/landing/NarrativeSection';
import { CapabilityCards } from '@/components/landing/CapabilityCards';
import { InnovationMarquee } from '@/components/landing/InnovationMarquee';

import { GlobalDropCanvas } from '@/components/critique/GlobalDropCanvas';
import { UrlInputForm } from '@/components/critique/UrlInputForm';
import { ActionMenu } from '@/components/critique/ActionMenu';
import { CritiqueReportView } from '@/components/critique/CritiqueReport';
import { CinematicScanner } from '@/components/motion';
import { BelowFold } from '@/components/critique/BelowFold';
import {
  DEMO_AUDITS,
  getDemoPresetById,
  getDemoPresetByMode,
  type DemoAuditPreset,
} from '@/lib/demo-audits';
import type { CritiqueMode, CritiqueReport, CritiqueStatus } from '@/types/critique';

export default function HomePage() {
  const [mode, setMode] = useState<CritiqueMode>('full_audit');
  const [status, setStatus] = useState<CritiqueStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<CritiqueReport | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('image/png');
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

  const scrollToWorkspace = useCallback(() => {
    const el = document.getElementById('demo-workspace');
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  }, [reduced]);

  const applyDemoResult = useCallback((preset: DemoAuditPreset) => {
    setActiveDemoPreset(preset);
    setMode(preset.report.mode);
    setReport(preset.report);
    setImageBase64(preset.imagePath);
    setMimeType(preset.mimeType);
    setStatus('done');
    setShowUrlInput(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleAnalysisStart = useCallback(
    (s: CritiqueStatus) => {
      clearDemoTimers();
      setActiveDemoPreset(null);
      setStatus(s);
      setError(null);
      setReport(null);
    },
    [clearDemoTimers],
  );

  const handleSuccess = useCallback((incoming: unknown, img: string, mime: string) => {
    setActiveDemoPreset(null);
    setReport(incoming as CritiqueReport);
    setImageBase64(img);
    setMimeType(mime);
    setStatus('done');
    setShowUrlInput(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleError = useCallback(
    (msg: string) => {
      clearDemoTimers();
      setError(msg);
      setStatus('error');
    },
    [clearDemoTimers],
  );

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

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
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

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const demoParam = new URLSearchParams(window.location.search).get('demo');
    if (demoParam) {
      applyDemoResult(getDemoPresetById(demoParam));
    }
  }, [applyDemoResult]);

  return (
    <div className="relative min-h-screen bg-[#030406] text-[#F3F5F8] overflow-x-hidden">
      <ParticleVortexCanvas dimmed={status === 'done'} />
      <Navbar
        showLandingLinks={status === 'idle' || status === 'error'}
        onOpenDemo={status === 'idle' || status === 'error' ? () => handleStartDemo() : undefined}
      />

      {/* Global Error Toast */}
      <AnimatePresence>
        {status === 'error' && error && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-20 left-1/2 z-50 px-5 py-3 rounded-xl bg-[#2A1416] border border-[rgba(239,68,68,0.28)] shadow-xl"
          >
            <p className="text-[14px] text-[#FCA5A5] font-medium flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Switching */}
      <AnimatePresence mode="wait">
        {isAnalyzing && (
          <motion.main
            key="scanning"
            className="relative z-20 flex min-h-screen flex-col items-center justify-center gap-6 px-4 pt-20 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-28 h-28 rounded-2xl border border-[#5E8BFF]/35 bg-[#090B0F]/85 backdrop-blur-md overflow-hidden shadow-[0_0_40px_rgba(94,139,255,0.22)]">
              <CinematicScanner isScanning={true} />
            </div>
            <div className="space-y-2">
              <motion.p role="status" className="text-[14px] text-[#F3F5F8] font-mono">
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
                <p className="text-[12px] text-[#89A8E8] font-mono">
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
                className="text-[12px] font-mono text-[#9AA2B0] hover:text-[#5E8BFF] underline underline-offset-4 cursor-pointer transition-colors"
              >
                Skip scanner
              </button>
            )}
          </motion.main>
        )}

        {status === 'done' && report && (
          <motion.main
            key="report"
            className="content-container pt-28 pb-20 w-full relative z-20 min-h-screen"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: 'blur(10px)', y: 20 }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Top Toolbar */}
            <motion.div
              className="flex justify-between items-center mb-8 gap-3 flex-wrap"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#7C8594]">
                  [ REPORT ENGINE ]
                </span>
                {activeDemoPreset && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(94,139,255,0.42)] bg-[rgba(94,139,255,0.12)] px-3 py-1 font-mono text-[11px] text-[#E6EDF7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5E8BFF]" aria-hidden="true" />
                    Demo Mode &middot; No Gemini key used
                  </span>
                )}
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.12] bg-[#090B0F] hover:border-[#5E8BFF]/55 text-[13px] text-[#9AA2B0] hover:text-[#F3F5F8] transition-colors cursor-pointer"
                aria-label="Start a new critique"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back to landing &amp; studio
              </button>
            </motion.div>

            {/* Sample Preset Switcher inside Demo Mode */}
            {activeDemoPreset && (
              <div
                role="region"
                aria-label="Demo scenario switcher"
                className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#090B0F]/90 p-3.5 backdrop-blur-sm"
              >
                <p className="text-[12px] text-[#9AA2B0]">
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
                            ? 'bg-[#5E8BFF] text-[#030406] border-[#5E8BFF] font-semibold'
                            : 'bg-[#0F131B] text-[#E6EDF7] border-white/[0.08] hover:border-[#5E8BFF]/45 hover:text-[#89A8E8]',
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
          </motion.main>
        )}

        {(status === 'idle' || status === 'error') && (
          <motion.main
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10"
          >
            <HeroSection
              onBuildClick={scrollToWorkspace}
              onWatchDemoClick={() => handleStartDemo()}
            />

            <NarrativeSection />

            <CapabilityCards />

            {/* Live Audit Studio + Recruiter Demo Trigger */}
            <section
              id="demo-workspace"
              aria-labelledby="workspace-heading"
              className="relative z-10 py-16 sm:py-24"
            >
              <div className="content-container">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594]">
                      [ INTERACTIVE PRODUCT ]
                    </p>
                    <h2 id="workspace-heading" className="mt-2 font-display-condensed text-[clamp(30px,4vw,46px)] text-[#F3F5F8]">
                      TEST YOUR INTERFACE IN REAL TIME
                    </h2>
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#89A8E8]">
                    DRAG &middot; PASTE URL &middot; OR RUN DEMO
                  </p>
                </div>

                <div className="relative">
                  <GlobalDropCanvas
                    mode={mode}
                    onAnalysisStart={handleAnalysisStart}
                    onSuccess={handleSuccess}
                    onError={handleError}
                    onUrlInputTrigger={() => setShowUrlInput((v) => !v)}
                    onDemoTrigger={() => handleStartDemo()}
                  />

                  <AnimatePresence>
                    {showUrlInput && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        className="mt-4 mx-auto w-full max-w-lg"
                      >
                        <div className="p-4 rounded-2xl bg-[#090B0F] border border-[#5E8BFF]/35 relative shadow-[0_16px_40px_rgba(0,0,0,0.75)]">
                          <button
                            onClick={() => setShowUrlInput(false)}
                            className="absolute top-2.5 right-2.5 p-2 text-[#7C8594] hover:text-[#F3F5F8] transition-colors cursor-pointer"
                            aria-label="Close URL input"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                          <UrlInputForm
                            mode={mode}
                            onAnalysisStart={handleAnalysisStart}
                            onSuccess={handleSuccess}
                            onError={handleError}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </section>

            <InnovationMarquee onSeeProjectsClick={scrollToWorkspace} />

            <BelowFold />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Audit mode switcher floating control */}
      {(status === 'idle' || status === 'error') && (
        <ActionMenu mode={mode} onModeChange={setMode} disabled={isAnalyzing} />
      )}
    </div>
  );
}
