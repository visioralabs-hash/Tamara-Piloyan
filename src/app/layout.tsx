import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tamara Piloyan | Creative Strategist & AI Producer",
  description: "Portfolio of Tamara Piloyan - Specializing in highly scalable cinematic AI video production.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black">
      <body className={`${inter.variable} ${outfit.variable} antialiased selection:bg-white selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
