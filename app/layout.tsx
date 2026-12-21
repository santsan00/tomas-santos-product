import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tomás Santos — Product Designer",
  description:
    "Crafting meaningful experiences through design, technology, and a deep understanding of people.",
  metadataBase: new URL("https://tomas-santos.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-bg text-fg">{children}</body>
    </html>
  );
}
