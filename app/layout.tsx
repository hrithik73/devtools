import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "devtool.js - JSON Visualizer & Formatter",
    template: "%s | devtool.js",
  },
  description:
    "Free online JSON visualizer, formatter, and explorer. Parse, format, validate, and explore JSON data with a beautiful, developer-friendly interface. Perfect for debugging and working with JSON APIs.",
  keywords: [
    "JSON visualizer",
    "JSON formatter",
    "JSON parser",
    "JSON validator",
    "JSON explorer",
    "JSON viewer",
    "devtool",
    "developer tools",
    "JSON editor",
    "online JSON tool",
  ],
  authors: [{ name: "devtool.js" }],
  creator: "devtool.js",
  publisher: "devtool.js",
  metadataBase: new URL("https://devtool.hritik.codes"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devtool.hritik.codes",
    siteName: "devtool.hritik.codes",
    title: "devtool.hritik.codes - JSON Visualizer & Formatter",
    description:
      "Free online JSON visualizer, formatter, and explorer. Parse, format, validate, and explore JSON data with a beautiful, developer-friendly interface.",
  },
  twitter: {
    card: "summary_large_image",
    title: "devtool.js - JSON Visualizer & Formatter",
    description:
      "Free online JSON visualizer, formatter, and explorer. Parse, format, validate, and explore JSON data.",
    creator: "@devtooljs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  category: "developer tools",
  classification: "JSON Tools, Developer Utilities, Web Tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
