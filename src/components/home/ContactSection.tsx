"use client";

import React, { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { BRAND_CONTACT } from "@/data/brand";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailOrPhone.trim() || !message.trim()) return;
    const url = buildWhatsAppInquiryUrl({
      name,
      emailOrPhone,
      location,
      message,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-[#FDFBF7] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B32D1D]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light tracking-tight text-[#1F1D1B] sm:text-5xl">
            Connect with Truly M
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5E5750] sm:text-base">
            Whether you are choosing a signature piece for yourself or inquiring
            about larger custom quantities for your store or community, we
            coordinate every order personally online.
          </p>

          <div className="mt-8 space-y-5 border-t border-[#E5DDD0] pt-6 text-sm text-[#4D453E]">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B32D1D]" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Studio &amp; Craft</p>
                <p>{BRAND_CONTACT.studioLocation}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B32D1D]" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">
                  Phone &amp; WhatsApp
                </p>
                <a
                  href={`https://wa.me/${BRAND_CONTACT.whatsappE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B32D1D]"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B32D1D]" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Email</p>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="hover:text-[#B32D1D]"
                >
                  {BRAND_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#B32D1D]" />
              <div>
                <p className="font-semibold text-[#1F1D1B]">Instagram</p>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B32D1D]"
                >
                  {BRAND_CONTACT.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-6 shadow-artisan sm:p-8"
          >
            <h3 className="font-serif text-2xl font-normal text-[#1F1D1B]">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs text-[#6C635B]">
              Your message opens directly in WhatsApp so our studio can reply
              promptly.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email-phone"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
                >
                  Email or Phone *
                </label>
                <input
                  id="contact-email-phone"
                  type="text"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="How should we reach you?"
                  className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-location"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
              >
                City &amp; Country (Optional)
              </label>
              <input
                id="contact-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., London, UK"
                className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4D453E]"
              >
                Inquiry Details *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what pieces, quantities, or sizing details you're interested in..."
                className="mt-1.5 w-full rounded-md border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-sm text-[#1F1D1B] focus:border-[#B32D1D] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1F1D1B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B32D1D]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send via WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
