/**
 * Vercel Serverless Function — Live JSON readout of Qscience Issue 01 metrics.
 * Endpoint: https://www.quantaclubdz.com/api/qscience-stats
 */

const PROJECT_ID = 'quanta-a9d5c';
const DOC_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/metrics/qscience-issue-01`;

function parseIntField(field) {
  const n = Number(field?.integerValue ?? field?.doubleValue ?? 0);
  return Number.isFinite(n) ? n : 0;
}

export default async function handler(_req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  try {
    const r = await fetch(DOC_URL, { cache: 'no-store' });
    if (!r.ok) {
      return res.status(502).json({ error: 'Metrics store unavailable', status: r.status });
    }
    const doc = await r.json();
    const f = doc?.fields || {};
    return res.status(200).json({
      issue: 'issue-01',
      total: parseIntField(f.total),
      downloads: parseIntField(f.downloads),
      reads: parseIntField(f.reads),
      pageViews: parseIntField(f.pageViews),
      updatedAt: f.updatedAt?.timestampValue || doc?.updateTime || null,
      dashboardUrl: 'https://www.quantaclubdz.com/qscience?stats=1',
      trackedShareUrl: 'https://www.quantaclubdz.com/downloads/Qscience_01_Preview.pdf',
      trackedDownloadUrl: 'https://www.quantaclubdz.com/downloads/Qscience_01_Preview.pdf?mode=download',
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load metrics', detail: String(err?.message || err) });
  }
}
