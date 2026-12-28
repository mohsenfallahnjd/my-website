import type { Metadata, Viewport } from "next";
import { description, title, url } from "./profile";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

const font = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  icons: { apple: "/apple-touch-icon.png" },
  metadataBase: new URL(url),
  title: {
    default: title,
    template: "%s | Mohsen Fallahnejad",
  },
  description,
  keywords: [
    "Mohsen Fallahnejad",
    "Frontend Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Mohsen Fallahnejad", url }],
  creator: "Mohsen Fallahnejad",
  alternates: { canonical: url },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url,
    siteName: "Mohsen Fallahnejad",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@themohsenme",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
