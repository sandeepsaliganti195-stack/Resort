import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/about")({
  head: () => getPageHead("about"),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteLayout><InteriorPage page="about" /></SiteLayout>;
}