export type Role = "mak" | "anak";

export interface Family {
  id: string;
  code: string;
  name: string | null;
  is_demo: boolean;
}

export interface Recipe {
  id: string;
  family_id: string;
  title: string;
  asked_by: string | null;
  ask_note: string | null;
  status: "asked" | "answered";
  card: unknown | null;
  created_at: string;
}

export interface Clip {
  id: string;
  recipe_id: string;
  audio_path: string | null;
  mime: string;
  seconds: number | null;
  transcript: string | null;
  status: "new" | "uploaded" | "audio_only";
  created_at: string;
}
