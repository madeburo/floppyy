import type { Metadata, Viewport } from "next";
import { Pixelify_Sans } from "next/font/google";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC;
const umamiRecorderSrc = process.env.NEXT_PUBLIC_UMAMI_RECORDER_SRC;
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-pixelify",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Floppyy - The web you grew up on",
  applicationName: "Floppyy",
  authors: [{ name: "Floppyy", url: SITE_URL }],
  creator: "Floppyy",
  publisher: "Floppyy",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#c0c0c0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={pixelifySans.variable}>
      <head>
        {umamiSrc && umamiWebsiteId && (
          <Script
            defer
            src={umamiSrc}
            data-website-id={umamiWebsiteId}
            strategy="afterInteractive"
          />
        )}
        {umamiRecorderSrc && umamiWebsiteId && (
          <Script
            defer
            src={umamiRecorderSrc}
            data-website-id={umamiWebsiteId}
            strategy="afterInteractive"
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
