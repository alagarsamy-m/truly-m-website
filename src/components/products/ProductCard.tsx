"use client";

import React from "react";
import Image from "next/image";
import { Check, Eye, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import { buildWhatsAppDirectOrderUrl } from "@/lib/whatsapp";
import { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  priority?: boolean;
}

export function ProductCard({
  product,
  onQuickView,
  priority = false,
}: ProductCardProps) {
  const { addItem, removeItem, hydrated, isInBucket, openDrawer } = useBucket();

  const inBucket = hydrated && isInBucket(product.id);

  const handleInstantOrder = () => {
    const url = buildWhatsAppDirectOrderUrl([product], window.location.origin);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#FDFBF7] shadow-artisan transition-all duration-500 hover:border-[#C2B3A0] hover:shadow-artisan-lg">
      <div className="relative aspect-[765/1024] w-full overflow-hidden bg-[#F3EDE3]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="relative block h-full w-full cursor-pointer text-left focus:outline-none"
          aria-label={`Quick view ${product.title}`}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#E5DDD0]/90 bg-[#FAF7F2]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1F1D1B] backdrop-blur-sm">
          {product.id}
        </span>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-[#FAF7F2]/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1F1D1B] opacity-90 backdrop-blur-sm transition-all duration-300 hover:border-[#B32D1D] hover:bg-[#FAF7F2] hover:text-[#B32D1D] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B32D1D]">
            {product.categoryTitle}
          </p>
          <h3 className="mt-1 font-serif text-xl font-medium tracking-tight text-[#1F1D1B]">
            Piece No. {String(product.pieceNumber).padStart(2, "0")}
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-[#EFE8DC] pt-3">
          {inBucket ? (
            <div className="flex flex-1 items-center gap-1">
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#B32D1D]/30 bg-[#B32D1D]/8 px-2.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B32D1D] transition-colors hover:bg-[#B32D1D] hover:text-white"
              >
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>In Bucket</span>
              </button>
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="inline-flex h-[38px] w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E5DDD0] bg-[#FAF7F2] text-[#5E5750] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                aria-label={`Remove ${product.id} from bucket`}
                title="Remove from Bucket"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#DDD5C7] bg-[#FAF7F2] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#1F1D1B] transition-colors hover:border-[#1F1D1B] hover:bg-white"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>Add to Bucket</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleInstantOrder}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#1F1D1B] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#FAF7F2] transition-colors hover:bg-[#B32D1D]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
