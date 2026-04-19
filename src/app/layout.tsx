import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoffeeMaker Studios | Digital Creative Agency",
  description:
    "CoffeeMaker Studios is a digital creative agency crafting bold brands, websites, and experiences that energize your business.",
  metadataBase: new URL("https://coffeemakerstudios.com"),
  openGraph: {
    title: "CoffeeMaker Studios",
    description: "Crafting bold digital experiences.",
    url: "https://coffeemakerstudios.com",
    siteName: "CoffeeMaker Studios",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoffeeMaker Studios",
    description: "Crafting bold digital experiences.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="antialiased flex flex-col min-h-screen">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
