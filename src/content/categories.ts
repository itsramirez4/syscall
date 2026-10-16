/**
 * Shared taxonomy for Nexora, Clases, Vídeos and Recursos.
 * Labels live in the dictionaries under `categories.*`; adding a category =
 * add its id here + a label in every dictionary (TypeScript enforces it).
 */
export const categoryIds = [
  "historia-informatica",
  "hardware",
  "sistemas-operativos",
  "redes",
  "programacion",
  "ciberseguridad",
  "ia",
  "ciencia",
] as const;

export type CategoryId = (typeof categoryIds)[number];

/** Short pixel-font code used in cards when there is no cover image. */
export const categoryGlyphs: Record<CategoryId, string> = {
  "historia-informatica": "HIS",
  hardware: "HW",
  "sistemas-operativos": "OS",
  redes: "NET",
  programacion: "DEV",
  ciberseguridad: "SEC",
  ia: "AI",
  ciencia: "SCI",
};
