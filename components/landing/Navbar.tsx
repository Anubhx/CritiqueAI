'use client';

import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenDemo?: () => void;
  showLandingLinks?: boolean;
}

const NAV_LINKS = [
  { label: 'AI INTELLIGENCE', href: '#ai-intelligence' },
  { label: 'ABOUT CRITIQUEAI', href: '#about-critique' },
  { label: 'MISSION INTELLIGENCE', href: '#mission-intelligence' },
];

export function Navbar({ onOpenDemo, showLandingLinks = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#030406]/82 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="content-container flex items-start justify-between py-4 sm:py-5 gap-4">
        {/* Top-left CritiqueAI wordmark + version bracket */}
        <a
          href="#ai-intelligence"
          className="group flex flex-col gap-0.5 focus-visible:outline-none"
        >
          <span className="flex items-center gap-2 font-display-condensed text-[24px] sm:text-[26px] tracking-tight text-[#F3F5F8] group-hover:text-white transition-colors">
            <span className="inline-block h-2 w-2 rounded-full bg-[#5E8BFF] shadow-[0_0_12px_rgba(94,139,255,0.8)]" aria-hidden="true" />
            CRITIQUEAI
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#7C8594]">
            [ V.01.5.N ]
          </span>
        </a>

        {/* Top-right stacked/compact links with diagonal arrows */}
        <nav aria-label="Primary navigation" className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-6">
          {showLandingLinks &&
            NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.1em] text-[#9AA2B0] hover:text-[#F3F5F8] transition-colors py-0.5"
              >
                <span>{item.label}</span>
                <svg className="size-3 text-[#5E8BFF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          {onOpenDemo && (
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5E8BFF]/40 bg-[#5E8BFF]/10 px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-[#E6EDF7] hover:bg-[#5E8BFF]/20 hover:border-[#89A8E8] transition-colors cursor-pointer"
            >
              <span>LIVE DEMO</span>
              <svg className="size-3 text-[#5E8BFF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
