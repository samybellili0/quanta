/**
 * Vercel Serverless Function — Server-side counter for Qscience Issue 01 PDF.
 * Intercepts EVERY direct hit to /downloads/Qscience_01_Preview.pdf (and /api/qscience-pdf),
 * atomically increments Cloud Firestore (+1 read or +1 download + total), and redirects (302)
 * straight to the fast, linearized CDN file /downloads/Qscience_Issue_01_Algiers1_Quanta.pdf.
 */

const PROJECT_ID = 'quanta-a9d5c';
const DOC_PATH = `projects/${PROJECT_ID}/databases/(default)/documents/metrics/qscience-issue-01`;
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:commit`;
const PDF_STATIC_TARGET = '/downloads/Qscience_Issue_01_Algiers1_Quanta.pdf';

const BOT_RE = /(bot|crawl|spider|slurp|facebookexternalhit|facebot|twitterbot|telegrambot|slackbot|discordbot|linkedinbot|whatsapp\/|lighthouse|pagespeed|pingdom|uptimerobot|headlesschrome|curl\/|wget\/|python-urllib|go-http-client)/i;

export default async function handler(req, res) {
  const mode = req.query?.mode === 'download' || req.query?.dl === '1' ? 'download' : 'read';
  const ua = String(req.headers['user-agent'] || '');
  const purpose = String(req.headers['purpose'] || req.headers['sec-purpose'] || '');
  const range = String(req.headers['range'] || '');
  const isPrefetch = /prefetch|preview/i.test(purpose);
  // Only count initial requests (no Range header, or first chunk bytes=0-) so byte-range probes never double-count
  const isSecondaryRange = range && !/^bytes=0-/i.test(range);

  if (req.method === 'GET' && !isPrefetch && !isSecondaryRange && !BOT_RE.test(ua)) {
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
  res.setHeader('Location', PDF_STATIC_TARGET);
  res.status(302).end();
}
