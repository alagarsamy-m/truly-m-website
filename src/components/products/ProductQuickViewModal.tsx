"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, ShoppingBag, X } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { useBucket } from "@/context/BucketContext";
import { buildWhatsAppDirectOrderUrl } from "@/lib/whatsapp";
import { Product } from "@/types/catalog";

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem, removeItem, openDrawer, isInBucket } = useBucket();

  const category = CATEGORY_MAP.get(product.categorySlug);
  const inBucket = isInBucket(product.id);

  const handleInstantOrder = () => {
    const url = buildWhatsAppDirectOrderUrl([product], window.location.origin);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
      className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#E5DDD0] bg-[#FDFBF7] shadow-artisan-lg md:grid-cols-12"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FAF7F2]/95 text-[#1F1D1B] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
        aria-label="Close quick view"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative aspect-[765/1024] bg-[#F3EDE3] md:col-span-6">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
        <span className="absolute bottom-4 left-4 rounded-full border border-[#E5DDD0]/80 bg-[#FAF7F2]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F1D1B]">
          Handcrafted in India
        </span>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 pr-10">
            <span className="rounded-full bg-[#1F1D1B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]">
              {product.id}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B32D1D]">
              {product.categoryTitle}
            </span>
          </div>

          <h2
            id="quick-view-title"
            className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#1F1D1B] sm:text-4xl"
          >
            {product.title}
          </h2>

          {category && (
            <>
              <p className="mt-4 text-sm leading-relaxed text-[#4D453E]">
                {category.description}
              </p>
              <div className="mt-5 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3 text-xs text-[#5E5750]">
                <span className="font-semibold text-[#1F1D1B]">
                  Craft Signature:{" "}
                </span>
                {category.craftHighlight}
              </div>
            </>
          )}

          <div className="mt-4 rounded-lg border border-[#E5DDD0] bg-white px-4 py-3 text-xs leading-relaxed text-[#5E5750]">
            <span className="font-semibold text-[#1F1D1B]">
              One-of-a-Kind Piece:{" "}
            </span>
            1 piece available in this exact design. Looking for alternate colors
            in this model? Ask us directly on WhatsApp.
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#E5DDD0] pt-6 sm:flex-row">
          {inBucket ? (
            <div className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#B32D1D]/40 bg-[#B32D1D]/8 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B32D1D] transition-colors hover:bg-[#B32D1D] hover:text-white"
              >
                <Check className="h-4 w-4" />
                <span>In Bucket · View</span>
              </button>
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="inline-flex h-[46px] w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#DDD5C7] bg-white text-[#5E5750] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                aria-label={`Remove ${product.id} from bucket`}
                title="Remove from Bucket"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#1F1D1B] bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1B] transition-colors hover:bg-[#1F1D1B] hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bucket</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleInstantOrder}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#B32D1D] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#962215]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductQuickViewModal({
  product,
  onClose,
}: ProductQuickViewModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1B]/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <QuickViewContent
            key={product.id}
            product={product}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
