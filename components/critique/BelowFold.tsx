import Play from '@/components/Play';
import { getAllModes } from '@/lib/critique-modes';

const PINS = [
  { x: 150, y: 58, title: 'Low contrast', note: 'Grey navigation text on white.' },
  { x: 232, y: 200, title: 'Two equal buttons', note: 'Nothing says which to press first.' },
  { x: 452, y: 318, title: 'Small tap target', note: 'The close icon is hard to hit.' },
];

const QUESTIONS = [
  ['What can I give it?', 'A screenshot you drop, pick or paste, or the address of a public web page.'],
  ['Where does my screenshot go?', 'It is sent to Google Gemini for the review. If you create a share link, the image and report are also stored so the link can open them.'],
  ['Can it capture pages behind a login or on my own network?', 'No. Only public pages can be captured. For anything else, take a screenshot and drop it in.'],
  ['Is this a replacement for testing with people?', 'No. It catches common interface problems quickly. It cannot tell you what your users will do.'],
];

const at = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

export function BelowFold() {
  return (
    <div className="bg-black px-6 pb-20 text-[#FAFAFA]">
      <section aria-labelledby="pins-title" className="mx-auto max-w-4xl pt-24">
        <h2 id="pins-title" className="text-3xl font-medium tracking-tight">Problems pinned where they are</h2>
        <Play className="mt-10">
          <div className="grid gap-8 md:grid-cols-[3fr_2fr] md:items-center">
            <svg viewBox="0 0 500 360" className="w-full" role="img" aria-label="An example page with three numbered pins">
              <rect x="1" y="1" width="498" height="358" rx="10" fill="#f4f4f5" />
              <g fill="#d4d4d8">
                <rect x="24" y="24" width="70" height="14" rx="3" />
                <rect x="170" y="52" width="46" height="8" rx="3" />
                <rect x="232" y="52" width="46" height="8" rx="3" />
                <rect x="294" y="52" width="46" height="8" rx="3" />
                <rect x="24" y="260" width="140" height="76" rx="6" />
                <rect x="180" y="260" width="140" height="76" rx="6" />
                <rect x="336" y="260" width="140" height="76" rx="6" />
              </g>
              <g fill="#3f3f46">
                <rect x="24" y="96" width="270" height="22" rx="4" />
                <rect x="24" y="128" width="200" height="22" rx="4" />
                <rect x="24" y="186" width="92" height="30" rx="6" />
                <rect x="126" y="186" width="92" height="30" rx="6" />
              </g>
              <path d="M456 270l8 8m0-8l-8 8" stroke="#52525b" strokeWidth="2" />
              {PINS.map((pin, i) => (
                <g key={pin.title} className="m-pop" style={at(400 + i * 700)}>
                  <circle cx={pin.x} cy={pin.y} r="15" fill="#F2C14E" stroke="#000" strokeWidth="2" />
                  <text x={pin.x} y={pin.y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#000">{i + 1}</text>
                </g>
              ))}
            </svg>
            <ol className="space-y-5">
              {PINS.map((pin, i) => (
                <li key={pin.title} className="m-rise flex gap-4" style={at(600 + i * 700)}>
                  <span className="font-mono text-[#F2C14E]">{i + 1}</span>
                  <span>
                    <span className="block font-medium">{pin.title}</span>
                    <span className="text-sm text-[#A1A1AA]">{pin.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 text-xs text-[#8E8E98]">A drawn example, not a real review.</p>
        </Play>
      </section>

      <section aria-labelledby="modes-title" className="mx-auto max-w-4xl pt-24">
        <h2 id="modes-title" className="text-3xl font-medium tracking-tight">Four ways to look</h2>
        <Play className="mt-8">
          <dl className="border-t border-white/10">
            {getAllModes().map((mode, i) => (
              <div key={mode.mode} className="m-rise grid gap-1 border-b border-white/10 py-5 sm:grid-cols-[14rem_1fr]" style={at(i * 120)}>
                <dt className="font-medium">{mode.label}</dt>
                <dd className="text-[#A1A1AA]">{mode.description.replace(' — ', ': ')}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-[#A1A1AA]">Choose a mode with the settings button before you drop.</p>
        </Play>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-4xl pt-24">
        <h2 id="faq-title" className="mb-4 text-3xl font-medium tracking-tight">Questions people ask</h2>
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} className="border-t border-white/10 last:border-b">
            <summary className="cursor-pointer py-5 font-medium">{question}</summary>
            <p className="max-w-[62ch] pb-5 text-[#A1A1AA]">{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
