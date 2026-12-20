"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BRAND_QUOTES } from "@/data/brand";
import { useBucket } from "@/context/BucketContext";
import {
  buildWhatsAppDirectOrderUrl,
  buildWhatsAppOrderMessage,
} from "@/lib/whatsapp";

export function BucketDrawer() {
  const {
    items,
    isDrawerOpen,
    totalCount,
    closeDrawer,
    removeItem,
    clearBucket,
  } = useBucket();

  const [copied, setCopied] = useState(false);

  const handleClose = useCallback(() => {
    setCopied(false);
    closeDrawer();
  }, [closeDrawer]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, handleClose]);

  const handleOrderWhatsApp = () => {
    if (items.length === 0) return;
    const url = buildWhatsAppDirectOrderUrl(items, window.location.origin);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyLinks = async () => {
    if (items.length === 0) return;
    const message = buildWhatsAppOrderMessage(items, window.location.origin);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#1F1D1B]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E5DDD0] bg-[#FDFBF7] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Order Bucket"
          >
            <div className="flex items-center justify-between border-b border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B32D1D]">
                  Truly M Order Bucket
                </p>
                <h2 className="mt-0.5 font-serif text-2xl font-normal text-[#1F1D1B]">
                  Selected Pieces ({totalCount})
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FDFBF7] text-[#1F1D1B] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                aria-label="Close Bucket"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FAF7F2] text-[#B32D1D]">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#1F1D1B]">
                  Your bucket is empty
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5E5750]">
                  Add one-of-a-kind jackets here to collect multiple styles, or
                  tap Order Now on any piece for an instant WhatsApp redirect.
                </p>
                <p className="mt-4 font-serif text-sm italic text-[#8E847A]">
                  &ldquo;{BRAND_QUOTES.takeTheMoment}&rdquo;
                </p>
                <Link
                  href="/collections"
                  onClick={handleClose}
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#1F1D1B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#B32D1D]"
                >
                  <span>Browse Collections</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3.5 overflow-y-auto px-6 py-5">
                  {items.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 rounded-xl border border-[#E5DDD0] bg-white p-3.5 shadow-xs"
                    >
                      <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-lg bg-[#F3EDE3]">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="72px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded border border-[#E5DDD0] bg-[#FAF7F2] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B32D1D]">
                            {product.id}
                          </span>
                          <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-[#1F1D1B]">
                            {product.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#6C635B]">
                            1 unique piece
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          className="cursor-pointer rounded p-1.5 text-[#8E847A] transition-colors hover:text-[#B32D1D]"
                          aria-label={`Remove ${product.id}`}
                          title="Remove from Bucket"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#1F1D1B]">
                      {totalCount} unique{" "}
                      {totalCount === 1 ? "piece" : "pieces"} selected
                    </span>
                    <span className="text-xs text-[#6C635B]">
                      Max 1 per model
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6C635B]">
                    Redirects straight to WhatsApp with your selected piece
                    images—no order form needed.
                  </p>

                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={handleOrderWhatsApp}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#B32D1D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#962215]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Order via WhatsApp</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyLinks}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DDD5C7] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#1F1D1B] transition-colors hover:border-[#1F1D1B]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#B32D1D]" />
                            <span>Image Links Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Image Links</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={clearBucket}
                        className="cursor-pointer rounded-md border border-[#DDD5C7] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#5E5750] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
