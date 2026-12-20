import React from "react";
import { Compass, MessageCircle, ShoppingBag } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Curate Your Pieces",
    description:
      "Browse Kantha, Vintage Handwoven, and Bloom Reversible designs—each identified with a unique piece ID for effortless selection.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build Your Bucket",
    description:
      "Add pieces to your Order Bucket, specify quantities for single items or larger orders, and attach any sizing or preference notes.",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Order via WhatsApp",
    description:
      "Submit your curated bucket straight to our WhatsApp studio desk with one tap for prompt confirmation and worldwide fulfillment.",
    icon: MessageCircle,
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-y border-[#E5DDD0] bg-[#FDFBF7] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
            Seamless Online Ordering
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-[#1F1D1B] sm:text-4xl">
            From Studio Craft to Your Doorstep
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-light italic text-[#B32D1D]">
                    {step.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] bg-white text-[#1F1D1B]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-[#1F1D1B]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5E5750]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
