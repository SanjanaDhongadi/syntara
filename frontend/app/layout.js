import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/store/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Syntara — Where Every Piece Tells a Story",
  description:
    "Premium handmade e-commerce platform for artisan, personalized gifts. Build custom gift boxes, explore handcrafted jewelry, pottery, crochet, and more.",
  keywords: ["handmade", "artisan", "gifts", "personalized", "gift box", "crochet", "pottery", "jewelry"],
  openGraph: {
    title: "Syntara — Where Every Piece Tells a Story",
    description: "Premium handcrafted gifts for moments that matter.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--color-bg)] font-[var(--font-body)] text-[var(--color-text)] antialiased">
        <Providers>
          <Navbar />
          <main className="flex min-h-0 flex-1 flex-col pt-8">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
