import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { OrderSummaryActions } from "@/components/order/OrderSummaryActions";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types/catalog";

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id.toUpperCase(), p]));

function resolveOrderItems(rawItems?: string | string[]): Product[] {
  const joined = Array.isArray(rawItems) ? rawItems.join(",") : rawItems ?? "";
  const seen = new Set<string>();
  const matched: Product[] = [];

  for (const token of joined.split(",")) {
    const id = token.trim().toUpperCase();
    if (!id || seen.has(id)) continue;
    const product = PRODUCT_BY_ID.get(id);
    if (product) {
      seen.add(id);
      matched.push(product);
    }
  }

  return matched;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ items?: string | string[] }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const items = resolveOrderItems(resolved.items);

  if (items.length === 0) {
    return {
      title: "Order Selection",
      description:
        "View selected one-of-a-kind handcrafted jackets from Truly M.",
    };
  }

  return {
    title: `Selected Pieces (${items.length})`,
    description: `${items.length} handcrafted ${
      items.length === 1 ? "piece" : "pieces"
    } selected for ordering via WhatsApp: ${items.map((p) => p.id).join(", ")}.`,
    openGraph: {
      title: `Truly M — Selected Pieces (${items.length})`,
      description: items.map((p) => p.title).join(" · "),
      images: items.map((p) => ({
        url: p.image,
        width: 765,
        height: 1024,
        alt: p.title,
      })),
    },
  };
}

export default async function OrderSummaryPage({
  searchParams,
}: {
  searchParams: Promise<{ items?: string | string[] }>;
}) {
  const resolved = await searchParams;
  const items = resolveOrderItems(resolved.items);

  return (
    <div className="bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
              Selected Order Images
            </p>
            <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl">
              {items.length > 0
                ? `Selected Pieces (${items.length})`
                : "Order Selection"}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5750]">
              Each jacket is a unique, one-of-a-kind piece with one unit per
              model. Looking for an alternate color in any style? Ask us
              directly on WhatsApp.
            </p>
          </div>

          <OrderSummaryActions items={items} />
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-normal text-[#1F1D1B]">
              No pieces selected yet
            </h2>
            <p className="mt-2 text-sm text-[#5E5750]">
              Browse our collections to add unique pieces to your Bucket or
              order directly on WhatsApp.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1F1D1B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#B32D1D]"
            >
              <span>Browse Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product, index) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#FDFBF7] shadow-artisan"
              >
                <div className="relative aspect-[765/1024] w-full bg-[#F3EDE3]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    priority={index < 4}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-[#E5DDD0]/90 bg-[#FAF7F2]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1F1D1B]">
                    {product.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B32D1D]">
                      {product.categoryTitle}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-medium text-[#1F1D1B]">
                      Piece No. {String(product.pieceNumber).padStart(2, "0")}
                    </h2>
                  </div>

                  <a
                    href={product.image}
                    download={`${product.id}.jpeg`}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-md border border-[#DDD5C7] bg-[#FAF7F2] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1D1B] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Save Image</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
