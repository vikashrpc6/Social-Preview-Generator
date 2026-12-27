
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social Preview Generator",
  description:
    "Generate dynamic Open Graph images for social media.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
