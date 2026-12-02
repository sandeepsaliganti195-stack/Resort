import { createFileRoute } from "@tanstack/react-router";
import { BookingPage, SiteLayout } from "@/components/resort/site";
import { getPageHead } from "@/components/resort/site-data";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Booking Preview | Resort Name, Chirala Beach" },
      {
        name: "description",
        content: "Preview a frontend-only stay enquiry flow for Resort Name. No reservation, payment, or live availability check is made.",
      },
      { property: "og:title", content: "Booking Preview | Resort Name, Chirala Beach" },
      {
        property: "og:description",
        content: "Preview a frontend-only stay enquiry flow for Resort Name. No reservation, payment, or live availability check is made.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingRoute,
});

function BookingRoute() {
  return <SiteLayout><BookingPage /></SiteLayout>;
}