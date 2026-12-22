import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Great_Vibes, DM_Sans } from "next/font/google";
import "./globals.css";
import { MusicToggle } from "@/components/MusicToggle";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant" });
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: ["400"], variable: "--font-great-vibes" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: "The Story of Us — For Nehaa",
  description: "A little world, made just for you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${greatVibes.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-[#07142B] text-[#F0F7FF] overflow-x-hidden selection:bg-[#38BDF8]/30 selection:text-white">
        {children}
        <MusicToggle />
      </body>
    </html>
  );
}
