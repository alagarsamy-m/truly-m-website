"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductQuickViewModal } from "@/components/products/ProductQuickViewModal";
import { FEATURED_PRODUCTS, PRODUCTS } from "@/data/products";
import { Product } from "@/types/catalog";

export function FeaturedProductsSection() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  return (
    <section id="featured" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
              Curated Preview
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl">
              Featured Pieces
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5E5750]">
              A curated glimpse of six one-of-a-kind pieces across our three
              collections. Order any piece immediately on WhatsApp, or add
              multiple models to your Bucket.
            </p>
          </div>

          <Link
            href="/collections"
            className="inline-flex items-center gap-2 self-start rounded-md border border-[#DDD5C7] bg-[#FDFBF7] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#1F1D1B] transition-all hover:border-[#B32D1D] hover:text-[#B32D1D] md:self-auto"
          >
            <span>View All {PRODUCTS.length} Pieces</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setActiveProduct}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] px-6 py-7 text-center sm:flex-row sm:px-9 sm:text-left">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B32D1D]">
              Full Archive Available
            </p>
            <p className="mt-1 font-serif text-2xl font-normal text-[#1F1D1B]">
              Showing {FEATURED_PRODUCTS.length} of {PRODUCTS.length}{" "}
              one-of-a-kind handcrafted jackets
            </p>
          </div>

          <Link
            href="/collections"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-md bg-[#1F1D1B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#B32D1D]"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <ProductQuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </section>
  );
}
