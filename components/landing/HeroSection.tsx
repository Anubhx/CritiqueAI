'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface HeroSectionProps {
  onBuildClick: () => void;
  onWatchDemoClick: () => void;
}

export function HeroSection({ onBuildClick, onWatchDemoClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -38]);
  const rightY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 24]);

  return (
    <section
      id="ai-intelligence"
      ref={sectionRef}
      data-enter
      className="relative z-10 min-h-[88vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="content-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left column: Eyebrow + Condensed Display Headline */}
          <motion.div
            style={{ y: leftY }}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594] mb-4">
              [ UX &amp; ACCESSIBILITY INTELLIGENCE ]
            </p>

            <h1 className="font-display-condensed text-[clamp(48px,7.2vw,88px)] leading-[0.95] text-[#F3F5F8] tracking-[-0.015em]">
              <span className="block">WHERE RAW SCREENS</span>
              <span className="block">
                <span className="text-[#89A8E8] inline-block mr-2.5" aria-hidden="true">
                  &#10022;
                </span>
                BECOME ACTIONABLE
              </span>
              <span className="block text-[#8E96A4]">DESIGN CLARITY</span>
            </h1>
          </motion.div>

          {/* Right column: Index markers + copy + corner-bracketed action */}
          <motion.div
            style={{ y: rightY }}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pb-2"
          >
            <div className="rounded-xl border border-white/[0.08] bg-[#090B0F]/75 backdrop-blur-sm p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#7C8594] mb-4">
                <span>(A)</span>
                <span className="tabular-nums">[ 001 / 003 ]</span>
              </div>

              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9AA2B0] mb-6">
                CritiqueAI pairs headless Playwright screen capture with multimodal Gemini Vision
                so product teams catch contrast, hierarchy, and usability issues in seconds.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {/* Corner-bracketed CTA button */}
                <button
                  type="button"
                  onClick={onBuildClick}
                  className="group relative inline-flex items-center justify-center px-5 py-2.5 font-mono text-[12px] tracking-[0.12em] uppercase text-[#F3F5F8] bg-[#0F131B] border border-white/[0.10] hover:border-[#5E8BFF]/60 hover:bg-[#5E8BFF]/12 transition-all duration-200 cursor-pointer"
                >
                  {/* 4 corner L-brackets */}
                  <span className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t border-l border-[#89A8E8] group-hover:border-[#5E8BFF] transition-colors" />
                  <span className="pointer-events-none absolute -top-px -right-px h-2 w-2 border-t border-r border-[#89A8E8] group-hover:border-[#5E8BFF] transition-colors" />
                  <span className="pointer-events-none absolute -bottom-px -left-px h-2 w-2 border-b border-l border-[#89A8E8] group-hover:border-[#5E8BFF] transition-colors" />
                  <span className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b border-r border-[#89A8E8] group-hover:border-[#5E8BFF] transition-colors" />
                  LAUNCH AUDIT STUDIO
                </button>

                <button
                  type="button"
                  onClick={onWatchDemoClick}
                  className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] text-[#89A8E8] hover:text-[#E6EDF7] underline underline-offset-4 decoration-[#5E8BFF]/40 hover:decoration-[#E6EDF7] transition-colors cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5E8BFF]" aria-hidden="true" />
                  Run Interactive Demo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
