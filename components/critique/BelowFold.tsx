import Play from '@/components/Play';
import { getAllModes } from '@/lib/critique-modes';

const PINS = [
  { x: 150, y: 58, title: 'Low contrast', note: 'Grey navigation text on white.' },
  { x: 232, y: 200, title: 'Two equal buttons', note: 'Nothing says which to press first.' },
  { x: 452, y: 318, title: 'Small tap target', note: 'The close icon is hard to hit.' },
];

const QUESTIONS = [
  ['What can I give it?', 'A screenshot you drop, pick or paste, or the address of a public web page.'],
  ['Where does my screenshot go?', 'It is sent to Google Gemini for the review. In Interactive Demo Mode, zero API calls are made and sample fixtures run locally.'],
  ['Can it capture pages behind a login or on my own network?', 'No. Only public pages can be captured. For anything else, take a screenshot and drop it in.'],
  ['Is this a replacement for testing with people?', 'No. It catches common interface problems quickly. It cannot tell you what your users will do.'],
];

const at = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

export function BelowFold() {
  return (
    <div className="relative z-10 border-t border-white/[0.06] px-4 md:px-10 pb-20 text-[#F3F5F8]">
      <section aria-labelledby="pins-title" className="mx-auto max-w-5xl pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594] mb-2">
          [ SPATIAL DIAGNOSTICS ]
        </p>
        <h2 id="pins-title" className="font-display-vexon text-[clamp(28px,3.6vw,42px)] text-[#F3F5F8]">
          PROBLEMS PINNED WHERE THEY ARE
        </h2>
        <Play className="mt-8 rounded-2xl border border-white/[0.08] bg-[#090B0F]/80 p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[3fr_2fr] md:items-center">
            <svg viewBox="0 0 500 360" className="w-full" role="img" aria-label="An example page with three numbered pins">
              <rect x="1" y="1" width="498" height="358" rx="10" fill="#E6EDF7" />
              <g fill="#B8C5D6">
                <rect x="24" y="24" width="70" height="14" rx="3" />
                <rect x="170" y="52" width="46" height="8" rx="3" />
                <rect x="232" y="52" width="46" height="8" rx="3" />
                <rect x="294" y="52" width="46" height="8" rx="3" />
                <rect x="24" y="260" width="140" height="76" rx="6" />
                <rect x="180" y="260" width="140" height="76" rx="6" />
                <rect x="336" y="260" width="140" height="76" rx="6" />
              </g>
              <g fill="#1E2433">
                <rect x="24" y="96" width="270" height="22" rx="4" />
                <rect x="24" y="128" width="200" height="22" rx="4" />
                <rect x="24" y="186" width="92" height="30" rx="6" />
                <rect x="126" y="186" width="92" height="30" rx="6" />
              </g>
              <path d="M456 270l8 8m0-8l-8 8" stroke="#384152" strokeWidth="2" />
              {PINS.map((pin, i) => (
                <g key={pin.title} className="m-pop" style={at(400 + i * 700)}>
                  <circle cx={pin.x} cy={pin.y} r="15" fill="#5E8BFF" stroke="#030406" strokeWidth="2" />
                  <text x={pin.x} y={pin.y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#030406">{i + 1}</text>
                </g>
              ))}
            </svg>
            <ol className="space-y-5">
              {PINS.map((pin, i) => (
                <li key={pin.title} className="m-rise flex gap-4" style={at(600 + i * 700)}>
                  <span className="font-mono text-[#5E8BFF]">{i + 1}</span>
                  <span>
                    <span className="block font-medium text-[#F3F5F8]">{pin.title}</span>
                    <span className="text-sm text-[#9AA2B0]">{pin.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 text-xs text-[#7C8594]">A drawn example, not a real review.</p>
        </Play>
      </section>

      <section aria-labelledby="modes-title" className="mx-auto max-w-5xl pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594] mb-2">
          [ EVALUATION MODES ]
        </p>
        <h2 id="modes-title" className="font-display-vexon text-[clamp(28px,3.6vw,42px)] text-[#F3F5F8]">
          FOUR WAYS TO LOOK
        </h2>
        <Play className="mt-6">
          <dl className="border-t border-white/10">
            {getAllModes().map((mode, i) => (
              <div key={mode.mode} className="m-rise grid gap-1 border-b border-white/10 py-5 sm:grid-cols-[14rem_1fr]" style={at(i * 120)}>
                <dt className="font-medium text-[#E6EDF7]">{mode.label}</dt>
                <dd className="text-[#9AA2B0]">{mode.description.replace(' — ', ': ')}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-[#7C8594]">Choose a mode with the settings button before you drop.</p>
        </Play>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-5xl pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7C8594] mb-2">
          [ DOCUMENTATION ]
        </p>
        <h2 id="faq-title" className="mb-4 font-display-vexon text-[clamp(28px,3.6vw,42px)] text-[#F3F5F8]">
          QUESTIONS PEOPLE ASK
        </h2>
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} className="border-t border-white/10 last:border-b">
            <summary className="cursor-pointer py-5 font-medium text-[#F3F5F8] hover:text-[#89A8E8] transition-colors">{question}</summary>
            <p className="max-w-[62ch] pb-5 text-[#9AA2B0]">{answer}</p>
          </details>
        ))}
      </section>

      <footer className="mx-auto mt-20 flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 font-mono text-[11px] text-[#7C8594]">
        <span>VEXON &times; CRITIQUEAI [ V.01.5.N ]</span>
        <span>HEURISTICS &middot; WCAG 2.1 AA &middot; GESTALT INTELLIGENCE</span>
      </footer>
    </div>
  );
}
