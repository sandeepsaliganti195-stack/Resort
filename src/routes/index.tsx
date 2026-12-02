import { createFileRoute } from "@tanstack/react-router";
import { HomePage, SiteLayout } from "@/components/resort/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resort Name | Stay. Explore. Celebrate. in Chirala" },
      {
        name: "description",
        content: "A welcoming three-bedroom coastal homestay in Chirala, Andhra Pradesh, with homemade food, beach experiences, and celebrations.",
      },
      { property: "og:title", content: "Resort Name | Stay. Explore. Celebrate. in Chirala" },
      {
        property: "og:description",
        content: "A welcoming three-bedroom coastal homestay in Chirala, Andhra Pradesh, with homemade food, beach experiences, and celebrations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  );
}
