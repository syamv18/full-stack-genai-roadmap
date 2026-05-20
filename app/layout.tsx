import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Full Stack Gen AI Developer Roadmap — 60 Days",
  description: "A practical, execution-focused roadmap to become a Full Stack Gen AI Developer in 2 months. Build AI apps, RAG systems, agents, and deploy production-ready AI products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
