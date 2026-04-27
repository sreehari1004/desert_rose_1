import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Desert Rose General Trading LLC",
  description: "Browse our complete range of premium frozen chicken, beef, seafood, Filipino specialty products, dry food, and chilled products.",
  openGraph: {
    title: "Products | Desert Rose General Trading LLC",
    description: "Premium frozen, chilled, and dry food products for businesses across the UAE.",
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
