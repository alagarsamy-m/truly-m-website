import React from "react";
import Image from "next/image";
import { FOUNDER_STORY } from "@/data/brand";

export function FounderSection() {
  return (
    <section
      id="founder"
      className="border-y border-[#E5DDD0] bg-[#F3EDE3]/70 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[#DDD5C7] bg-[#FDFBF7] p-3 shadow-artisan-lg">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F3EDE3] lg:aspect-[4/4.6]">
              <Image
                src={FOUNDER_STORY.image}
                alt={`${FOUNDER_STORY.name} looking out over the horizon from a heritage fort window`}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-3.5 pb-1">
              <div>
                <p className="font-serif text-xl font-medium text-[#1F1D1B]">
                  {FOUNDER_STORY.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6C635B]">
                  {FOUNDER_STORY.role}
                </p>
              </div>
              <span className="rounded-full bg-[#B32D1D]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B32D1D]">
                Founder&apos;s Note
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
            Behind the Brand
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl">
            In the Words of {FOUNDER_STORY.name}
          </h2>

          <div className="mt-8 space-y-8">
            {FOUNDER_STORY.essays.map((essay) => (
              <div
                key={essay.title}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] p-6 sm:p-8"
              >
                <h3 className="font-serif text-2xl font-medium text-[#1F1D1B]">
                  {essay.title}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4D453E] sm:text-base">
                  {essay.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
