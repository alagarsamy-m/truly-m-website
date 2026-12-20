"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND_CONTACT, BRAND_QUOTES } from "@/data/brand";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#B32D1D]/5 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="mb-5 flex flex-col items-start gap-2.5">
            <Image
              src="/images/brand/tagline.svg"
              alt="Stories Crafted by Hand"
              width={240}
              height={48}
              priority
              className="h-7 w-auto sm:h-8"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
              Handcrafted in India · Worldwide Delivery
            </span>
          </div>

          <h1 className="font-serif text-5xl font-light leading-[1.03] tracking-[-0.025em] text-[#1F1D1B] sm:text-6xl lg:text-[4.25rem]">
            Indian Craftsmanship,{" "}
            <span className="italic font-normal">
              Curated for Modern Wardrobes
            </span>
            <span className="text-[#B32D1D]">.</span>
          </h1>

          <p className="mt-6 max-w-xl font-serif text-xl italic text-[#4D453E] sm:text-2xl">
            &ldquo;{BRAND_QUOTES.takeTheMoment}&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5E5750] sm:text-base">
            Blending India&apos;s traditional textiles, rich textures, and quiet
            artisan mastery with contemporary silhouettes—every Truly M piece is
            crafted to carry warmth, story, and individuality across borders.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2.5 rounded-md bg-[#1F1D1B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B32D1D] hover:shadow-md"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={`https://wa.me/${BRAND_CONTACT.whatsappE164}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#DDD5C7] bg-white/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#1F1D1B] transition-all duration-300 hover:border-[#B32D1D] hover:bg-white hover:text-[#B32D1D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#E5DDD0] pt-6">
            <div>
              <p className="font-serif text-2xl font-medium text-[#1F1D1B] sm:text-3xl">
                64
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#6C635B]">
                Curated Pieces
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#1F1D1B] sm:text-3xl">
                03
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#6C635B]">
                Collections
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-[#1F1D1B] sm:text-3xl">
                100%
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#6C635B]">
                Handmade Craft
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto grid max-w-xl grid-cols-12 gap-3.5 sm:gap-4">
            <div className="relative col-span-7 aspect-[765/1024] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F3EDE3] shadow-artisan-lg">
              <Image
                src="/images/products/vintage-handwoven/1.jpeg"
                alt="Vintage Handwoven Jacket handcrafted by Truly M"
                fill
                priority
                sizes="(max-width: 1024px) 58vw, 32vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E5DDD0]/80 bg-[#FAF7F2]/92 px-3.5 py-2.5 backdrop-blur-sm">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B32D1D]">
                  Signature Craft
                </p>
                <p className="font-serif text-base font-medium text-[#1F1D1B]">
                  Vintage Handwoven Collection
                </p>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
              <div className="relative aspect-[765/1024] flex-1 overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F3EDE3] shadow-artisan">
                <Image
                  src="/images/products/kantha-jacket/1.jpeg"
                  alt="Kantha Jacket handcrafted by Truly M"
                  fill
                  priority
                  sizes="(max-width: 1024px) 38vw, 20vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[765/1024] flex-1 overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F3EDE3] shadow-artisan">
                <Image
                  src="/images/products/bloom-reversible/1.jpeg"
                  alt="The Bloom Reversible Jacket handcrafted by Truly M"
                  fill
                  priority
                  sizes="(max-width: 1024px) 38vw, 20vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
