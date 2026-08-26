import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { QueryProvider } from "@/components/providers/query-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { JsonLd } from "@/components/seo/json-ld";

// "Mark" is HCA's proprietary brand typeface. Plus Jakarta Sans is used as a
// close, freely-licensed geometric stand-in and exposed via --font-mark so the
// real Mark font files can be dropped in later without touching components.
const mark = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-mark",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - Private Hospitals & World-Class Consultants`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "HCA Healthcare UK",
    "private hospital London",
    "private healthcare",
    "consultants",
    "cancer care",
    "cardiac care",
    "maternity",
    "health assessment",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    site: siteConfig.twitter,
    images: [siteConfig.ogImage],
  },
  alternates: { canonical: siteConfig.url },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/hca-icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/brand/hca-icon-180.png",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={mark.variable}>
      <body suppressHydrationWarning>
        <JsonLd />
        <QueryProvider>
          <SmoothScroll>
            <ScrollProgress />
            <Navbar />
            <main id="top">{children}</main>
            <Footer />
            <ChatWidget />
          </SmoothScroll>
        </QueryProvider>
      </body>
    </html>
  );
}
