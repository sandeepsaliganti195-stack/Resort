import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/dining")({
  head: () => getPageHead("dining"),
  component: DiningRoute,
});

function DiningRoute() {
  return <SiteLayout><InteriorPage page="dining" /></SiteLayout>;
}