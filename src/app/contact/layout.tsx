import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Desert Rose General Trading LLC",
  description: "Contact Desert Rose General Trading for frozen food supply inquiries, quotes, and partnership opportunities. Located in China Mall, Al Jerf Industrial 1, Ajman, UAE.",
  openGraph: {
    title: "Contact Us | Desert Rose General Trading LLC",
    description: "Get in touch for frozen food supply inquiries and quotes. Phone: +971 6 744 8343",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
