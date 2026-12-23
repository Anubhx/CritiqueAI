import type { CritiqueMode, CritiqueReport } from '@/types/critique';

export interface DemoAuditPreset {
  id: 'saas-landing' | 'accessibility-dashboard' | 'mobile-checkout';
  label: string;
  targetUrl: string;
  imagePath: string;
  mimeType: string;
  report: CritiqueReport;
}

export const DEMO_AUDITS: DemoAuditPreset[] = [
  {
    id: 'saas-landing',
    label: 'SaaS Hero · Full Audit',
    targetUrl: 'https://acmecorp-demo.example/landing',
    imagePath: '/audits/homepage-audit-screen.png',
    mimeType: 'image/png',
    report: {
      overall_score: 76,
      mode: 'full_audit',
      summary:
        'Clean typographic proportions above the fold, undermined by competing CTA button priority, muted navigation links, and undersized touch icons.',
      issues: [
        {
          id: 'demo-saas-1',
          category: 'accessibility',
          heuristic: 'WCAG 2.1 AA Contrast (1.4.3)',
          severity: 'critical',
          title: 'Top navigation links fall below 4.5:1 contrast',
          what: 'Muted zinc navigation items sit over a bright grey header band with insufficient luminance separation.',
          why: 'Low-vision users and laptop displays in daylight lose primary route legibility.',
          fix: 'Darken label ink to #18181B on light surfaces (or raise to #FAFAFA on dark obsidian) to clear 7.1:1.',
          location_hint: 'top right header navigation',
        },
        {
          id: 'demo-saas-2',
          category: 'heuristic',
          heuristic: 'Consistency and Standards',
          severity: 'major',
          title: 'Secondary action visually competes with primary CTA',
          what: 'Adjacent "Get started" and "View features" buttons use almost identical padding and visual gravity.',
          why: 'Dual high-weight buttons trigger decision friction before users scan the value proposition.',
          fix: 'Use a solid high-contrast fill exclusively on "Get started" and convert secondary actions to borderless text links.',
          location_hint: 'middle left hero actions',
        },
        {
          id: 'demo-saas-3',
          category: 'visual',
          heuristic: 'Gestalt Figure-Ground Proximity',
          severity: 'minor',
          title: 'Preview wireframe card lacks internal focal anchor',
          what: 'Right-hand product preview box blends into the neutral canvas without an elevated border or metric anchor.',
          why: 'The user’s eye drifts past the product demonstration before reading the supporting copy.',
          fix: 'Add a 1px crisp border and lead with a single annotated metric card.',
          location_hint: 'middle right hero preview',
        },
        {
          id: 'demo-saas-4',
          category: 'mobile',
          heuristic: 'WCAG Target Size (2.5.8)',
          severity: 'major',
          title: 'Card close affordance is under 44x44px target size',
          what: 'Dismiss trigger uses a tight icon bounding box near the bottom card edge.',
          why: 'Increases accidental adjacent taps on mobile viewports.',
          fix: 'Expand padding (`min-w-[44px] min-h-[44px]`) while keeping the 16px vector centered.',
          location_hint: 'bottom right dismiss icon',
        },
      ],
      strengths: [
        'Clear headline-to-subcopy hierarchy keeps reading flow under 3 seconds.',
        'Focused single-column layout above the fold avoids navigation bloat.',
      ],
      priority_fix:
        'Differentiate primary vs. secondary hero CTA weight and bump top-bar navigation contrast to pass 4.5:1 WCAG AA.',
    },
  },
  {
    id: 'accessibility-dashboard',
    label: 'A11y Audit · Fintech Panel',
    targetUrl: 'https://fintech-console.example/overview',
    imagePath: '/audits/accessibility-findings.png',
    mimeType: 'image/png',
    report: {
      overall_score: 64,
      mode: 'accessibility_only',
      summary:
        'Dense telemetry dashboard communicates status cleanly to sighted users, but relies on color alone in alerts and misses visible keyboard focus states.',
      issues: [
        {
          id: 'demo-a11y-1',
          category: 'accessibility',
          heuristic: 'WCAG 1.4.1 Use of Color',
          severity: 'critical',
          title: 'Pipeline alert indicators encode status using color alone',
          what: 'Green and red dots distinguish passing vs. degraded services with no icon shape or text label.',
          why: 'Protanopia/deuteranopia readers and screen-reader users cannot differentiate states reliably.',
          fix: 'Pair each dot with a distinct shape glyph (`CheckCircle` / `AlertTriangle`) and concise text token.',
          location_hint: 'top left status column',
        },
        {
          id: 'demo-a11y-2',
          category: 'accessibility',
          heuristic: 'WCAG 2.4.7 Focus Visible',
          severity: 'critical',
          title: 'Interactive table rows suppress keyboard focus outline',
          what: '`outline: none` is applied globally on clickable ledger rows without a replacement focus ring.',
          why: 'Keyboard-only navigation becomes invisible across multi-column tables.',
          fix: 'Apply `:focus-visible { outline: 2px solid #F2C14E; outline-offset: 2px; }`.',
          location_hint: 'middle center ledger table',
        },
        {
          id: 'demo-a11y-3',
          category: 'visual',
          heuristic: 'Reading Order & Heading Semantics',
          severity: 'major',
          title: 'KPI labels use <div className="text-xs"> instead of landmarks',
          what: 'Card headers skip `h2`/`h3` hierarchy and lack `tabular-nums` alignment.',
          why: 'Screen reader rotor jumps bypass key financial totals.',
          fix: 'Promote section headers to `<h2>` and enforce `font-variant-numeric: tabular-nums`.',
          location_hint: 'bottom left summary panel',
        },
      ],
      strengths: [
        'Generous row height in the main table prevents vertical crowding.',
        'Consistent currency formatting across KPI tiles.',
      ],
      priority_fix:
        'Add non-color status badges + restore high-contrast `:focus-visible` rings across all table controls.',
    },
  },
  {
    id: 'mobile-checkout',
    label: 'Mobile UX · Checkout Flow',
    targetUrl: 'https://shop-mobile.example/cart',
    imagePath: '/audits/heuristic-review.png',
    mimeType: 'image/png',
    report: {
      overall_score: 82,
      mode: 'mobile_ux',
      summary:
        'Strong linear step progression on mobile screens, with two high-impact improvements around thumb-zone CTA placement and inline error recovery.',
      issues: [
        {
          id: 'demo-mob-1',
          category: 'mobile',
          heuristic: 'Thumb-Zone Ergonomics',
          severity: 'major',
          title: 'Primary checkout submit lives at top-right scroll area',
          what: 'On 375px viewports, the Confirm CTA sits out of comfortable one-handed thumb reach.',
          why: 'Forces hand repositioning right at the highest-intent conversion moment.',
          fix: 'Pin the primary action inside a `sticky bottom-0 pb-[env(safe-area-inset-bottom)]` bar.',
          location_hint: 'bottom center sticky bar',
        },
        {
          id: 'demo-mob-2',
          category: 'heuristic',
          heuristic: 'Help Users Recognize & Recover from Errors',
          severity: 'major',
          title: 'Promo code validation clears user input on failure',
          what: 'Submitting an expired code wipes the field and only flashes a generic top toast.',
          why: 'Users lose context and must re-type long promo strings on touch keyboards.',
          fix: 'Preserve input text and anchor inline `role="alert"` guidance directly beneath the field.',
          location_hint: 'middle left promo input',
        },
        {
          id: 'demo-mob-3',
          category: 'visual',
          heuristic: 'Aesthetic and Minimalist Design',
          severity: 'suggestion',
          title: 'Collapse secondary tax breakdown behind disclosure',
          what: 'Four stacked fee lines push the total payable line below the initial fold.',
          why: 'Reduces glanceability when reviewing order totals quickly.',
          fix: 'Show Subtotal + Total upfront and tuck line-item duties inside an expandable `<details>` row.',
          location_hint: 'middle right summary card',
        },
      ],
      strengths: [
        'Input fields specify `inputMode="numeric"` and large 48px touch heights.',
        'Order summary stays crisp with zero horizontal scroll overflow.',
      ],
      priority_fix:
        'Dock the primary checkout CTA within the bottom safe-area thumb zone and keep failed promo inputs intact.',
    },
  },
];

export function getDemoPresetByMode(mode: CritiqueMode): DemoAuditPreset {
  if (mode === 'accessibility_only') return DEMO_AUDITS[1];
  if (mode === 'mobile_ux') return DEMO_AUDITS[2];
  return DEMO_AUDITS[0];
}

export function getDemoPresetById(id: string | null): DemoAuditPreset {
  return DEMO_AUDITS.find((preset) => preset.id === id) ?? DEMO_AUDITS[0];
}
