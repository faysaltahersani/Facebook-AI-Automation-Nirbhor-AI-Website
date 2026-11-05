import type { Metadata } from "next";
import "./globals.css";
import "./brand-palette.css";
import SiteHeader from "./components/SiteHeader";
export const metadata: Metadata = { title: "Nirbhor AI | AI Sales Agent for Social Commerce", description: "Automate comments, messages and orders across Facebook, Instagram and WhatsApp with Nirbhor AI." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteHeader/>{children}</body></html>}
