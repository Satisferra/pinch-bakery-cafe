import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Body font — clean, readable, works at any size
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display font — used for headings and the logo
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Pinch | Memphis Café — Bagels, Bowls & Coffee",
  description:
    "Pinch is a Scandinavian-inspired café at 258 Bethel Ave in Memphis, TN. Loaded bagels, grain bowls, fresh salads, and quality espresso. Halal only. Open daily 8am–4pm.",
  keywords: "café Memphis, bagels Memphis, halal café Memphis, lunch near St. Jude, Pinch District café, grain bowls Memphis",
  openGraph: {
    title: "Pinch | Memphis Café",
    description: "Loaded bagels, grain bowls, and quality espresso in the Pinch District. Open daily 8am–4pm.",
    url: "https://www.pinchcafe.com",
    siteName: "Pinch",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="font-sans bg-cream text-espresso antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
