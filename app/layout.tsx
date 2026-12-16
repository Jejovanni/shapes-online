import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import VisitorTracker from "@/components/analytics/VisitorTracker";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shapeslagos.com"),
  title: "Shapes Lagos | Transform Your Body in 2 Weeks",
  description: "Shapes Lagos is Nigeria's #1 weight loss and body transformation brand. Shop NAFDAC-approved Shapes Lagos supplements and kits for healthy, sustainable results.",
  keywords: [
    "Shapes Lagos",
    "Shapes Lagos weight loss",
    "Shapes Lagos supplements",
    "Shapes Lagos kits",
    "weight loss Nigeria",
    "body transformation Lagos",
  ],
  openGraph: {
    title: "Shapes Lagos | Transform Your Body in 2 Weeks",
    description: "Shapes Lagos is Nigeria's #1 weight loss and body transformation brand. Shop NAFDAC-approved Shapes Lagos supplements and kits.",
    url: "https://shapeslagos.com",
    siteName: "Shapes Lagos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shapes Lagos | Transform Your Body in 2 Weeks",
    description: "Shapes Lagos is Nigeria's #1 weight loss and body transformation brand.",
  },
  icons: {
    icon: "/favicon.ico", // The standard favicon (32x32)
    apple: "/apple-touch-icon.png", // For iPhone/iPad home screen
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AnalyticsScripts />
        <VisitorTracker />
        {children}
      </body>
    </html>
  );
}