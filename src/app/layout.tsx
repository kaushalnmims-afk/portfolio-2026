import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaushal Gadhavi | Construction Management Portfolio",
  description: "A premium portfolio showcasing site management, project planning, and execution of complex construction projects.",
  keywords: [
    "Civil Engineer",
    "Construction Management",
    "Project Coordinator",
    "Site Execution",
    "Portfolio",
  ],
  authors: [{ name: "Kaushal Gadhavi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#121212] selection:bg-white/20`}
      >
        {children}
      </body>
    </html>
  );
}
