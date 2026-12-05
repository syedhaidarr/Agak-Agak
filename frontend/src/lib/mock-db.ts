// Dev-only in-memory mock of the Supabase surface this app uses.
// Enables walking the UI without a database. AGAK_DEV_MOCK=1 only.
import type { Clip, Family, Recipe } from "./types";

interface MockState {
  families: Family[];
  recipes: Recipe[];
  clips: Clip[];
}

// Shared across module instances (route handlers and pages compile separately in dev).
const globalAny = globalThis as unknown as { __agakMockState?: MockState };

const state: MockState = (globalAny.__agakMockState ??= {
  families: [{ id: "fam-1", code: "testcode123", name: "Keluarga Kami", is_demo: false }],
  recipes: [
    {
      id: "rec-long",
      family_id: "fam-1",
      title:
        "Sambal Tumis Udang Kering Cili Api Yang Sangat Pedas Dan Banyak Minyak Versi Mak",
      asked_by: "Adik",
      ask_note: "yang macam raya lepas tu, banyak sikit cili",
      status: "asked",
      card: null,
      created_at: new Date(Date.now() - 36e5).toISOString(),
    },
    {
      id: "rec-answered",
      family_id: "fam-1",
      title: "Ayam Masak Merah",
      asked_by: "Adik",
      ask_note: null,
      status: "answered",
      card: null,
      created_at: new Date(Date.now() - 1728e5).toISOString(),
    },
  ],
  clips: [
    {
      id: "clip-1",
      recipe_id: "rec-answered",
      audio_path: "rec-answered/clip-1.webm",
      mime: "audio/webm",
      seconds: 47,
      transcript: null,
      status: "uploaded",
      created_at: new Date(Date.now() - 1700e5).toISOString(),
    },
  ],
});

// Supabase chains resolve to { data, error }; mirror that shape.
function chainable(result: () => unknown[]) {
  const resolve = () => ({ data: result(), error: null });
  const promise = Promise.resolve(resolve());
  return new Proxy({} as Record<string, unknown>, {
    get(_t, prop: string) {
      if (prop === "then" || prop === "catch") {
        const fn = (promise as { then?: unknown; catch?: unknown })[
          prop as "then" | "catch"
        ] as (() => unknown) | undefined;
        return fn ? fn.bind(promise) : undefined;
      }
      if (prop === "select") return () => chainable(result);
      if (prop === "insert") return () => chainable(result);
      if (prop === "update") return () => chainable(result);
      if (prop === "eq") return () => chainable(result);
      if (prop === "in") return () => chainable(result);
      if (prop === "order") return () => chainable(result);
      if (prop === "maybeSingle") return () => Promise.resolve({ data: result()[0] ?? null, error: null });
      if (prop === "single") return () => Promise.resolve({ data: result()[0] ?? null, error: null });
      return undefined;
    },
  }) as unknown as { select: () => unknown };
}

export function getMockDb() {
  return {
    from(table: "families" | "recipes" | "clips") {
      const rows = () => state[table] as unknown[];
      return {
        select() {
          return chainable(rows);
        },
        insert(payload: Record<string, unknown>) {
          return chainable(() => {
            if (table === "recipes") {
              const recipe: Recipe = {
                id: `rec-${Math.random().toString(36).slice(2, 8)}`,
                family_id: "fam-1",
                title: String(payload.title ?? ""),
                asked_by: (payload.asked_by as string) ?? null,
                ask_note: (payload.ask_note as string) ?? null,
                status: "asked",
                card: null,
                created_at: new Date().toISOString(),
              };
              state.recipes.unshift(recipe);
              return [recipe];
            }
            if (table === "clips") {
              const clip: Clip = {
                id: `clip-${Math.random().toString(36).slice(2, 8)}`,
                recipe_id: String(payload.recipe_id ?? ""),
                audio_path: null,
                mime: String(payload.mime ?? ""),
                seconds: (payload.seconds as number) ?? null,
                transcript: null,
                status: "new",
                created_at: new Date().toISOString(),
              };
              state.clips.push(clip);
              return [clip];
            }
            return [payload];
          });
        },
        update(payload: Record<string, unknown>) {
          return chainable(() => [{ ...payload, ok: true }]);
        },
      };
    },
    storage: {
      from() {
        return {
          async createSignedUploadUrl(path: string) {
            return {
              data: { signedUrl: `http://localhost:3210/mock-upload/${path}`, path, token: "t" },
              error: null,
            };
          },
          async createSignedUrl(path: string) {
            return {
              data: { signedUrl: `http://localhost:3210/mock-audio/${path}` },
              error: null,
            };
          },
        };
      },
    },
  };
}

export function isMockMode(): boolean {
  return process.env.AGAK_DEV_MOCK === "1" && process.env.NODE_ENV !== "production";
}
