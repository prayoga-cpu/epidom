import type { TemplatePicture } from "../types";
import pictures from "./template-images.json";

/** The pictures of a template page's file; none for any other page. */
export function templatePictures(slug: string): TemplatePicture[] {
  return (pictures as Record<string, TemplatePicture[]>)[slug] ?? [];
}
