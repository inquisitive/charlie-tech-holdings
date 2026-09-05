/**
 * collectionData
 * -------------------------------------------------------------------------
 * The single source of truth for factual, verifiable details about the
 * object and the presentation. Values marked "subject to final verification"
 * are intentionally provisional — do NOT replace them with invented specifics
 * (reference numbers, production years, edition claims or valuations). Insert
 * only details that have been independently confirmed.
 */

export interface CollectionData {
  title: string;
  curator: string;
  category: string;
  /** Watch family. Provisional until confirmed against the physical piece. */
  watchFamily: string;
  /** Purely visual observations from the photographs — not specifications. */
  visualMarkers: string[];
  /** Canonical provenance statement. Reused verbatim across the page. */
  provenanceNote: string;
  status: string;
}

export const collectionData: CollectionData = {
  title: "Tintin-Inspired Omega Collector Assembly",
  curator: "George Tan",
  category: "Personal collector presentation",
  watchFamily: "Omega Speedmaster Racing — subject to final verification",
  visualMarkers: [
    "Black dial",
    "Red-and-white chequered minute track",
    "Stainless-steel bracelet",
  ],
  provenanceNote:
    "The rocket, character figurine and magazine shown in the photographs are independent styling props. They are not included with, or part of, the original Omega watch box or original watch set.",
  status: "Private collection / enquire for details",
};
