export type CategorySlug =
  | "kantha-jacket"
  | "vintage-handwoven-jacket"
  | "bloom-reversible-jacket";

export interface Category {
  slug: CategorySlug;
  code: "KJ" | "VH" | "BR";
  title: string;
  subtitle: string;
  description: string;
  craftHighlight: string;
  pieceCount: number;
  coverImage: string;
  folder: string;
}

export interface Product {
  id: string;
  pieceNumber: number;
  title: string;
  categorySlug: CategorySlug;
  categoryTitle: string;
  image: string;
  featured: boolean;
}

export interface BucketItem {
  product: Product;
  quantity: number;
  note?: string;
}

export interface OrderCustomerDetails {
  customerName: string;
  emailOrPhone: string;
  cityCountry: string;
  companyOrStore?: string;
  orderNotes: string;
}
