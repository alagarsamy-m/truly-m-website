import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionsClient } from "@/components/collections/CollectionsClient";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore all 64 handcrafted pieces across Truly M's Kantha Jacket, Vintage Handwoven Jacket, and The Bloom Reversible Jacket collections.",
};

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center font-serif text-xl text-[#5E5750]">
          Loading collections...
        </div>
      }
    >
      <CollectionsClient />
    </Suspense>
  );
}
