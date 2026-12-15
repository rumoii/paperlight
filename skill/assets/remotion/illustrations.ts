// Original ink illustrations (paths copied from specimen.html). Draw new subjects with the same rules.
// Each = one pale fill shape + ink strokes. Absolute M / L / C / Z only; 96 viewBox (48 for the mark).
import { illustration as c } from "../tokens";

export type IllustrationSpec = {
  viewBox: number;
  fill: string;
  solid?: boolean; // the mark: solid fill, no offset
  fills: string[];
  strokes: string[];
};

export const illustrations = {
  lamp: {
    viewBox: 96,
    fill: c.oat,
    fills: ["M42 30 L68 16 L80 44 L50 50 Z"],
    strokes: [
      "M20 84 C30 79 52 79 60 84 L20 84",
      "M40 81 L31 58 L50 39",
      // joint circle written as four cubics (no arcs)
      "M34 58 C34 59.66 32.66 61 31 61 C29.34 61 28 59.66 28 58 C28 56.34 29.34 55 31 55 C32.66 55 34 56.34 34 58",
      "M42 30 L68 16 L80 44 L50 50 Z",
      "M58 48 C60 55 68 56 70 47",
      "M76 56 L82 64",
      "M64 60 L66 70",
      "M85 50 L92 53",
    ],
  },
  plane: {
    viewBox: 96,
    fill: c.heather,
    fills: ["M14 50 L82 20 L44 58 Z"],
    strokes: [
      "M14 50 L82 20 L60 74 L44 58 Z",
      "M82 20 L44 58 L43 71 L51 63",
      "M10 82 C15 77 19 78 23 74",
      "M28 70 C31 67 33 66 35 63",
    ],
  },
  cards: {
    viewBox: 96,
    fill: c.cactus,
    fills: ["M18 33 L60 31 L62 78 L20 79 Z"],
    strokes: [
      "M28 22 L70 18 L74 64 L64 65",
      "M18 33 L60 31 L62 78 L20 79 Z",
      "M27 45 L51 44",
      "M27 55 L47 54",
      "M27 65 L41 65",
      "M62 78 L84 47 L90 51 L68 82 Z",
      "M62 78 L60 87 L68 82",
      "M80 52 L86 56",
    ],
  },
  cup: {
    viewBox: 96,
    fill: c.coral,
    fills: [
      "M23 45 L67 45 L63 79 C62 83 59 85 54 85 L36 85 C31 85 28 83 27 79 Z",
    ],
    strokes: [
      "M21 44 L69 44",
      "M23 45 L27 79 C28 83 31 85 36 85 L54 85 C59 85 62 83 63 79 L67 45",
      "M67 52 C80 50 81 67 64 69",
      "M12 88 C30 92 62 92 78 88",
      "M37 36 C32 30 41 26 36 17",
      "M50 34 C45 28 54 24 49 15",
    ],
  },
  mark: {
    viewBox: 48,
    fill: c.clay,
    solid: true,
    fills: [
      "M24 9 C34 9 40 16 39 25 C38 34 31 39 23 38 C14 37 9 31 10 23 C11 15 16 9 24 9 Z",
    ],
    strokes: ["M3 31 C12 23 33 15 45 17"],
  },
} satisfies Record<string, IllustrationSpec>;

export type IllustrationName = keyof typeof illustrations;
