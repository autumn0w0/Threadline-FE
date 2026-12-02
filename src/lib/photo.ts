import { ACCEPTED_TYPES } from "@/lib/api";

/** Returns an error message for a photo the API won't accept, or null. */
export function checkPhoto(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) return `That file type (${file.type || "unknown"}) isn't supported.`;
  if (file.size > 10 * 1024 * 1024) return "That photo is over 10 MB.";
  return null;
}
