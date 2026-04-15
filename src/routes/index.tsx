import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryExperience from "@/components/CategoryExperience";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import SocialProof from "@/components/SocialProof";
import SiteFooter from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "FlyNHigh — Premium Smartshop & Lifestyle Experience" },
      { name: "description", content: "Curated premium smoking accessories, grow kits, and lifestyle tools. Amsterdam-based headshop for the modern explorer." },
      { property: "og:title", content: "FlyNHigh — Elevate Your Ritual" },
      { property: "og:description", content: "Premium smartshop experience. Curated tools for conscious explorers." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CategoryExperience />
      <FeaturedProducts />
      <BrandStory />
      <SocialProof />
      <SiteFooter />
    </div>
  );
}
