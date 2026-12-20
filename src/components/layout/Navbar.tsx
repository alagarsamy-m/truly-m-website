"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useBucket } from "@/context/BucketContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/#story", label: "Our Story" },
  { href: "/#founder", label: "Founder" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalStyles, totalUnits, hydrated, openDrawer } = useBucket();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD0]/85 bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
          aria-label="Truly M Home"
        >
          <Image
            src="/images/brand/logo.svg"
            alt="Truly M"
            width={110}
            height={90}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href === "/collections"
                  ? pathname.startsWith("/collections")
                  : false;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-[#B32D1D]"
                    : "text-[#4D453E] hover:text-[#B32D1D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-md bg-[#1F1D1B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B32D1D] hover:shadow-md"
            aria-label="Open Order Bucket"
          >
            <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:scale-105" />
            <span>Bucket</span>
            {hydrated && totalStyles > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#B32D1D] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transition-colors group-hover:bg-[#1F1D1B]">
                {totalUnits}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#E5DDD0] bg-[#FDFBF7] text-[#1F1D1B] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : link.href === "/collections"
                    ? pathname.startsWith("/collections")
                    : false;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                    isActive ? "text-[#B32D1D]" : "text-[#1F1D1B]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
