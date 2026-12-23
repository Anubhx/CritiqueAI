'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface InnovationMarqueeProps {
  onSeeProjectsClick: () => void;
}

const STANDARDS = [
  'Nielsen 10 Heuristics',
  'WCAG 2.1 AA',
  'Gestalt Hierarchy',
  'Next.js 14',
  'Playwright Capture',
  'Gemini Vision',
  'Supabase Storage',
  'Tailwind CSS',
];

export function InnovationMarquee({ onSeeProjectsClick }: InnovationMarqueeProps) {
  const reduced = useReducedMotion();
  const loopItems = [...STANDARDS, ...STANDARDS];

  return (
    <section
      aria-labelledby="innovation-heading"
      className="relative z-10 border-t border-white/[0.08] py-20 sm:py-28"
    >
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 flex items-start gap-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#7C8594]"
          >
            <svg className="size-3.5 text-[#5E8BFF] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
            <span>GROUNDED IN STANDARDS &amp; REAL STACK</span>
          </motion.div>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h2
              id="innovation-heading"
              className="font-display-condensed text-[clamp(42px,6.4vw,80px)] leading-[0.95] text-[#F3F5F8]"
            >
              <span className="block">AUDITS BUILT FOR</span>
              <span className="block text-[#8E96A4]">
                SHIPPING TEAMS{' '}
                <span className="text-[#5E8BFF]" aria-hidden="true">
                  &#10022;
                </span>
              </span>
            </h2>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#9AA2B0] max-w-[46ch]">
                Run Quick Scan, Full Audit, Accessibility Only, or Mobile UX checks with
                instant Markdown output and persistent Supabase share links.
              </p>

              <button
                type="button"
                onClick={onSeeProjectsClick}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.14] bg-[#090B0F] px-5 py-2.5 font-mono text-[12px] tracking-[0.12em] uppercase text-[#F3F5F8] hover:border-[#5E8BFF] hover:bg-[#5E8BFF]/15 transition-all cursor-pointer"
              >
                <span>OPEN AUDIT STUDIO</span>
                <svg className="size-3.5 text-[#89A8E8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Continuous horizontal marquee */}
        <div
          aria-label="Standards and core infrastructure powering CritiqueAI"
          className="relative mt-16 overflow-hidden border-y border-white/[0.06] py-5"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#030406] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#030406] to-transparent" />

          <div
            className={[
              'flex w-max items-center gap-12 sm:gap-16',
              !reduced ? 'animate-brand-marquee hover:[animation-play-state:paused]' : 'flex-wrap justify-center w-full',
            ].join(' ')}
          >
            {(reduced ? STANDARDS : loopItems).map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="font-mono text-[13px] tracking-[0.2em] uppercase text-[#7C8594] hover:text-[#F3F5F8] transition-colors select-none cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
