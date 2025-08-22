import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cognitiveweave.com"),
  title: "CognitiveWeave - AI & Full Stack Development Solutions",
  description:
    "Leading AI, Full Stack Web Application, Mobile Application Development and UI/UX Development firm. Transform your business with cutting-edge technology solutions.",
  keywords:
    "AI development, full stack development, mobile app development, UI/UX design, artificial intelligence, web applications",
  authors: [{ name: "CognitiveWeave" }],
  openGraph: {
    title: "CognitiveWeave - AI & Full Stack Development Solutions",
    description:
      "Leading AI, Full Stack Web Application, Mobile Application Development and UI/UX Development firm.",
    url: "https://cognitiveweave.com",
    siteName: "CognitiveWeave",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CognitiveWeave - AI & Full Stack Development Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CognitiveWeave - AI & Full Stack Development Solutions",
    description:
      "Leading AI, Full Stack Web Application, Mobile Application Development and UI/UX Development firm.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@100..800&family=Manrope:wght@200..800&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-manrope bg-gray-50">{children}</body>
    </html>
  );
}
