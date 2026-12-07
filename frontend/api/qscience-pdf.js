/**
 * Vercel Serverless Function — Tracked shareable link for Qscience Issue 01 PDF.
 * Share https://www.quantaclubdz.com/api/qscience-pdf (or ?mode=download) on
 * Instagram, Facebook, WhatsApp, or QR codes to count every open/download
 * atomically in Cloud Firestore before redirecting to the fast CDN PDF.
 */

const PROJECT_ID = 'quanta-a9d5c';
const DOC_PATH = `projects/${PROJECT_ID}/databases/(default)/documents/metrics/qscience-issue-01`;
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:commit`;
const PDF_TARGET = '/downloads/Qscience_01_Preview.pdf';

const BOT_RE = /(bot|crawl|spider|slurp|facebookexternalhit|facebot|twitterbot|telegrambot|slackbot|discordbot|linkedinbot|whatsapp\/|lighthouse|pagespeed|pingdom|uptimerobot|headlesschrome|curl\/|wget\/|python-urllib|go-http-client)/i;

export default async function handler(req, res) {
  const mode = req.query?.mode === 'download' ? 'download' : 'read';
  const ua = String(req.headers['user-agent'] || '');
  const purpose = String(req.headers['purpose'] || req.headers['sec-purpose'] || '');
  const isPrefetch = /prefetch|preview/i.test(purpose);

  if (req.method === 'GET' && !isPrefetch && !BOT_RE.test(ua)) {
    const field = mode === 'download' ? 'downloads' : 'reads';
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1500);
    try {
      await fetch(COMMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          writes: [
            {
              transform: {
                document: DOC_PATH,
                fieldTransforms: [
                  { fieldPath: field, increment: { integerValue: '1' } },
                  { fieldPath: 'total', increment: { integerValue: '1' } },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            },
          ],
        }),
      });
    } catch {
      // Never block the reader if Firestore times out
    } finally {
      clearTimeout(timer);
    }
  }

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Location', PDF_TARGET);
  res.status(302).end();
}
