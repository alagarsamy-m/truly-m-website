"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildWhatsAppDirectOrderUrl } from "@/lib/whatsapp";
import { Product } from "@/types/catalog";

export function OrderSummaryActions({ items }: { items: Product[] }) {
  const handleOrderWhatsApp = () => {
    if (items.length === 0) return;
    const url = buildWhatsAppDirectOrderUrl(items, window.location.origin);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.length > 0 && (
        <button
          type="button"
          onClick={handleOrderWhatsApp}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#B32D1D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#962215]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Order on WhatsApp</span>
        </button>
      )}
      <Link
        href="/collections"
        className="inline-flex items-center gap-2 rounded-md border border-[#DDD5C7] bg-[#FDFBF7] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#1F1D1B] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Collections</span>
      </Link>
    </div>
  );
}
