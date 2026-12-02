import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/stay")({
  head: () => getPageHead("stay"),
  component: StayRoute,
});

function StayRoute() {
  return <SiteLayout><InteriorPage page="stay" /></SiteLayout>;
}