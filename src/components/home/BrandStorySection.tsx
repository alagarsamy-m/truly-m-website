import React from "react";
import Image from "next/image";
import { BRAND_QUOTES, BRAND_STORY } from "@/data/brand";

export function BrandStorySection() {
  return (
    <section id="story" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
            Our Story &amp; Ethos
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light leading-tight tracking-tight text-[#1F1D1B] sm:text-5xl">
            {BRAND_STORY.storyHeadline}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4D453E] sm:text-base">
            {BRAND_STORY.storyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="my-7 border-l-2 border-[#B32D1D] pl-5">
            <p className="font-serif text-2xl italic text-[#1F1D1B]">
              &ldquo;{BRAND_QUOTES.beTheOccasion}&rdquo;
            </p>
            <cite className="mt-1 block not-italic text-xs font-semibold uppercase tracking-[0.18em] text-[#8E847A]">
              {BRAND_QUOTES.signatureSignoff}
            </cite>
          </blockquote>

          <div className="rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B32D1D]">
              The Idea of Truly M
            </p>
            <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-[#5E5750]">
              {BRAND_STORY.ideaParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 font-serif text-lg italic text-[#1F1D1B]">
              &ldquo;{BRAND_QUOTES.designedWithPurpose}&rdquo;
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="relative col-span-7 aspect-[765/1024] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F3EDE3] shadow-artisan">
              <Image
                src="/images/products/kantha-jacket/2.jpeg"
                alt="Hand-stitched Kantha textile detail"
                fill
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-5 mt-10 aspect-[765/1024] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F3EDE3] shadow-artisan">
              <Image
                src="/images/products/bloom-reversible/2.jpeg"
                alt="Hand-block printed Bloom Reversible Jacket"
                fill
                sizes="(max-width: 1024px) 40vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
