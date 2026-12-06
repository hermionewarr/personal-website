/**
 * Publications loader.
 *
 * Preference order:
 * 1. Optional same-origin JSON snapshot (`SCHOLAR_SNAPSHOT_URL`) — maintainable refresh
 * 2. CV seed in publications-data.js
 *
 * Google Scholar has no public credential-free API. Automated HTML fetch returns
 * 403, and browser requests are blocked by CORS. Do not scrape Scholar from the
 * client. To refresh: update the CV seed or drop a snapshot at
 * `js/publications-scholar.json` (see that file’s schema comment / README).
 */
import {
  publications as seedPublications,
  publicationsSource,
  GOOGLE_SCHOLAR_PROFILE_URL,
  GOOGLE_SCHOLAR_USER_ID,
  SCHOLAR_SNAPSHOT_URL,
} from "./publications-data.js";

/**
 * Load an optional hand-maintained Scholar snapshot (JSON).
 * Missing file (404) is expected until someone refreshes the list.
 * @returns {Promise<object | null>}
 */
export async function fetchScholarSnapshot(snapshotUrl = SCHOLAR_SNAPSHOT_URL) {
  if (!snapshotUrl) return null;

  try {
    const res = await fetch(snapshotUrl, { cache: "no-cache" });
    if (res.status === 404) return null;
    if (!res.ok) {
      console.warn("[publications] Snapshot fetch failed:", res.status);
      return null;
    }
    const data = await res.json();
    if (!data?.firstAuthor && !data?.coAuthor) return null;
    return data;
  } catch (err) {
    console.warn("[publications] Snapshot unavailable:", err);
    return null;
  }
}

/**
 * Intentionally does not scrape Google Scholar.
 * Kept as the named extension point if a future public export/proxy appears.
 * @param {string | null} profileUrl
 * @returns {Promise<object | null>}
 */
export async function fetchFromGoogleScholar(profileUrl) {
  if (!profileUrl) return null;

  // Live Scholar HTML/API fetch is not reliable without credentials or a paid
  // intermediary. Prefer fetchScholarSnapshot() for refresh.
  return null;
}

/**
 * Resolve the publications list used by the page.
 */
export async function loadPublications() {
  const snapshot = await fetchScholarSnapshot();
  if (snapshot?.firstAuthor || snapshot?.coAuthor) {
    return {
      source: {
        kind: "scholar-snapshot",
        profileUrl: GOOGLE_SCHOLAR_PROFILE_URL,
        scholarUserId: GOOGLE_SCHOLAR_USER_ID,
        lastUpdated: snapshot.lastUpdated ?? null,
      },
      publications: {
        firstAuthor: snapshot.firstAuthor ?? [],
        coAuthor: snapshot.coAuthor ?? [],
      },
    };
  }

  // Documented no-op: live Scholar path (blocked by anti-bot / no public API).
  await fetchFromGoogleScholar(GOOGLE_SCHOLAR_PROFILE_URL);

  return {
    source: {
      ...publicationsSource,
      profileUrl: GOOGLE_SCHOLAR_PROFILE_URL,
      scholarUserId: GOOGLE_SCHOLAR_USER_ID,
    },
    publications: seedPublications,
  };
}

/**
 * Prefer the arXiv abstract page when an id (or arXiv PDF URL) is present.
 * Fall back to a public abstract / venue URL (e.g. ESTRO).
 * @param {object} pub
 * @returns {string | null}
 */
export function publicationTitleHref(pub) {
  if (!pub || typeof pub !== "object") return null;

  if (pub.arxivId) {
    return `https://arxiv.org/abs/${String(pub.arxivId).replace(/^arxiv:/i, "")}`;
  }

  const pdf = typeof pub.pdfUrl === "string" ? pub.pdfUrl : "";
  const pdfMatch = pdf.match(/arxiv\.org\/pdf\/([^/?#]+)/i);
  if (pdfMatch) {
    return `https://arxiv.org/abs/${pdfMatch[1].replace(/\.pdf$/i, "")}`;
  }

  if (typeof pub.url === "string" && pub.url) return pub.url;
  if (pdf) return pdf;
  return null;
}

export function renderPublicationItem(pub) {
  const li = document.createElement("li");
  li.className = "pub-item";

  const href = publicationTitleHref(pub);
  const titleHtml = href
    ? `<a class="pub-title-link" href="${escapeHtml(href)}" rel="noopener noreferrer" target="_blank">${escapeHtml(pub.title)}</a>`
    : escapeHtml(pub.title);

  li.innerHTML = `
    <p class="pub-title">${titleHtml}</p>
    <p class="pub-meta">${escapeHtml(pub.authors)}</p>
    <p class="pub-venue">${escapeHtml(pub.venue)}</p>
  `;
  return li;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
