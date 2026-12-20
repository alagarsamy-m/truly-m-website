import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { BRAND_CONTACT, BRAND_QUOTES } from "@/data/brand";
import { CATEGORIES } from "@/data/categories";

export function Footer() {
  return (
    <footer className="border-t border-[#35302B] bg-[#1F1D1B] text-[#ECE7DF]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="mb-6 flex w-full max-w-xs items-center gap-4">
            <span className="h-px flex-1 bg-[#3D3732]" />
            <span className="h-2 w-2 rounded-full bg-[#B32D1D]" />
            <span className="h-px flex-1 bg-[#3D3732]" />
          </div>
          <p className="font-serif text-2xl font-light italic tracking-wide text-[#FAF7F2] sm:text-3xl">
            &ldquo;{BRAND_QUOTES.designedWithPurpose}&rdquo;
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.22em] text-[#A89E94]">
            {BRAND_QUOTES.signatureSignoff}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-[#35302B] pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/logo-light.svg"
                alt="Truly M"
                width={120}
                height={98}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8AFA6]">
              Celebrating India&apos;s living craft through contemporary
              silhouettes—each garment handmade by artisans with generations of
              quiet mastery.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#8E847A]">
              {BRAND_CONTACT.studioLocation} · Est.{" "}
              {BRAND_CONTACT.establishedYear}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A89E94]">
              Collections
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/collections"
                  className="text-[#ECE7DF] transition-colors hover:text-[#B32D1D]"
                >
                  All Pieces (64)
                </Link>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/collections?category=${category.slug}`}
                    className="text-[#B8AFA6] transition-colors hover:text-[#FAF7F2]"
                  >
                    {category.title} ({category.pieceCount})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A89E94]">
              Brand &amp; Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#B8AFA6]">
              <li>
                <Link
                  href="/#story"
                  className="transition-colors hover:text-[#FAF7F2]"
                >
                  Our Story &amp; Craft Ethos
                </Link>
              </li>
              <li>
                <Link
                  href="/#founder"
                  className="transition-colors hover:text-[#FAF7F2]"
                >
                  Founder&apos;s Note — {BRAND_CONTACT.founderName}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND_CONTACT.whatsappE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FAF7F2] transition-colors hover:text-[#B32D1D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B32D1D]" />
                  <span>WhatsApp: {BRAND_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FAF7F2]"
                >
                  <Mail className="h-4 w-4 text-[#A89E94]" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FAF7F2]"
                >
                  <Instagram className="h-4 w-4 text-[#A89E94]" />
                  <span>{BRAND_CONTACT.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#35302B] pt-8 text-xs text-[#8E847A] sm:flex-row">
          <p>Stories Crafted by Hand</p>
          <p>
            &copy; {BRAND_CONTACT.establishedYear}–2026 {BRAND_CONTACT.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
