import { BRAND_CONTACT } from "@/data/brand";
import { Product } from "@/types/catalog";

export function getSiteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://truly-m-website.vercel.app"
  );
}

export function buildOrderSummaryPath(items: Product[]): string {
  const ids = items.map((item) => item.id).join(",");
  return `/order?items=${encodeURIComponent(ids)}`;
}

/**
 * Builds a minimal, image-first WhatsApp message with zero manual order form
 * fields—sending only a brief greeting, the visual /order summary link (for
 * multi-piece selections), and direct product image URL(s).
 */
export function buildWhatsAppOrderMessage(
  items: Product[],
  origin: string = getSiteOrigin()
): string {
  const normalizedOrigin = origin.replace(/\/$/, "");
  const imageUrls = items.map((item) => `${normalizedOrigin}${item.image}`);

  if (items.length <= 1) {
    return [
      "Hi Truly M, I'd like to order this piece:",
      "",
      ...imageUrls,
    ].join("\n");
  }

  const summaryUrl = `${normalizedOrigin}${buildOrderSummaryPath(items)}`;
  return [
    "Hi Truly M, I'd like to order these pieces:",
    "",
    `View selection: ${summaryUrl}`,
    "",
    ...imageUrls,
  ].join("\n");
}

export function buildWhatsAppDirectOrderUrl(
  items: Product[],
  origin: string = getSiteOrigin()
): string {
  const message = buildWhatsAppOrderMessage(items, origin);
  return `https://wa.me/${BRAND_CONTACT.whatsappE164}?text=${encodeURIComponent(
    message
  )}`;
}

/**
 * Builds a general WhatsApp inquiry link for the homepage Contact section form.
 */
export function buildWhatsAppInquiryUrl(params: {
  name: string;
  emailOrPhone: string;
  location: string;
  message: string;
}): string {
  const lines = [
    "TRULY M — GENERAL INQUIRY",
    "──────────────────────────",
    `Name: ${params.name.trim()}`,
    `Contact: ${params.emailOrPhone.trim()}`,
    params.location.trim() ? `Location: ${params.location.trim()}` : "",
    "",
    params.message.trim(),
  ].filter(Boolean);

  return `https://wa.me/${BRAND_CONTACT.whatsappE164}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
