import { CATEGORIES } from "@/data/categories";
import { Product } from "@/types/catalog";

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Deterministically builds the 64-piece catalog across all 3 categories.
 * Pieces #01 and #02 of each category are highlighted on the home page.
 */
export const PRODUCTS: Product[] = CATEGORIES.flatMap((category) =>
  Array.from({ length: category.pieceCount }, (_, index) => {
    const pieceNumber = index + 1;
    const padded = padTwo(pieceNumber);
    return {
      id: `TM-${category.code}-${padded}`,
      pieceNumber,
      title: `${category.title} · No. ${padded}`,
      categorySlug: category.slug,
      categoryTitle: category.title,
      image: `/images/products/${category.folder}/${pieceNumber}.jpeg`,
      featured: pieceNumber <= 2,
    };
  })
);

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.featured);
