import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/experiences")({
  head: () => getPageHead("experiences"),
  component: ExperiencesRoute,
});

function ExperiencesRoute() {
  return <SiteLayout><InteriorPage page="experiences" /></SiteLayout>;
}