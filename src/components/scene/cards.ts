export type CardTier = "near" | "mid" | "far";

export type CardSpec = {
  label: string;
  position: [number, number, number];
  rotation: [number, number, number];
  tier: CardTier;
};

// Positioned in two clear zones around the desktop hero typography:
// 5 cards across the upper band (above "HELLO, I'M") and 3 in the lower-right
// quadrant (below "AJI PRASETYO." and right of the tagline/CTA column).
export const HERO_CARDS: CardSpec[] = [
  {
    label: "KOTLIN",
    position: [-4.75, 2.08, -1.5],
    rotation: [0.06, 0.24, -0.08],
    tier: "far",
  },
  {
    label: "FLUTTER",
    position: [-2.38, 1.98, 0.45],
    rotation: [0.05, 0.14, -0.05],
    tier: "near",
  },
  {
    label: "GO",
    position: [0.15, 1.92, -0.2],
    rotation: [0.04, -0.04, 0.04],
    tier: "mid",
  },
  {
    label: "RUST",
    position: [2.52, 1.96, 0.65],
    rotation: [0.05, -0.15, -0.06],
    tier: "near",
  },
  {
    label: "DOCKER",
    position: [4.82, 2.06, -1.4],
    rotation: [0.06, -0.24, 0.08],
    tier: "far",
  },
  {
    label: "TYPESCRIPT",
    position: [1.05, -2.02, -0.25],
    rotation: [-0.06, -0.1, -0.04],
    tier: "mid",
  },
  {
    label: "PYTHON",
    position: [2.92, -1.86, 0.55],
    rotation: [-0.05, -0.16, 0.05],
    tier: "near",
  },
  {
    label: "POSTGRESQL",
    position: [4.95, -2.06, -0.85],
    rotation: [-0.06, -0.24, -0.07],
    tier: "far",
  },
];

export const MOBILE_CARD_LABELS: string[] = [
  "KOTLIN",
  "FLUTTER",
  "RUST",
  "GO",
  "DOCKER",
  "TYPESCRIPT",
  "PYTHON",
  "POSTGRESQL",
];

// Phones and tablets: cards scattered behind and around the hero copy as a dimmed backdrop.
// Coordinates are for a portrait phone (about 3.4 x 5.8 world units visible) and stretch with the viewport.
export const MOBILE_CARD_SLOTS: Record<
  string,
  { position: [number, number, number]; rotation: [number, number, number] }
> = {
  KOTLIN: { position: [-1.25, 1.95, -0.9], rotation: [0.06, 0.24, -0.1] },
  FLUTTER: { position: [0.15, 2.1, 0.1], rotation: [0.05, 0.1, -0.05] },
  RUST: { position: [1.35, 1.7, 0.35], rotation: [0.04, -0.16, 0.06] },
  DOCKER: { position: [-1.6, 0.75, -1.6], rotation: [0.03, 0.3, 0.08] },
  GO: { position: [1.55, 0.35, -1.3], rotation: [0.04, -0.28, -0.06] },
  TYPESCRIPT: { position: [-1.25, -1.45, -1.1], rotation: [-0.05, 0.22, -0.05] },
  PYTHON: { position: [0.35, -2.2, -0.5], rotation: [-0.04, -0.06, 0.05] },
  POSTGRESQL: { position: [1.5, -1.25, -1.5], rotation: [-0.05, -0.24, -0.07] },
};

export const CARD_TIER_STYLE: Record<
  CardTier,
  { scale: number; opacity: number; emissive: number; floatIntensity: number }
> = {
  near: { scale: 1.0, opacity: 0.98, emissive: 0.42, floatIntensity: 0.2 },
  mid: { scale: 0.94, opacity: 0.88, emissive: 0.3, floatIntensity: 0.16 },
  far: { scale: 0.88, opacity: 0.72, emissive: 0.2, floatIntensity: 0.13 },
};

// Minimal geometric stroke paths on a 64x64 viewBox (rendered locally via Path2D, zero network).
export const CARD_ICON_PATHS: Record<string, readonly string[]> = {
  FLUTTER: [
    "M36 10 L15 31 L22 38 L50 10 Z",
    "M36 33 L25 44 L36 55 L50 55 L39 44 L50 33 Z",
  ],
  KOTLIN: [
    "M14 14 L50 14 L32 32 L50 50 L14 50 Z",
    "M14 50 L32 32",
  ],
  GO: [
    "M12 24 L24 24",
    "M10 32 L22 32",
    "M14 40 L25 40",
    "M40 20 A12 12 0 1 0 40 44 A12 12 0 1 0 40 20 Z",
    "M40 32 L52 32",
  ],
  PYTHON: [
    "M20 26 V16 H38 V28 H26 V38 H16 V26 Z",
    "M44 38 V48 H26 V36 H38 V26 H48 V38 Z",
    "M26 21 H28",
    "M36 43 H38",
  ],
  RUST: [
    "M32 11 L36 18 L44 15 L44 23 L52 25 L47 32 L52 39 L44 41 L44 49 L36 46 L32 53 L28 46 L20 49 L20 41 L12 39 L17 32 L12 25 L20 23 L20 15 L28 18 Z",
    "M32 23 A9 9 0 1 0 32 41 A9 9 0 1 0 32 23 Z",
  ],
  TYPESCRIPT: [
    "M12 12 H52 V52 H12 Z",
    "M19 25 H33",
    "M26 25 V43",
    "M46 28 C46 25.5 43.5 24.5 40.5 24.5 C37.5 24.5 35.5 26 35.5 28.5 C35.5 31 37.5 32 41 33 C44.5 34 46.5 35.5 46.5 38.5 C46.5 41.5 44 43 40.5 43 C37 43 35 41.5 34.5 39.5",
  ],
  POSTGRESQL: [
    "M16 20 C16 15.5 23 13 32 13 C41 13 48 15.5 48 20 C48 24.5 41 27 32 27 C23 27 16 24.5 16 20 Z",
    "M16 20 V44 C16 48.5 23 51 32 51 C41 51 48 48.5 48 44 V20",
    "M16 32 C16 36.5 23 39 32 39 C41 39 48 36.5 48 32",
  ],
  DOCKER: [
    "M11 35 H52 C51 44 44 49 32 49 C20 49 12 44 11 35 Z",
    "M18 27 H25 V34 H18 Z",
    "M26 27 H33 V34 H26 Z",
    "M34 27 H41 V34 H34 Z",
    "M26 19 H33 V26 H26 Z",
    "M34 19 H41 V26 H34 Z",
  ],
};
