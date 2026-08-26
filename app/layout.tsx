import type { Metadata } from "next";
import "./globals.css";
import "./resource-home.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "UCD ElecSoc Resource Hub",
    template: "%s | UCD ElecSoc Resources",
  },
  description:
    "Workshop notes, component references, project files and activity archives for UCD ElecSoc participants.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
