import { Category } from "@/types/catalog";

export const CATEGORIES: Category[] = [
  {
    slug: "kantha-jacket",
    code: "KJ",
    title: "Kantha Jacket",
    subtitle: "Hand-Quilted Layered Cotton",
    description:
      "Handcrafted from layered vintage cotton textiles and unified by traditional running Kantha stitches, each jacket offers rich tactile depth and reversible visual contrast. Detailed with contrast piped borders and relaxed silhouettes, every piece brings timeless Indian needlecraft into the modern wardrobe.",
    craftHighlight: "Hand-stitched running Kantha quilting · Contrast piped trim",
    pieceCount: 16,
    coverImage: "/images/products/kantha-jacket/1.jpeg",
    folder: "kantha-jacket",
  },
  {
    slug: "vintage-handwoven-jacket",
    code: "VH",
    title: "Vintage Handwoven Jacket",
    subtitle: "Textured Scrollwork & Notched Lapels",
    description:
      "Crafted from vintage handwoven fabric, this one-of-a-kind jacket features bold scrollwork and knot motifs in a dense, textured pattern. An oversized, open-front cut with notched lapels gives it a modern drape, while the exposed stitching and worn patina inside show its age as part of the story.",
    craftHighlight: "Heritage handwoven textiles · Oversized open-front drape",
    pieceCount: 22,
    coverImage: "/images/products/vintage-handwoven/1.jpeg",
    folder: "vintage-handwoven",
  },
  {
    slug: "bloom-reversible-jacket",
    code: "BR",
    title: "The Bloom Reversible Jacket",
    subtitle: "Hand-Block-Printed Floral · Reversible Cut",
    description:
      "A cropped, reversible jacket with a hand-block-printed floral, rounded stand collar and wide sleeves. Piped seams add a crisp, modern line. Wear it over a tee and jeans or a slip dress.",
    craftHighlight: "Reversible construction · Hand-block-printed botanicals",
    pieceCount: 26,
    coverImage: "/images/products/bloom-reversible/1.jpeg",
    folder: "bloom-reversible",
  },
];

export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.slug, c]));
