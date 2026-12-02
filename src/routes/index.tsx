import { createFileRoute } from "@tanstack/react-router";
import { HomePage, SiteLayout } from "@/components/resort/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chirala Coast | Stay. Explore. Celebrate." },
      {
        name: "description",
        content: "A welcoming three-bedroom coastal homestay in Chirala, Andhra Pradesh, with homemade food, beach experiences, and celebrations.",
      },
      { property: "og:title", content: "Chirala Coast | Stay. Explore. Celebrate." },
      {
        property: "og:description",
        content: "A welcoming three-bedroom coastal homestay in Chirala, Andhra Pradesh, with homemade food, beach experiences, and celebrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-coast.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-coast.jpg" },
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
