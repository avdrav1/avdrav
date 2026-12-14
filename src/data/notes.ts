// Liner notes, keyed by a track's videoId from catalog.ts.
// Ships empty. A section with no content does not render.

export type Notes = {
  about?: string;                              // plain text, blank line = new paragraph
  credits?: { role: string; name: string }[];
  lyrics?: string;                             // plain text, line breaks preserved
};

export const notes: Record<string, Notes> = {};
