import { lookup } from 'node:dns/promises';

/* The capture route opens user-supplied URLs on the server, so private and
   link-local addresses must never be reachable through it. */
export function isPrivateIp(ip: string): boolean {
  let clean = ip.toLowerCase().trim().replace(/^\[|\]$/g, '');
  const zoneIdx = clean.indexOf('%');
  if (zoneIdx !== -1) clean = clean.slice(0, zoneIdx);

  if (clean.startsWith('::ffff:')) {
    const mapped = clean.slice(7);
    if (mapped.includes('.')) {
      clean = mapped;
    } else {
      const hexParts = mapped.split(':');
      if (hexParts.length === 2) {
        const hi = parseInt(hexParts[0], 16);
        const lo = parseInt(hexParts[1], 16);
        if (!Number.isNaN(hi) && !Number.isNaN(lo)) {
          clean = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
        }
      }
    }
  }

  if (clean.includes(':')) {
    if (
      clean === '::' ||
      clean === '::1' ||
      clean.startsWith('fe80:') ||
      clean.startsWith('fc') ||
      clean.startsWith('fd')
    ) {
      return true;
    }
    return false;
  }

  const ipv4 = clean.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!ipv4) return true;
  const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

export function isAllowedHostString(parsed: URL): boolean {
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) {
    return false;
  }
  if (/^[\d.]+$/.test(host) || host.includes(':')) {
    return !isPrivateIp(host);
  }
  return true;
}

export async function isSafePublicUrl(
  parsed: URL,
  resolver: (hostname: string) => Promise<{ address: string }[]> = h => lookup(h, { all: true })
): Promise<boolean> {
  if (!isAllowedHostString(parsed)) return false;
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');

  if (/^[\d.]+$/.test(host) || host.includes(':')) return true;

  try {
    const addrs = await resolver(host);
    if (!addrs || addrs.length === 0) return false;
    return !addrs.some(a => isPrivateIp(a.address));
  } catch {
    return false;
  }
}
