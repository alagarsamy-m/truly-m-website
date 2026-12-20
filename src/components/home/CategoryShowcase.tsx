import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

export function CategoryShowcase() {
  return (
    <section className="border-y border-[#E5DDD0] bg-[#F3EDE3]/65 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
              The Three Collections
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl">
              Crafted Silhouettes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5E5750]">
            Each collection honors a distinct Indian textile tradition—from
            layered Kantha stitching to vintage handwoven textures and reversible
            hand-block florals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <article
              key={category.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] shadow-artisan transition-all duration-500 hover:border-[#C2B3A0] hover:shadow-artisan-lg"
            >
              <Link
                href={`/collections?category=${category.slug}`}
                className="relative aspect-[765/1024] w-full overflow-hidden bg-[#F3EDE3]"
              >
                <Image
                  src={category.coverImage}
                  alt={category.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#1F1D1B]/88 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm">
                  {category.pieceCount} Pieces
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B32D1D]">
                    {category.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#1F1D1B]">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4D453E]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EFE8DC] pt-4">
                  <Link
                    href={`/collections?category=${category.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1B] transition-colors group-hover:text-[#B32D1D]"
                  >
                    <span>Explore {category.title}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
