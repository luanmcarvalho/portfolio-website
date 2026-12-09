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
  title: "Luan Carvalho — Senior Motion Designer | Hover Studio",
  description:
    "Senior Motion Designer & Director with 7+ years crafting 2D/3D animation, brand motion systems, and post-production for global brands and agencies.",
  keywords: [
    "senior motion designer",
    "motion design",
    "2D animation",
    "3D animation",
    "brand motion",
    "art direction",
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
    title: "Luan Carvalho — Senior Motion Designer | Hover Studio",
    description:
      "7+ years crafting 2D/3D animation, art direction, and post-production for global brands including BMW, Pringles, Vale, Jeep, Skol, and Wizard.",
    url: "https://luanmcarvalho.com",
    siteName: "Luan Carvalho — Hover Studio",
    images: [
      {
        url: "/images/wizard-thumb.jpg",
        width: 1920,
        height: 1080,
        alt: "Luan Carvalho — Senior Motion Designer | Hover Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luan Carvalho — Senior Motion Designer | Hover Studio",
    description:
      "Senior Motion Designer crafting 2D/3D animation, design, and post-production for global brands.",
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
              jobTitle: "Senior Motion Designer",
              worksFor: {
                "@type": "Organization",
                name: "Hover Studio",
                url: "https://vimeo.com/hoverstudio",
              },
              sameAs: [
                "https://vimeo.com/hoverstudio",
                "https://www.linkedin.com/in/luanmcarvalho/",
                "https://instagram.com/hover.2d",
              ],
              description:
                "Senior Motion Designer with 7+ years of experience specializing in 2D/3D animation, brand motion design, and post-production.",
            }),
          }}
        />
      </body>
    </html>
  );
}
