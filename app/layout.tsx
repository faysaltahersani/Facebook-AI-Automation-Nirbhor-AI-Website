import type { Metadata } from "next";
import "./globals.css";
import "./brand-palette.css";
import SiteHeader from "./components/SiteHeader";
export const metadata: Metadata = {
  title: "Nirbhor AI | AI Sales Automation for Social Commerce",
  description: "Automate comments, messages, leads and orders across Facebook, Instagram and WhatsApp with Nirbhor AI.",
  keywords: ["AI sales agent", "social commerce automation", "Facebook automation", "WhatsApp sales", "Nirbhor AI"],
  openGraph: {
    title: "Nirbhor AI | AI Sales Automation for Social Commerce",
    description: "Turn social conversations into confirmed orders with an AI sales agent that works 24/7.",
    type: "website",
    locale: "en_BD",
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
