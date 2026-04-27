import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Who We Serve | Desert Rose General Trading LLC",
  description: "Desert Rose serves restaurants, supermarkets, hotels, catering companies, and specialty food retailers across the UAE with premium frozen and chilled food products.",
  openGraph: {
    title: "Who We Serve | Desert Rose General Trading LLC",
    description: "Serving restaurants, supermarkets, hotels, and food businesses across the Emirates.",
  },
};

export default function WhoWeServeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
