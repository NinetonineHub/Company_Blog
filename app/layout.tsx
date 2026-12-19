import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Background3D from "@/components/Background3D";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = localFont({
  src: [
    {
      path: "../public/fonts/playfair-display/PlayfairDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display/PlayfairDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display/PlayfairDisplay-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display/PlayfairDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  preload: false,
});

const inter = localFont({
  src: [
    {
      path: "../public/fonts/inter/Inter-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/inter/Inter-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/inter/Inter-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/inter/Inter-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ninetoninehub.com"),
  title: "Nine to Nine Hub | The Hub of Digital Growth",
  description:
    "Nine to Nine Hub is a UAE digital agency delivering data-driven marketing, creative content, branding, SEO and high-performance web development solutions.",
  alternates: {
    canonical: "https://ninetoninehub.com/",
  },
  keywords: [
    "UAE Digital Agency",
    "Digital Marketing UAE",
    "Performance Marketing UAE",
    "Videography Reels UAE",
    "SEO Google Maps UAE",
    "Next.js Web Development UAE",
    "Luxury Branding Agency UAE",
  ],
  authors: [{ name: "Nine to Nine Hub" }],
  openGraph: {
    title: "Nine to Nine Hub | The Hub of Digital Growth",
    description:
      "A visionary UAE digital agency crafting high-performance marketing, creative experiences and technology solutions that help brands grow, connect and convert.",
    url: "https://ninetoninehub.com/",
    siteName: "Nine to Nine Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nine to Nine Hub | The Hub of Digital Growth",
    description:
      "UAE digital agency delivering data-driven marketing, creative content, branding, SEO and high-performance web development solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  verification: {
    google: "0SNXgqs9RRGdbvT5_LIT07z7COXRmFVTDkBRfSpOXgo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#F8F1E7] text-[#24191A] selection:bg-[#5B0F18] selection:text-[#F8F1E7] relative min-h-screen flex flex-col font-sans overflow-x-hidden w-full max-w-[100vw]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-full focus:bg-[#5B0F18] focus:text-[#F8F1E7] focus:font-sans focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#5B0F18]/50"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <CustomCursor />
        <Background3D />

        <Navbar />
        <main id="main" className="flex-grow relative z-10 w-full overflow-x-hidden">{children}</main>
        <Footer />
        <WhatsAppButton />

        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0PLKVFVW9L"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0PLKVFVW9L');
          `}
        </Script>
      </body>
    </html>
  );
}
