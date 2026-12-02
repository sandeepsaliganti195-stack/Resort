import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/celebrations")({
  head: () => getPageHead("celebrations"),
  component: CelebrationsRoute,
});

function CelebrationsRoute() {
  return <SiteLayout><InteriorPage page="celebrations" /></SiteLayout>;
}