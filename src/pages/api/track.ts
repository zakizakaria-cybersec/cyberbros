import type { APIRoute } from 'astro';
import { verifyOrigin } from '../../lib/security';

/**
 * First-party, cookieless event tracking.
 *
 * Events are written to a Cloudflare Workers Analytics Engine dataset
 * (binding `EVENTS`, see wrangler.jsonc). No cookies, no IP address and no
 * personal data are stored: only the event name, a few short labels and the
 * page path. If the binding is not configured (e.g. local dev), events are
 * accepted and dropped.
 *
 * Query in Cloudflare: Account → Workers & Pages → Analytics Engine, or the
 * SQL API, e.g.
 *   SELECT blob1 AS event, blob2 AS label, blob3 AS location, SUM(_sample_interval) AS n
 *   FROM cyberbros_events WHERE timestamp > NOW() - INTERVAL '7' DAY
 *   GROUP BY event, label, location ORDER BY n DESC
 */

interface AnalyticsEngineDataset {
  writeDataPoint(point: { blobs?: string[]; doubles?: number[]; indexes?: string[] }): void;
}

interface Env {
  EVENTS?: AnalyticsEngineDataset;
}

const ALLOWED_ORIGINS = [
  'https://cyberbrosecurity.work',
  'https://www.cyberbrosecurity.work',
  'http://localhost:4321',
  'http://localhost:4399',
  'http://localhost:3000',
];

const ALLOWED_EVENTS = new Set([
  'cta_click',
  'whatsapp_click',
  'form_start',
  'form_submit',
  'form_error',
  'scam_check_complete',
]);

const clean = (v: unknown, max = 80) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').slice(0, max) : '';

export const POST: APIRoute = async ({ request, locals }) => {
  if (!verifyOrigin(request, ALLOWED_ORIGINS)) {
    return new Response(null, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 2000) return new Response(null, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }

  const event = clean(body.event, 40);
  if (!ALLOWED_EVENTS.has(event)) {
    return new Response(null, { status: 400 });
  }

  const runtime = locals.runtime as { env: Env } | undefined;
  runtime?.env?.EVENTS?.writeDataPoint({
    indexes: [event],
    blobs: [
      event,
      clean(body.label),
      clean(body.location, 40),
      clean(body.page, 120),
      clean(body.interest, 60),
      clean(body.audience, 60),
      clean(body.topic, 80),
    ],
    doubles: [1],
  });

  return new Response(null, { status: 204 });
};
