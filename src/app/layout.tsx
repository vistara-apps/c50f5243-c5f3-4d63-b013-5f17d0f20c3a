import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoStyle - Sustainable Fashion Discovery",
  description: "Discover and style sustainable fashion effortlessly with personalized recommendations and brand transparency.",
  keywords: ["sustainable fashion", "eco-friendly clothing", "ethical brands", "style recommendations"],
  authors: [{ name: "EcoStyle Team" }],
  openGraph: {
    title: "EcoStyle - Sustainable Fashion Discovery",
    description: "Discover and style sustainable fashion effortlessly",
    type: "website",
    images: [
      {
        url: "/images/ecostyle-og.png",
        width: 1200,
        height: 630,
        alt: "EcoStyle - Sustainable Fashion Discovery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoStyle - Sustainable Fashion Discovery",
    description: "Discover and style sustainable fashion effortlessly",
    images: ["/images/ecostyle-og.png"],
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#22c55e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="/images/ecostyle-frame.png" />
        <meta name="fc:frame:button:1" content="Discover Sustainable Fashion" />
        <meta name="fc:frame:button:1:action" content="post" />
        <meta name="fc:frame:post_url" content="/api/frame" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
