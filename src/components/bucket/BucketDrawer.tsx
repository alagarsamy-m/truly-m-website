"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BRAND_QUOTES } from "@/data/brand";
import { useBucket } from "@/context/BucketContext";
import { buildWhatsAppOrderPayload } from "@/lib/whatsapp";
import { OrderCustomerDetails } from "@/types/catalog";

type DrawerStep = "review" | "order-form";

const INITIAL_CUSTOMER: OrderCustomerDetails = {
  customerName: "",
  emailOrPhone: "",
  cityCountry: "",
  companyOrStore: "",
  orderNotes: "",
};

export function BucketDrawer() {
  const {
    items,
    isDrawerOpen,
    totalStyles,
    totalUnits,
    closeDrawer,
    removeItem,
    updateQuantity,
    updateItemNote,
    clearBucket,
  } = useBucket();

  const [step, setStep] = useState<DrawerStep>("review");
  const [customer, setCustomer] =
    useState<OrderCustomerDetails>(INITIAL_CUSTOMER);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleClose = useCallback(() => {
    setStep("review");
    setFormError(null);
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

  const validateCustomer = (): boolean => {
    if (
      !customer.customerName.trim() ||
      !customer.emailOrPhone.trim() ||
      !customer.cityCountry.trim()
    ) {
      setFormError(
        "Please enter your name, email or phone, and city/country to prepare your order."
      );
      return false;
    }
    setFormError(null);
    return true;
  };

  const handlePlaceOrderWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCustomer()) return;
    const { whatsappUrl } = buildWhatsAppOrderPayload(items, customer);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    if (!validateCustomer()) return;
    const { message } = buildWhatsAppOrderPayload(items, customer);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError("Unable to copy automatically. Please submit via WhatsApp.");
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
                  {step === "review"
                    ? `Selected Pieces (${totalStyles})`
                    : "Complete Order on WhatsApp"}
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
                  Add handcrafted pieces from our collections to curate your
                  selection and send your order directly via WhatsApp.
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
            ) : step === "review" ? (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((entry) => (
                    <div
                      key={entry.product.id}
                      className="flex gap-4 rounded-xl border border-[#E5DDD0] bg-white p-3.5 shadow-xs"
                    >
                      <div className="relative h-28 w-21 shrink-0 overflow-hidden rounded-lg bg-[#F3EDE3]">
                        <Image
                          src={entry.product.image}
                          alt={entry.product.title}
                          fill
                          sizes="84px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block rounded border border-[#E5DDD0] bg-[#FAF7F2] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B32D1D]">
                              {entry.product.id}
                            </span>
                            <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-[#1F1D1B]">
                              {entry.product.title}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(entry.product.id)}
                            className="cursor-pointer rounded p-1 text-[#8E847A] transition-colors hover:text-[#B32D1D]"
                            aria-label={`Remove ${entry.product.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded border border-[#DDD5C7] bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  entry.product.id,
                                  Math.max(1, entry.quantity - 1)
                                )
                              }
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#4D453E] hover:text-[#B32D1D]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={entry.quantity}
                              onChange={(e) =>
                                updateQuantity(
                                  entry.product.id,
                                  Math.max(1, Number(e.target.value) || 1)
                                )
                              }
                              aria-label={`Quantity for ${entry.product.id}`}
                              className="h-8 w-12 border-x border-[#E5DDD0] bg-white text-center text-xs font-semibold text-[#1F1D1B] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  entry.product.id,
                                  entry.quantity + 1
                                )
                              }
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#4D453E] hover:text-[#B32D1D]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <input
                            type="text"
                            value={entry.note ?? ""}
                            onChange={(e) =>
                              updateItemNote(entry.product.id, e.target.value)
                            }
                            placeholder="Size / note (optional)"
                            aria-label={`Note for ${entry.product.id}`}
                            className="min-w-[140px] flex-1 rounded border border-[#E5DDD0] bg-[#FAF7F2]/60 px-2.5 py-1.5 text-xs text-[#1F1D1B] placeholder:text-[#9C928C] focus:border-[#B32D1D] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5E5750]">
                      {totalStyles} {totalStyles === 1 ? "style" : "styles"}{" "}
                      selected
                    </span>
                    <span className="font-semibold text-[#1F1D1B]">
                      Total Quantity: {totalUnits}{" "}
                      {totalUnits === 1 ? "piece" : "pieces"}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("order-form")}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1F1D1B] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B32D1D]"
                    >
                      <span>Proceed to Order</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={clearBucket}
                      className="cursor-pointer rounded-md border border-[#DDD5C7] px-3.5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#5E5750] transition-colors hover:border-[#B32D1D] hover:text-[#B32D1D]"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <form
                onSubmit={handlePlaceOrderWhatsApp}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setStep("review")}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E5750] transition-colors hover:text-[#B32D1D]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Edit Selected Pieces ({totalUnits})</span>
                  </button>

                  <div className="rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] p-3.5 text-xs text-[#4D453E]">
                    <p className="font-semibold uppercase tracking-[0.14em] text-[#1F1D1B]">
                      Order Recap · {totalStyles} styles ({totalUnits} pcs)
                    </p>
                    <p className="mt-1 line-clamp-2 text-[#5E5750]">
                      {items
                        .map((i) => `${i.product.id} (×${i.quantity})`)
                        .join(", ")}
                    </p>
                  </div>

                  {formError && (
                    <div className="rounded-md border border-[#B32D1D]/30 bg-[#B32D1D]/8 px-3.5 py-2.5 text-xs font-medium text-[#B32D1D]">
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="wa-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="wa-name"
                      type="text"
                      required
                      value={customer.customerName}
                      onChange={(e) =>
                        setCustomer((c) => ({
                          ...c,
                          customerName: e.target.value,
                        }))
                      }
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-contact"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                    >
                      Email or Phone Number *
                    </label>
                    <input
                      id="wa-contact"
                      type="text"
                      required
                      value={customer.emailOrPhone}
                      onChange={(e) =>
                        setCustomer((c) => ({
                          ...c,
                          emailOrPhone: e.target.value,
                        }))
                      }
                      placeholder="Email address or phone with country code"
                      className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-location"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="wa-location"
                      type="text"
                      required
                      value={customer.cityCountry}
                      onChange={(e) =>
                        setCustomer((c) => ({
                          ...c,
                          cityCountry: e.target.value,
                        }))
                      }
                      placeholder="e.g., New York, USA"
                      className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-store"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                    >
                      Store / Organization (Optional)
                    </label>
                    <input
                      id="wa-store"
                      type="text"
                      value={customer.companyOrStore ?? ""}
                      onChange={(e) =>
                        setCustomer((c) => ({
                          ...c,
                          companyOrStore: e.target.value,
                        }))
                      }
                      placeholder="Boutique, studio, or company name if applicable"
                      className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-notes"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                    >
                      Order Notes (Optional)
                    </label>
                    <textarea
                      id="wa-notes"
                      rows={3}
                      value={customer.orderNotes}
                      onChange={(e) =>
                        setCustomer((c) => ({
                          ...c,
                          orderNotes: e.target.value,
                        }))
                      }
                      placeholder="Sizing preferences, shipping timeline, or questions"
                      className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#E5DDD0] bg-[#FAF7F2] px-6 py-5">
                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#B32D1D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#962215]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Place Order via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#DDD5C7] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1D1B] transition-colors hover:border-[#1F1D1B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B32D1D]" />
                        <span>Order Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Order Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
