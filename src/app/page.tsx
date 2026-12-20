import React from "react";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { FounderSection } from "@/components/home/FounderSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryShowcase />
      <FeaturedProductsSection />
      <HowItWorksSection />
      <BrandStorySection />
      <FounderSection />
      <ContactSection />
    </>
  );
}
