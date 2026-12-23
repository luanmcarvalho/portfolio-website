import type { Metadata, Viewport } from "next";
import { Roboto, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const analyticsDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#242324",
};

export const metadata: Metadata = {
  title: "Luan Carvalho | Senior Motion Designer & Creative Director",
  description:
    "Senior 2D/3D Motion Designer and Creative Director with 7+ years in commercial animation. Medical student bringing scientific literacy to biotech, pharma, and medical technology projects.",
  keywords: [
    "senior motion designer",
    "creative director",
    "motion design",
    "2D animation",
    "3D animation",
    "brand motion",
    "medical animation",
    "biotech animation",
    "art direction",
    "duik rigging",
    "hybrid AI workflows",
    "post-production",
    "compositing",
    "Hover Studio",
    "Luan Carvalho",
    "showreel",
  ],
  creator: "Luan Carvalho",
  authors: [{ name: "Luan Carvalho", url: "https://luanmcarvalho.com" }],
  publisher: "Hover Studio",
  metadataBase: new URL("https://luanmcarvalho.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Luan Carvalho | Senior Motion Designer & Creative Director",
    description:
      "Senior Motion Designer & Creative Director with 7+ years crafting 2D/3D animation, creative direction, and post-production for global brands and studios including Superside, ContentoNY, BMW, Pringles, and Wizard.",
    url: "https://luanmcarvalho.com",
    siteName: "Luan Carvalho — Senior Motion Designer & Creative Director",
    images: [
      {
        url: "/images/wizard-thumb.jpg",
        width: 1920,
        height: 1080,
        alt: "Luan Carvalho — Senior Motion Designer & Creative Director",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luan Carvalho | Senior Motion Designer & Creative Director",
    description:
      "Senior Motion Designer & Creative Director crafting 2D/3D animation, brand motion systems, and post-production for global brands.",
    images: ["/images/wizard-thumb.jpg"],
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
  icons: {
    icon: [{ url: "/images/brand/HoverIcon1.png", type: "image/png" }],
    apple: [{ url: "/images/brand/HoverIcon1.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-hover-bone text-hover-ink">
        {children}

        {analyticsDomain ? (
          <>
            <Script
              id="plausible-event-queue"
              strategy="beforeInteractive"
              dangerouslySetInnerHTML={{
                __html:
                  "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};",
              }}
            />
            <Script
              src="https://plausible.io/js/script.js"
              data-domain={analyticsDomain}
              strategy="afterInteractive"
            />
          </>
        ) : null}

        <Script
          id="schema-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Luan Carvalho",
              url: "https://luanmcarvalho.com",
              image: "https://luanmcarvalho.com/images/about-image.png",
              jobTitle: "Senior Motion Designer & Creative Director",
              worksFor: {
                "@type": "Organization",
                name: "Hover Studio",
                url: "https://vimeo.com/luanmcarvalho",
              },
              sameAs: [
                "https://vimeo.com/luanmcarvalho",
                "https://www.linkedin.com/in/luanmcarvalho/",
                "https://instagram.com/hover.2d",
              ],
              description:
                "Senior Motion Designer & Creative Director with 7+ years of experience specializing in 2D/3D animation, brand motion design, post-production, and hybrid AI workflows.",
            }),
          }}
        />
      </body>
    </html>
  );
}
