/**
 * lib/screenshot-capture.ts — Playwright URL-to-screenshot capture.
 * User-facing URL capture flow (NOT test tooling — see /e2e for tests).
 * Server-only. Called from app/api/capture/route.ts.
 */

import type { ViewportPreference } from '@/lib/critique-modes';
import { isSafePublicUrl } from '@/lib/url-guard';

export interface CaptureResult {
  imageBase64: string;
  mimeType: 'image/png';
}

export interface CaptureError {
  type: 'load_failure' | 'login_wall' | 'redirect_loop' | 'timeout' | 'invalid_url';
  message: string;
}

const DESKTOP_VIEWPORT = { width: 1280, height: 900 };
const MOBILE_VIEWPORT = { width: 375, height: 812 };
const PAGE_TIMEOUT_MS = 25_000;
const NAVIGATION_TIMEOUT_MS = 20_000;

// Login wall indicators — common patterns across major platforms
const LOGIN_WALL_INDICATORS = [
  'sign in',
  'log in',
  'login',
  'create account',
  'join now',
  'password',
  'authentication required',
  '401',
  '403',
];

export async function captureScreenshot(
  url: string,
  viewport: ViewportPreference,
): Promise<CaptureResult> {
  // Validate URL
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('Invalid protocol');
    }
  } catch {
    const err: CaptureError = {
      type: 'invalid_url',
      message: 'That URL doesn\'t look valid. Make sure it starts with https://',
    };
    throw err;
  }

  if (!(await isSafePublicUrl(parsedUrl))) {
    const err: CaptureError = {
      type: 'invalid_url',
      message: 'Only public web addresses can be captured.',
    };
    throw err;
  }

  // Determine if running in a Linux serverless environment (Vercel / AWS Lambda)
  const isServerless =
    process.platform === 'linux' &&
    Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

  if (!isServerless) {
    // Local dev / non-serverless: use local Playwright
    let localPlaywright: typeof import('playwright-core');
    try {
      localPlaywright = (await import('playwright')) as unknown as typeof import('playwright-core');
    } catch {
      localPlaywright = await import('playwright-core');
    }

    const browser = await localPlaywright.chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
      return await captureWithBrowser(url, viewport, null, browser);
    } finally {
      await browser.close();
    }
  }

  // Serverless Linux (Vercel / AWS Lambda)
  const chromium = (await import('@sparticuz/chromium-min')).default;
  const playwright = await import('playwright-core');

  try {
    await (chromium as unknown as { font: (url: string) => Promise<void> }).font(
      'https://raw.githack.com/googlefonts/noto-fonts/main/hinted/ttf/NotoSans/NotoSans-Regular.ttf',
    );
  } catch {
    // Font preload is optional — continue if it fails
  }

  const executablePath = await chromium.executablePath(
    `https://github.com/Sparticuz/chromium/releases/download/v131.0.1/chromium-v131.0.1-pack.tar`
  );

  const browser = await playwright.chromium.launch({
    args: chromium.args,
    executablePath,
    headless: true,
  });

  try {
    return await captureWithBrowser(url, viewport, null, browser);
  } finally {
    await browser.close();
  }
}

async function captureWithBrowser(
  url: string,
  viewport: ViewportPreference,
  chromiumLauncher: { launch: (opts: object) => Promise<import('playwright-core').Browser> } | null,
  existingBrowser: import('playwright-core').Browser | null,
): Promise<CaptureResult> {
  const viewportSize = viewport === 'mobile' ? MOBILE_VIEWPORT : DESKTOP_VIEWPORT;

  let browser = existingBrowser;
  let launchedByUs = false;
  if (!browser && chromiumLauncher) {
    browser = await chromiumLauncher.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    launchedByUs = true;
  }
  if (!browser) throw new Error('No browser available');

  const page = await browser.newPage();
  page.setDefaultTimeout(PAGE_TIMEOUT_MS);
  page.setDefaultNavigationTimeout(NAVIGATION_TIMEOUT_MS);

  await page.setViewportSize(viewportSize);
  await page.setExtraHTTPHeaders({
    'User-Agent':
      viewport === 'mobile'
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
        : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  // page.route() does not see redirect hops, so every request is also checked
  // here and the screenshot is withheld if any of them went somewhere private.
  const checks: Promise<boolean>[] = [];
  page.on('request', (request) => {
    const target = new URL(request.url());
    if (target.protocol === 'http:' || target.protocol === 'https:') {
      checks.push(isSafePublicUrl(target));
    }
  });
  await page.route('**/*', async (route) => {
    const target = new URL(route.request().url());
    const isWeb = target.protocol === 'http:' || target.protocol === 'https:';
    if (isWeb && !(await isSafePublicUrl(target))) return route.abort('blockedbyclient');
    return route.continue();
  });

  try {
    let response: import('playwright-core').Response | null = null;
    try {
      response = await page.goto(url, {
        waitUntil: 'networkidle',
        timeout: NAVIGATION_TIMEOUT_MS,
      });
    } catch (navErr) {
      const msg = (navErr as Error).message || '';
      // If networkidle times out, check if the page actually loaded DOM content
      if (msg.includes('Timeout') || msg.includes('timeout')) {
        const content = await page.content().catch(() => '');
        if (!content || content.length < 150) {
          throw navErr;
        }
      } else {
        throw navErr;
      }
    }

    const status = response?.status() ?? 0;

    if (status === 401 || status === 403) {
      const err: CaptureError = {
        type: 'login_wall',
        message:
          'That page appears to require login or didn\'t render any content — try a public URL instead.',
      };
      throw err;
    }

    if (status >= 400) {
      const err: CaptureError = {
        type: 'load_failure',
        message: `We couldn't load that page (HTTP ${status}). Check the URL and try again.`,
      };
      throw err;
    }

    // Check for login wall via page content
    const bodyText = await page.evaluate(() => document.body?.innerText?.toLowerCase() ?? '');
    const isLoginWall = LOGIN_WALL_INDICATORS.some(
      (indicator) =>
        bodyText.includes(indicator) &&
        bodyText.length < 2000, // Short page + login keywords = likely a gate
    );

    if (isLoginWall) {
      const err: CaptureError = {
        type: 'login_wall',
        message:
          'That page appears to require login or didn\'t render any content — try a public URL instead.',
      };
      throw err;
    }

    // Wait a bit for JS-rendered content to settle
    await page.waitForTimeout(1500);

    const screenshotBuffer = await page.screenshot({
      type: 'png',
      fullPage: false, // Viewport capture, not full page scroll
    });

    if ((await Promise.all(checks)).includes(false)) {
      const err: CaptureError = {
        type: 'invalid_url',
        message: 'That page reaches a private network address, so it cannot be captured.',
      };
      throw err;
    }

    const imageBase64 = screenshotBuffer.toString('base64');
    return { imageBase64, mimeType: 'image/png' };
  } catch (err) {
    // Re-throw our typed CaptureErrors
    if ((err as CaptureError).type) throw err;

    const error = err as Error;
    if (error.message?.includes('net::ERR') || error.message?.includes('NS_ERROR')) {
      const captureErr: CaptureError = {
        type: 'load_failure',
        message:
          "We couldn't load that page. Check the URL and try again — some sites block automated access.",
      };
      throw captureErr;
    }

    if (error.message?.includes('Timeout') || error.message?.includes('timeout')) {
      const captureErr: CaptureError = {
        type: 'timeout',
        message: 'That page took too long to load. Try again or use a faster-loading URL.',
      };
      throw captureErr;
    }

    throw err;
  } finally {
    await page.close();
    if (launchedByUs && browser) {
      await browser.close();
    }
  }
}
