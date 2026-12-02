import { createFileRoute } from "@tanstack/react-router";
import { InteriorPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/contact")({
  head: () => getPageHead("contact"),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteLayout><InteriorPage page="contact" /></SiteLayout>;
}