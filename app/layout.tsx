import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leaf It To Me — your pocket plant doctor",
  description:
    "Snap a leaf, get an instant diagnosis. Leaf It To Me spots diseases, nutrient gaps, and pests before they spread, then hands you a treatment plan you can actually follow. Free on Android.",
  openGraph: {
    title: "Leaf It To Me — your pocket plant doctor",
    description:
      "AI-powered plant health diagnosis in your pocket. Free on Android.",
    type: "website",
  },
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Sora:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
