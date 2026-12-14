import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import VisitorTracker from "@/components/analytics/VisitorTracker";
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
      <head>
        {/* Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-N64CNWL2"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zsj3lomnbj");
          `}
        </Script>
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N64CNWL2"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <VisitorTracker />
        {children}
      </body>
    </html>
  );
}