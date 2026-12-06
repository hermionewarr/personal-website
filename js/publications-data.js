/**
 * Publications data module.
 *
 * Display list is the CV "Selected Publications" seed until a refreshed
 * snapshot is provided (see publications.js).
 *
 * Google Scholar (public, no credentials needed to *link*):
 *   user id: w0wB2AIAAAAJ
 *   profile: https://scholar.google.com/citations?user=w0wB2AIAAAAJ&hl=en
 *
 * Live scrape is not used: Scholar has no public API, blocks automated
 * requests (403), and browser fetch is blocked by CORS.
 */

/** Public Google Scholar user id from Hermione’s profile URL. */
export const GOOGLE_SCHOLAR_USER_ID = "w0wB2AIAAAAJ";

/** Canonical Scholar profile URL. */
export const GOOGLE_SCHOLAR_PROFILE_URL =
  `https://scholar.google.com/citations?user=${GOOGLE_SCHOLAR_USER_ID}&hl=en`;

/**
 * Optional static snapshot path (same origin).
 * To refresh without scraping: export/update this JSON from Scholar manually,
 * then the loader prefers it over the CV seed.
 */
export const SCHOLAR_SNAPSHOT_URL = "js/publications-scholar.json";

export const publicationsSource = {
  kind: "cv-seed",
  lastUpdated: "2026-12-06",
  scholarUserId: GOOGLE_SCHOLAR_USER_ID,
  scholarProfileUrl: GOOGLE_SCHOLAR_PROFILE_URL,
};

export const publications = {
  firstAuthor: [
    {
      authors: "H. Warr, H. Anthony, L. Freischem, Y. Ibrahim, D. McGowan, K. Kamnitsas",
      title: "Error Detection for PET/CT Radiology Reports: Domain-Specific vs Large Language Models",
      venue: "Accepted: GenAI4Health @ NeurIPS 2026",
      year: 2026,
      arxivId: "2608.30021",
      pdfUrl: "https://arxiv.org/pdf/2608.30021",
    },
    {
      authors: "H. Warr, W. Xu, H. Anthony, Y. Ibrahim, D. McGowan, K. Kamnitsas",
      title: "Specialised or Generic? Tokenization Choices for Radiology Language Models",
      venue: "ELAMI @ MICCAI 2025 (Oral)",
      year: 2025,
      arxivId: "2508.09952",
      pdfUrl: "https://arxiv.org/pdf/2508.09952",
    },
    {
      authors: "H. Warr, Y. Ibrahim, D. R. McGowan, K. Kamnitsas",
      title: "Quality Control for Radiology Report Generation Models via Auxiliary Auditing Components",
      venue: "UNSURE @ MICCAI, 2024",
      year: 2024,
      arxivId: "2407.21638",
      pdfUrl: "https://arxiv.org/pdf/2407.21638",
    },
    {
      authors: "H. Warr, O. Murray, D. McSweeney, A. McWilliam, A. Green",
      title: "PD-0783: Automated sarcopenia assessment in the neck and survival analysis in head and neck cancer patients",
      venue: "ESTRO 2021 (Oral)",
      year: 2021,
      url: "https://user-swndwmf.cld.bz/ESTRO-2021-Abstract-Book/628/",
    },
  ],
  coAuthor: [
    {
      authors: "H. Anthony, Z. Liang, H. Warr, K. Kamnitsas",
      title: "The Invisible Gorilla Effect in Out-of-distribution Detection",
      venue: "CVPR 2026",
      year: 2026,
      arxivId: "2602.20068",
      pdfUrl: "https://arxiv.org/pdf/2602.20068",
    },
    {
      authors: "Y. Ibrahim, H. Warr, R. J. Evans, K. Kamnitsas",
      title: "Counterfactual Marginalisation: Framework for Evaluating Robustness to Nuisance Variables",
      venue: "Accepted: UNSURE @ MICCAI 2026",
      year: 2026,
      arxivId: "2609.10778",
      pdfUrl: "https://arxiv.org/pdf/2609.10778",
    },
    {
      authors: "J. Wei, A. Uppal, C. Nganjimi, H. Warr, Y. Ibrahim, Q. Gu, H. Yuan, N. M. Rahman, N. Jones, A. S. Walker, D. W. Eyre",
      title: "No evidence of difference in mortality with amoxicillin versus co-amoxiclav for hospital treatment of community-acquired pneumonia",
      venue: "Journal of Infection 88 (6), 2024",
      year: 2024,
      url: "https://doi.org/10.1016/j.jinf.2024.106161",
    },
    {
      authors: "Y. Ibrahim, H. Warr, K. Kamnitsas",
      title: "Semi-Supervised Learning for Deep Causal Generative Models",
      venue: "MICCAI, 2024",
      year: 2024,
      arxivId: "2403.18717",
      pdfUrl: "https://arxiv.org/pdf/2403.18717",
    },
  ],
};
