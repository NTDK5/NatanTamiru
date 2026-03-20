import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natan's Engineering Map — Interactive Portfolio System",
  description:
    "An interactive system map exploring Natan's engineering projects, architecture decisions, and technical thinking. Drag to pan, scroll to zoom, click to inspect.",
  keywords: ["portfolio", "system map", "engineering", "interactive", "developer"],
  authors: [{ name: "Natan" }],
  robots: "index, follow",
  openGraph: {
    title: "Natan — Engineering System Map",
    description:
      "Explore my projects as interconnected systems. An interactive portfolio that shows how I think as an engineer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
