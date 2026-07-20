import type { Metadata } from "next";
import Providers from "./providers";
import { Fraunces, Inter, Literata, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "600", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Editorial serif + geometric sans pairing used by the redesigned landing page.
const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "SolBites — Home-cooked food, nearby",
  description: "Order from verified home chefs near you, or subscribe for daily meals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${literata.variable} ${dmSans.variable}`}
    >
      <body className="font-body">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
