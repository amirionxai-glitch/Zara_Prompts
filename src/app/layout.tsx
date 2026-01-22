import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Zara Prompts | Premium AI Store",
  description: "Ultra-modern AI guides, templates, and prompt bundles for AI enthusiasts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-outfit antialiased`}>
        <div className="relative min-h-screen flex flex-col">
          {/* Background Cinematic layer */}
          <div className="fixed inset-0 -z-10 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-overlay" />
          <div className="fixed inset-0 -z-20 bg-primary" />

          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

