import { generateMetadata as genMeta } from "@/lib/seo";
import { RootNotFound } from "@/features/marketing/shared/components/root-not-found";

/**
 * 404 Not Found Page (Root Level)
 *
 * Shown when user navigates to a page that doesn't exist
 * Uses marketing branding and multilanguage support. Rendered through
 * RootNotFound (a lazy chunk): this page is part of every page's payload, so a
 * static import here ships its dictionaries with every marketing page.
 */
export const metadata = genMeta({
  title: "Page Not Found - EPIDOM",
  description: "The page you're looking for doesn't exist",
});

export default function NotFound() {
  return <RootNotFound />;
}
