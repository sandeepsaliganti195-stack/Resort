import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => getPageHead("gallery"),
  component: GalleryRoute,
});

function GalleryRoute() {
  return <SiteLayout><InteriorPage page="gallery" /></SiteLayout>;
}