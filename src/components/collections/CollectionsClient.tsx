"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductQuickViewModal } from "@/components/products/ProductQuickViewModal";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { CategorySlug, Product } from "@/types/catalog";

type FilterValue = "all" | CategorySlug;

export function CollectionsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") as FilterValue | null;
  const activeCategory: FilterValue =
    rawCategory && CATEGORY_MAP.has(rawCategory as CategorySlug)
      ? rawCategory
      : "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleCategoryChange = (value: FilterValue) => {
    const nextUrl =
      value === "all" ? "/collections" : `/collections?category=${value}`;
    router.replace(nextUrl, { scroll: false });
  };

  const selectedCategoryInfo =
    activeCategory === "all" ? null : CATEGORY_MAP.get(activeCategory) ?? null;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categorySlug === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.id.toLowerCase().includes(q) ||
        product.title.toLowerCase().includes(q) ||
        product.categoryTitle.toLowerCase().includes(q) ||
        String(product.pieceNumber).padStart(2, "0").includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="border-b border-[#E5DDD0] pb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
            Full Archive · {PRODUCTS.length} Handcrafted Pieces
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl lg:text-6xl">
            {selectedCategoryInfo
              ? selectedCategoryInfo.title
              : "The Truly M Collections"}
          </h1>

          {selectedCategoryInfo ? (
            <div className="mt-4 max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C635B]">
                {selectedCategoryInfo.craftHighlight}
              </p>
              <p className="text-sm leading-relaxed text-[#4D453E] sm:text-base">
                {selectedCategoryInfo.description}
              </p>
            </div>
          ) : (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4D453E] sm:text-base">
              Explore all {PRODUCTS.length} one-of-a-kind handcrafted pieces
              across our three signature collections. Order any piece directly
              via WhatsApp, or add multiple models to your Bucket.
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by collection"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => handleCategoryChange("all")}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeCategory === "all"
                  ? "bg-[#1F1D1B] text-[#FAF7F2]"
                  : "border border-[#E5DDD0] bg-[#FDFBF7] text-[#4D453E] hover:border-[#B32D1D] hover:text-[#B32D1D]"
              }`}
            >
              All ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((category) => {
              const selected = activeCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    selected
                      ? "bg-[#B32D1D] text-white"
                      : "border border-[#E5DDD0] bg-[#FDFBF7] text-[#4D453E] hover:border-[#B32D1D] hover:text-[#B32D1D]"
                  }`}
                >
                  {category.title} ({category.pieceCount})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8E847A]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID (e.g. TM-KJ-04)..."
              aria-label="Search pieces by ID or category"
              className="w-full rounded-full border border-[#DDD5C7] bg-[#FDFBF7] py-2.5 pr-9 pl-10 text-xs text-[#1F1D1B] placeholder:text-[#8E847A] focus:border-[#B32D1D] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#8E847A] hover:text-[#B32D1D]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-[#6C635B]">
          <span>
            Showing <strong className="text-[#1F1D1B]">{filteredProducts.length}</strong>{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </span>
          {(activeCategory !== "all" || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
              className="cursor-pointer font-semibold uppercase tracking-[0.14em] text-[#B32D1D] hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] px-6 py-16 text-center">
            <p className="font-serif text-2xl font-normal text-[#1F1D1B]">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-[#5E5750]">
              Try clearing your search or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
              className="mt-5 cursor-pointer rounded-md bg-[#1F1D1B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B32D1D]"
            >
              View All {PRODUCTS.length} Pieces
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setActiveProduct}
                priority={index < 4}
              />
            ))}
          </div>
        )}
      </div>

      <ProductQuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
