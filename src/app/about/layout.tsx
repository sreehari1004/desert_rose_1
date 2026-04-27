import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Who We Are | Desert Rose General Trading LLC",
  description: "Learn about Desert Rose General Trading — a trusted importer and distributor of premium frozen, chilled, and dry food products in Ajman, UAE.",
  openGraph: {
    title: "Who We Are | Desert Rose General Trading LLC",
    description: "Learn about Desert Rose General Trading — a trusted importer and distributor of premium frozen, chilled, and dry food products in Ajman, UAE.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
