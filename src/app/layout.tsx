import type { Metadata, Viewport } from "next";
import { Roboto, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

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
  viewportFit: "cover",
  themeColor: "#242324",
};

export const metadata: Metadata = {
  title: "Luan Carvalho | Senior Motion Designer & Creative Director",
  description:
    "Senior 2D/3D Motion Designer and Creative Director with 8+ years in commercial animation, AI-assisted creative workflows, and undergraduate medical studies at UNIESAMAZ bringing scientific literacy to HealthTech, biotech, and brand storytelling.",
  keywords: [
    "senior motion designer",
    "creative director",
    "motion design",
    "2D animation",
    "3D animation",
    "brand motion",
    "scientific visualization",
    "healthtech motion design",
    "biotech animation",
    "art direction",
    "duik rigging",
    "AI-assisted creative workflows",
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
      "Senior Motion Designer & Creative Director with 8+ years crafting 2D/3D animation, AI-assisted creative workflows, and scientific visual storytelling for global brands and studios including Superside, ContentoNY, BMW, Pringles, and Wizard.",
    url: "https://luanmcarvalho.com",
    siteName: "Luan Carvalho — Senior Motion Designer & Creative Director",
    images: [
      {
        url: "/images/reel-2026-thumb.jpg",
        width: 1920,
        height: 1080,
        alt: "Luan Carvalho — Demo Reel 2026 | Senior Motion Designer & Creative Director",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luan Carvalho | Senior Motion Designer & Creative Director",
    description:
      "8+ years in commercial 2D/3D motion design, creative direction, AI-assisted production workflows, and scientific visual storytelling.",
    images: ["/images/reel-2026-thumb.jpg"],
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
                "Senior Motion Designer & Creative Director with 8+ years in commercial 2D/3D animation, brand motion systems, AI-assisted creative workflows, and undergraduate medical studies at UNIESAMAZ exploring scientific visualization.",
            }),
          }}
        />
      </body>
    </html>
  );
}
