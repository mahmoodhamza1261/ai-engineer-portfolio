import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hamza Mahmood — AI Engineer",
  description:
    "Hamza Mahmood — AI Engineer with 4+ years of experience building multi-agent systems, RAG pipelines, and computer vision platforms at enterprise scale.",
  keywords: [
    "Hamza Mahmood",
    "AI Engineer",
    "Senior AI Engineer",
    "Machine Learning Engineer",
    "RAG",
    "LLM Engineer",
    "Computer Vision",
    "Multi-Agent Systems",
  ],
  openGraph: {
    title: "Hamza Mahmood — AI Engineer",
    description:
      "Building production AI systems — multi-agent platforms, RAG pipelines, and computer vision at enterprise scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
