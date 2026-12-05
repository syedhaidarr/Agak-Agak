import { getSupabase } from "./db";

/**
 * Signed URLs for the private "clips" bucket (spec part 3 and 8).
 * Playback uses signed URLs that expire.
 */
export function clipPublicPath(recipeId: string, clipId: string, ext: string) {
  return `${recipeId}/${clipId}.${ext}`;
}

export async function createClipsUploadUrl(path: string) {
  const { data, error } = await getSupabase()
    .storage.from("clips")
    .createSignedUploadUrl(path);
  if (error || !data) throw error ?? new Error("no upload url");
  return { url: data.signedUrl, path, token: data.token };
}

export async function createClipsDownloadUrl(path: string, expiresIn = 3600) {
  const { data, error } = await getSupabase()
    .storage.from("clips")
    .createSignedUrl(path, expiresIn);
  if (error || !data) throw error ?? new Error("no signed url");
  return data.signedUrl;
}
