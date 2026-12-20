import { BRAND_CONTACT } from "@/data/brand";
import { BucketItem, OrderCustomerDetails } from "@/types/catalog";

export interface WhatsAppPayload {
  message: string;
  whatsappUrl: string;
}

/**
 * Formats selected Bucket items and customer contact details into a clean,
 * readable WhatsApp order request targeting Truly M's official number.
 */
export function buildWhatsAppOrderPayload(
  items: BucketItem[],
  customer: OrderCustomerDetails
): WhatsAppPayload {
  const totalStyles = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines: string[] = [
    "TRULY M — ORDER REQUEST",
    "──────────────────────────",
    `Name: ${customer.customerName.trim()}`,
    `Contact: ${customer.emailOrPhone.trim()}`,
    `Location: ${customer.cityCountry.trim()}`,
  ];

  if (customer.companyOrStore?.trim()) {
    lines.push(`Company / Store: ${customer.companyOrStore.trim()}`);
  }

  lines.push("", "SELECTED PIECES:");

  items.forEach((item, index) => {
    const notePart = item.note?.trim() ? ` | Note: ${item.note.trim()}` : "";
    lines.push(
      `${index + 1}. [${item.product.id}] ${item.product.title} — Qty: ${item.quantity}${notePart}`
    );
  });

  lines.push(
    "",
    `Summary: ${totalStyles} ${totalStyles === 1 ? "style" : "styles"} · ${totalQuantity} total ${totalQuantity === 1 ? "piece" : "pieces"}`
  );

  if (customer.orderNotes.trim()) {
    lines.push("", `Notes: ${customer.orderNotes.trim()}`);
  }

  lines.push("", "Sent via Truly M Online Catalog");

  const message = lines.join("\n");
  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappE164}?text=${encodeURIComponent(
    message
  )}`;

  return { message, whatsappUrl };
}

/**
 * Builds a general WhatsApp inquiry link for the Contact section form.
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
