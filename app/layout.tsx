import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meridian & Co. — Crafted with Intention",
  description: "A modern business built on trust, craft, and results.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
