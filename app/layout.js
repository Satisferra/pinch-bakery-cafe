import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

// Body font — clean, readable, works at any size
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display font — headings and the logo
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Pinch Bakery Cafe | Ciabatta Sandwiches, Bowls & Coffee — Memphis TN",
  description:
    "Pinch Bakery Cafe is a Scandinavian-inspired café at 258 Bethel Ave in the Pinch District, Memphis. Ciabatta sandwiches, grain bowls, quality espresso. Halal only. Open daily 8am–4pm.",
  keywords: "café Memphis, sandwiches Memphis, halal café Memphis, lunch near St. Jude, Pinch District café, grain bowls Memphis, bakery cafe Memphis",
  openGraph: {
    title: "Pinch Bakery Cafe | Memphis",
    description: "Ciabatta sandwiches, grain bowls, and quality espresso in the Pinch District. Open daily 8am–4pm.",
    url: "https://www.pinchbakerymemphis.com",
    siteName: "Pinch Bakery Cafe",
    locale: "en_US",
    type: "website",
  },
};

// Root layout — fonts and globals only
// Navbar and Footer are in app/(site)/layout.js
// The /menu-board route runs full-screen without them
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="font-sans bg-cream text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
