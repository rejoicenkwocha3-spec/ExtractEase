import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "ExtractEase: AI agents for document data extraction", template: "%s | ExtractEase" },
  description: "ExtractEase turns invoices, orders and forms into structured data and AI agents that run your document workflows.",
  icons: { icon: "/icon.png", apple: "/icon.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
