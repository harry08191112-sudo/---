export const GENRES = [
  "소설",
  "에세이",
  "자기계발",
  "역사",
  "과학",
  "시/문학",
] as const;

export const FLOWER_TYPES = [
  { id: "rose", label: "장미", color: "#e11d48" },
  { id: "sunflower", label: "해바라기", color: "#f59e0b" },
  { id: "tulip", label: "튤립", color: "#ec4899" },
  { id: "lavender", label: "라벤더", color: "#8b5cf6" },
  { id: "cherry", label: "벚꽃", color: "#fda4af" },
  { id: "daisy", label: "데이지", color: "#fbbf24" },
] as const;

export const STAGE_LABELS = ["씨앗", "새싹", "잎", "봉오리", "꽃"] as const;

export const BOOKS_PER_POT = 5;

export const STORAGE_KEY = "reading-garden-state";

export const GENRE_COLORS: Record<string, string> = {
  소설: "#8b5a2b",
  에세이: "#6b8e6b",
  자기계발: "#c2783a",
  역사: "#7c6a9a",
  과학: "#4a7c9b",
  "시/문학": "#b56576",
};
