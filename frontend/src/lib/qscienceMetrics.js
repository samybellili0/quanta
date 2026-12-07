/**
 * Live atomic download/read/pageview counter for Qscience Issue 01.
 * Backed by Cloud Firestore (quanta-a9d5c -> metrics/qscience-issue-01) via
 * lightweight REST calls (0 KB SDK overhead, atomic server-side +1 transforms).
 */

const PROJECT_ID = 'quanta-a9d5c';
const DOC_PATH = `projects/${PROJECT_ID}/databases/(default)/documents/metrics/qscience-issue-01`;
const DOC_URL = `https://firestore.googleapis.com/v1/${DOC_PATH}`;
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:commit`;

export const TRACKED_PDF_SHARE_URL = 'https://www.quantaclubdz.com/downloads/Qscience_01_Preview.pdf';
export const TRACKED_PDF_DOWNLOAD_URL = 'https://www.quantaclubdz.com/downloads/Qscience_01_Preview.pdf?mode=download';

const COOLDOWN_MS = 3000;
const lastTrackedAt = { read: 0, download: 0 };

function parseIntField(field) {
  const n = Number(field?.integerValue ?? field?.doubleValue ?? 0);
  return Number.isFinite(n) ? n : 0;
}

export function parseMetricsDoc(doc) {
  const f = doc?.fields || {};
  return {
    reads: parseIntField(f.reads),
    downloads: parseIntField(f.downloads),
    total: parseIntField(f.total),
    pageViews: parseIntField(f.pageViews),
    updatedAt: f.updatedAt?.timestampValue || doc?.updateTime || null,
  };
}

export async function fetchQscienceMetrics(signal) {
  const res = await fetch(DOC_URL, { cache: 'no-store', signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return parseMetricsDoc(data);
}

/**
 * Atomically increment a single Qscience Issue 01 metric by +1.
 * @param {'read' | 'download' | 'pageView'} kind
 */
export function trackQscienceEvent(kind) {
  if (typeof window === 'undefined') return Promise.resolve(false);

  if (kind === 'pageView') {
    try {
      if (sessionStorage.getItem('qs01_pv_tracked')) return Promise.resolve(false);
      sessionStorage.setItem('qs01_pv_tracked', '1');
    } catch {
      // Ignore storage restrictions
    }
  } else if (kind === 'read' || kind === 'download') {
    const now = Date.now();
    if (now - lastTrackedAt[kind] < COOLDOWN_MS) return Promise.resolve(false);
    lastTrackedAt[kind] = now;
  } else {
    return Promise.resolve(false);
  }

  const fieldTransforms =
    kind === 'read'
      ? [
          { fieldPath: 'reads', increment: { integerValue: '1' } },
          { fieldPath: 'total', increment: { integerValue: '1' } },
          { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
        ]
      : kind === 'download'
        ? [
            { fieldPath: 'downloads', increment: { integerValue: '1' } },
            { fieldPath: 'total', increment: { integerValue: '1' } },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ]
        : [
            { fieldPath: 'pageViews', increment: { integerValue: '1' } },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ];

  return fetch(COMMIT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      writes: [
        {
          transform: {
            document: DOC_PATH,
            fieldTransforms,
          },
        },
      ],
    }),
  })
    .then((r) => r.ok)
    .catch(() => false);
}
