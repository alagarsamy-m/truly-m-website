"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import { useBucket } from "@/context/BucketContext";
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
  const { addItem, openDrawer, isInBucket, getItemQuantity } = useBucket();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const category = CATEGORY_MAP.get(product.categorySlug);
  const inBucket = isInBucket(product.id);
  const bucketQty = getItemQuantity(product.id);

  const handleAdd = () => {
    addItem(product, quantity, note);
    setJustAdded(true);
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
        </div>

        <div className="mt-8 space-y-4 border-t border-[#E5DDD0] pt-6">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="modal-qty-input"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
            >
              Quantity
            </label>
            <div className="inline-flex items-center rounded-md border border-[#DDD5C7] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#4D453E] transition-colors hover:text-[#B32D1D]"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                id="modal-qty-input"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value) || 1))
                }
                className="h-10 w-16 border-x border-[#E5DDD0] text-center text-sm font-semibold text-[#1F1D1B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#4D453E] transition-colors hover:text-[#B32D1D]"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-note-input"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
            >
              Size / Custom Note (Optional)
            </label>
            <input
              id="modal-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Size M, assorted sizing, or custom request"
              className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#9C928C] focus:border-[#B32D1D] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#B32D1D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#962215]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Bucket</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Bucket</span>
                </>
              )}
            </button>

            {inBucket && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
                className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#1F1D1B] bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1B] transition-colors hover:bg-[#1F1D1B] hover:text-white"
              >
                Open Bucket ({bucketQty})
              </button>
            )}
          </div>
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
