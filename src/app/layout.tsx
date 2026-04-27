import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/hooks/useTranslation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Desert Rose General Trading LLC | Frozen & Chilled Food Supplier UAE",
  description:
    "Trusted importer and distributor of premium frozen, chilled, and dry food products in Ajman, UAE. Serving restaurants, supermarkets, hotels, and food businesses across the Emirates.",
  keywords:
    "frozen food UAE, chilled food supplier Ajman, frozen chicken UAE, frozen beef supplier, Filipino food UAE, food distributor Ajman, Desert Rose Trading",
  openGraph: {
    title: "Desert Rose General Trading LLC | Frozen & Chilled Food Supplier UAE",
    description:
      "Premium quality frozen, chilled, and dry food products — delivered reliably to businesses across the Emirates.",
    type: "website",
    locale: "en_AE",
    siteName: "Desert Rose General Trading LLC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
