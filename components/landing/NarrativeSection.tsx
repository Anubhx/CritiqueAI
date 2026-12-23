'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function NarrativeSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about-critique"
      aria-labelledby="narrative-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594]"
          >
            <p>[ 002 / 003 ]</p>
            <p className="mt-2 text-[#89A8E8]">[ COGNITIVE TELEMETRY ]</p>
          </motion.div>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 max-w-2xl"
          >
            <h2
              id="narrative-heading"
              className="text-[clamp(24px,3.2vw,38px)] font-medium leading-[1.2] tracking-[-0.02em] text-[#F3F5F8]"
            >
              Our technology analyzes subtle data cues, emotional patterns, and visual energy
              signatures to generate a personalized reading just for you.
            </h2>

            <p className="mt-6 text-[15px] leading-relaxed text-[#9AA2B0] max-w-[60ch]">
              Every screen capture, DOM frame, and contrast vector passes through a multi-stage
              evaluation model calibrated on Nielsen heuristics, WCAG 2.1 AA thresholds, and
              Gestalt grouping — converting raw layout friction into ranked engineering fixes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
