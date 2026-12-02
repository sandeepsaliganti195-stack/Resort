import { createFileRoute } from "@tanstack/react-router";
import { BookingPage, SiteLayout } from "@/components/resort/site";
import { brandName, resortImages } from "@/components/resort/site-data";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: `Plan your stay | ${brandName}, Chirala Beach` },
      {
        name: "description",
        content: `Plan a coastal stay at ${brandName}. Share dates and preferences, then enquire for availability and a quote.`,
      },
      { property: "og:title", content: `Plan your stay | ${brandName}, Chirala Beach` },
      {
        property: "og:description",
        content: `Plan a coastal stay at ${brandName}. Share dates and preferences, then enquire for availability and a quote.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: resortImages.property },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: resortImages.property },
    ],
  }),
  component: BookingRoute,
});

function BookingRoute() {
  return <SiteLayout><BookingPage /></SiteLayout>;
}