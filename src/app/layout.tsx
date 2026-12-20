import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BucketDrawer } from "@/components/bucket/BucketDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BucketProvider } from "@/context/BucketContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Truly M — Stories Crafted by Hand",
    template: "%s | Truly M",
  },
  description:
    "Truly M celebrates Indian craftsmanship—blending traditional textiles, Kantha quilting, and hand-block prints with contemporary silhouettes for wardrobes worldwide.",
  openGraph: {
    title: "Truly M — Stories Crafted by Hand",
    description:
      "Handcrafted in India, curated for the modern global wardrobe. Explore Kantha, Vintage Handwoven, and Bloom Reversible Jackets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#FAF7F2] font-sans text-[#1F1D1B]">
        <BucketProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BucketDrawer />
        </BucketProvider>
      </body>
    </html>
  );
}
