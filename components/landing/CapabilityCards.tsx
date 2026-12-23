'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

interface CapabilityItem {
  tag: string;
  title: string;
  description: string;
  kind: 'capture' | 'pattern' | 'action';
}

const CAPABILITIES: CapabilityItem[] = [
  {
    tag: '[ 01 / INGESTION ]',
    title: 'URL & Screen Capture',
    description:
      'Playwright Chromium renders public web pages at desktop or mobile viewports, alongside drag-and-drop and ⌘V paste.',
    kind: 'capture',
  },
  {
    tag: '[ 02 / EVALUATION ]',
    title: 'Heuristic & A11y Engine',
    description:
      'Scores contrast ratios, 44px tap targets, Nielsen heuristics, and visual hierarchy across Quick Scan, Full Audit, A11y, and Mobile UX.',
    kind: 'pattern',
  },
  {
    tag: '[ 03 / REMEDIATION ]',
    title: 'Pinned Fixes & Export',
    description:
      'Generates numbered screenshot markers, severity-ranked fix cards, one-click Markdown export, and shareable report links.',
    kind: 'action',
  },
];

function CapabilityEmblem({ kind, reduced }: { kind: CapabilityItem['kind']; reduced: boolean }) {
  if (kind === 'capture') {
    return (
      <motion.div
        animate={reduced ? undefined : { y: [-3, 3, -3], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 4.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        className="relative flex h-24 w-24 items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full blur-2xl"
          style={{ background: 'radial-gradient(circle, rgba(94,139,255,0.42), transparent 70%)' }}
        />
        <svg viewBox="0 0 64 64" className="relative h-16 w-16 drop-shadow-[0_0_16px_rgba(94,139,255,0.55)]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="critique-cursor-grad" x1="12" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6EDF7" />
              <stop offset="52%" stopColor="#89A8E8" />
              <stop offset="100%" stopColor="#5E8BFF" />
            </linearGradient>
          </defs>
          <path
            d="M16 10L50 28L33 34L27 51L16 10Z"
            fill="url(#critique-cursor-grad)"
            stroke="#E6EDF7"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="48" r="4" stroke="#89A8E8" strokeWidth="1.5" opacity="0.85" />
        </svg>
      </motion.div>
    );
  }

  if (kind === 'pattern') {
    return (
      <motion.div
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        className="relative flex h-24 w-24 items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full blur-2xl"
          style={{ background: 'radial-gradient(circle, rgba(137,168,232,0.42), transparent 70%)' }}
        />
        <svg viewBox="0 0 64 64" className="relative h-16 w-16 drop-shadow-[0_0_18px_rgba(94,139,255,0.5)]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="critique-star-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6EDF7" />
              <stop offset="60%" stopColor="#5E8BFF" />
              <stop offset="100%" stopColor="#3861D6" />
            </linearGradient>
          </defs>
          <path
            d="M32 6L37.5 22.5L54 20L42 32L54 44L37.5 41.5L32 58L26.5 41.5L10 44L22 32L10 20L26.5 22.5L32 6Z"
            fill="url(#critique-star-grad)"
            stroke="#E6EDF7"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="#030406" stroke="#E6EDF7" strokeWidth="1.5" />
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div
      animate={reduced ? undefined : { y: [-2, 3, -2], scale: [1, 1.04, 1] }}
      transition={{ duration: 3.4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      className="relative flex h-24 w-24 items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: 'radial-gradient(circle, rgba(94,139,255,0.45), transparent 70%)' }}
      />
      <svg viewBox="0 0 64 64" className="relative h-16 w-16 drop-shadow-[0_0_18px_rgba(94,139,255,0.6)]" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="critique-bolt-grad" x1="20" y1="8" x2="44" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6EDF7" />
            <stop offset="50%" stopColor="#89A8E8" />
            <stop offset="100%" stopColor="#5E8BFF" />
          </linearGradient>
        </defs>
        <path
          d="M36 8L16 35H30L26 56L48 27H34L36 8Z"
          fill="url(#critique-bolt-grad)"
          stroke="#E6EDF7"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

function GlowCard({ item, index, reduced }: { item: CapabilityItem; index: number; reduced: boolean }) {
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 35,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  return (
    <motion.article
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduced ? undefined : { y: -3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090B0F] p-6 sm:p-7 transition-colors duration-200 hover:border-[#5E8BFF]/45"
      style={{ boxShadow: 'var(--shadow-card, 0 8px 30px rgba(0,0,0,0.6))' }}
    >
      {/* Pointer-tracking ambient cobalt spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0.45,
          background: `radial-gradient(circle 220px at ${pointer.x}% ${pointer.y}%, rgba(94,139,255,0.16), transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#7C8594]">
        <span>{item.tag}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#5E8BFF]/70 group-hover:bg-[#5E8BFF] transition-colors" />
      </div>

      <div className="relative z-10 my-8 flex items-center justify-center">
        <CapabilityEmblem kind={item.kind} reduced={reduced} />
      </div>

      <div className="relative z-10">
        <h3 className="text-[20px] font-semibold tracking-tight text-[#F3F5F8] group-hover:text-white">
          {item.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#9AA2B0]">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export function CapabilityCards() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      id="mission-intelligence"
      aria-labelledby="capabilities-heading"
      className="relative z-10 py-16 sm:py-24"
    >
      <div className="content-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594]">
              [ 3-STAGE AUDIT PIPELINE ]
            </p>
            <h2 id="capabilities-heading" className="mt-2 font-display-condensed text-[clamp(30px,4vw,46px)] text-[#F3F5F8]">
              FROM CAPTURE TO VERIFIED FIXES
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#7C8594] tabular-nums">
            [ 003 / 003 ]
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAPABILITIES.map((item, idx) => (
            <GlowCard key={item.title} item={item} index={idx} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
